const te = new TextEncoder();

function b64UrlEncode(buf) {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64UrlDecode(str) {
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  const b64 = (str + pad).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function concatBytes(...arrays) {
  let total = 0;
  for (const a of arrays) total += a.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const a of arrays) {
    out.set(a, offset);
    offset += a.length;
  }
  return out;
}

async function hkdfDerive(ikmBytes, saltBytes, infoBytes, lengthBytes) {
  const key = await crypto.subtle.importKey('raw', ikmBytes, 'HKDF', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'HKDF', hash: 'SHA-256', salt: saltBytes, info: infoBytes },
    key,
    lengthBytes * 8
  );
  return new Uint8Array(bits);
}

async function encryptWebPushPayload(subscription, payloadObj) {
  const uaPublic = b64UrlDecode(subscription.keys.p256dh);
  const authSecret = b64UrlDecode(subscription.keys.auth);
  const plaintext = te.encode(JSON.stringify(payloadObj));

  const asKeyPair = await crypto.subtle.generateKey(
    { name: 'ECDH', namedCurve: 'P-256' },
    true,
    ['deriveBits']
  );
  const asPublicRaw = new Uint8Array(await crypto.subtle.exportKey('raw', asKeyPair.publicKey));
  const uaCryptoKey = await crypto.subtle.importKey(
    'raw',
    uaPublic,
    { name: 'ECDH', namedCurve: 'P-256' },
    false,
    []
  );
  const ecdhSecret = new Uint8Array(
    await crypto.subtle.deriveBits(
      { name: 'ECDH', public: uaCryptoKey },
      asKeyPair.privateKey,
      256
    )
  );

  const keyInfo = concatBytes(te.encode('WebPush: info\x00'), uaPublic, asPublicRaw);
  const ikm = await hkdfDerive(ecdhSecret, authSecret, keyInfo, 32);

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdfDerive(ikm, salt, te.encode('Content-Encoding: aes128gcm\x00'), 16);
  const nonce = await hkdfDerive(ikm, salt, te.encode('Content-Encoding: nonce\x00'), 12);

  const aesKey = await crypto.subtle.importKey('raw', cek, { name: 'AES-GCM' }, false, ['encrypt']);
  const padded = concatBytes(plaintext, new Uint8Array([2]));
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, aesKey, padded)
  );

  const header = new Uint8Array(21 + asPublicRaw.length);
  header.set(salt, 0);
  new DataView(header.buffer).setUint32(16, 4096, false);
  header[20] = asPublicRaw.length;
  header.set(asPublicRaw, 21);

  return concatBytes(header, ciphertext);
}

async function buildVapidAuthHeader(endpoint, vapidKeys) {
  const origin = new URL(endpoint).origin;
  const headerB64 = b64UrlEncode(te.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const claimsB64 = b64UrlEncode(
    te.encode(JSON.stringify({ aud: origin, exp, sub: 'mailto:bodrum0blog@gmail.com' }))
  );
  const unsigned = `${headerB64}.${claimsB64}`;
  const privKey = await crypto.subtle.importKey(
    'jwk',
    vapidKeys.privateJwk,
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    privKey,
    te.encode(unsigned)
  );
  const jwt = `${unsigned}.${b64UrlEncode(sig)}`;
  return `vapid t=${jwt}, k=${vapidKeys.publicKey}`;
}

export class BodrumRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.db = null;
    this.vapidKeys = null;
    this.pushSubs = null;
    this.sessions = new Set();
    this.sessionAliases = new Map();
  }

  getOnlineAliases() {
    const set = new Set();
    for (const alias of this.sessionAliases.values()) {
      if (alias) set.add(alias);
    }
    return Array.from(set);
  }

  async getDb() {
    if (this.db) return this.db;
    const saved = await this.ctx.storage.get('db');
    this.db = saved || {
      version: 1,
      users: [],
      posts: [],
      messages: [],
      reports: [],
      friendRequests: [],
      follows: [],
      blocks: [],
      activityLogs: [],
      bannedAliases: [],
      bannedEmails: []
    };
    if (!Array.isArray(this.db.blocks)) this.db.blocks = [];
    return this.db;
  }

  async saveDb() {
    this.db.version = (this.db.version || 0) + 1;
    await this.ctx.storage.put('db', this.db);
  }

  async getVapidKeys() {
    if (this.vapidKeys) return this.vapidKeys;
    let saved = await this.ctx.storage.get('vapidKeys');
    if (!saved || !saved.publicKey || !saved.privateJwk) {
      const kp = await crypto.subtle.generateKey(
        { name: 'ECDSA', namedCurve: 'P-256' },
        true,
        ['sign', 'verify']
      );
      const pubRaw = await crypto.subtle.exportKey('raw', kp.publicKey);
      const privJwk = await crypto.subtle.exportKey('jwk', kp.privateKey);
      saved = {
        publicKey: b64UrlEncode(pubRaw),
        privateJwk: privJwk
      };
      await this.ctx.storage.put('vapidKeys', saved);
    }
    this.vapidKeys = saved;
    return this.vapidKeys;
  }

  async getPushSubs() {
    if (this.pushSubs) return this.pushSubs;
    const saved = await this.ctx.storage.get('pushSubs');
    this.pushSubs = saved && typeof saved === 'object' ? saved : {};
    return this.pushSubs;
  }

  async savePushSubs() {
    await this.ctx.storage.put('pushSubs', this.pushSubs || {});
  }

  async sendPushToAlias(alias, payloadObj) {
    if (!alias) return;
    const subsMap = await this.getPushSubs();
    const list = subsMap[alias];
    if (!Array.isArray(list) || list.length === 0) return;

    const vapidKeys = await this.getVapidKeys();
    const alive = [];
    let changed = false;

    for (const sub of list) {
      if (!sub || !sub.endpoint || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) {
        changed = true;
        continue;
      }
      try {
        const body = await encryptWebPushPayload(sub, payloadObj);
        const authHeader = await buildVapidAuthHeader(sub.endpoint, vapidKeys);
        const res = await fetch(sub.endpoint, {
          method: 'POST',
          headers: {
            Authorization: authHeader,
            TTL: '86400',
            Urgency: 'high',
            'Content-Encoding': 'aes128gcm',
            'Content-Type': 'application/octet-stream'
          },
          body
        });
        if (res.status === 404 || res.status === 410) {
          changed = true;
        } else {
          alive.push(sub);
        }
      } catch (_) {
        alive.push(sub);
      }
    }

    if (changed) {
      subsMap[alias] = alive;
      await this.savePushSubs();
    }
  }

  broadcast(packet, excludeWs = null) {
    const raw = JSON.stringify(packet);
    for (const ws of this.sessions) {
      if (ws === excludeWs) continue;
      try {
        ws.send(raw);
      } catch (_) {
        this.sessions.delete(ws);
      }
    }
  }

  touchUserByAlias(db, alias) {
    if (!alias) return;
    const idx = db.users.findIndex(u => u.alias === alias);
    if (idx >= 0) {
      db.users[idx].lastSeen = new Date().toISOString();
    }
  }

  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === '/api/ws') {
      if (request.headers.get('Upgrade') !== 'websocket') {
        return new Response('Expected WebSocket', { status: 426 });
      }
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      server.accept();
      this.sessions.add(server);

      const db = await this.getDb();
      try {
        server.send(JSON.stringify({ type: 'full_state', db, onlineAliases: this.getOnlineAliases() }));
      } catch (_) {}

      server.addEventListener('message', async (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          if (msg && msg.type === 'typing' && msg.fromAlias && msg.toAlias) {
            this.broadcast(msg, server);
          } else if (msg && msg.type === 'presence' && msg.alias) {
            this.sessionAliases.set(server, msg.alias);
            const dbNow = await this.getDb();
            this.touchUserByAlias(dbNow, msg.alias);
            this.broadcast({ type: 'presence_update', onlineAliases: this.getOnlineAliases() });
          } else if (msg && msg.type === 'ping') {
            server.send(JSON.stringify({ type: 'pong', ts: Date.now() }));
          }
        } catch (_) {}
      });

      server.addEventListener('close', () => {
        this.sessions.delete(server);
        if (this.sessionAliases.delete(server)) {
          this.broadcast({ type: 'presence_update', onlineAliases: this.getOnlineAliases() });
        }
      });
      server.addEventListener('error', () => {
        this.sessions.delete(server);
        if (this.sessionAliases.delete(server)) {
          this.broadcast({ type: 'presence_update', onlineAliases: this.getOnlineAliases() });
        }
      });

      return new Response(null, { status: 101, webSocket: client });
    }

    if (url.pathname === '/api/vapid-key' && request.method === 'GET') {
      const keys = await this.getVapidKeys();
      return Response.json({ ok: true, publicKey: keys.publicKey });
    }

    if (url.pathname === '/api/state' && request.method === 'GET') {
      const db = await this.getDb();
      return Response.json({ ok: true, db, onlineAliases: this.getOnlineAliases() });
    }

    if (url.pathname === '/api/action' && request.method === 'POST') {
      const body = await request.json();
      const { action, payload } = body || {};

      if (action === 'savePushSub') {
        const { alias, subscription } = payload || {};
        if (!alias || !subscription || !subscription.endpoint) {
          return Response.json({ ok: false, error: 'invalid_subscription' }, { status: 400 });
        }
        const subsMap = await this.getPushSubs();
        const existing = Array.isArray(subsMap[alias]) ? subsMap[alias] : [];
        const filtered = existing.filter(s => s && s.endpoint !== subscription.endpoint);
        filtered.push(subscription);
        subsMap[alias] = filtered.slice(-5);
        await this.savePushSubs();
        return Response.json({ ok: true });
      }

      if (action === 'removePushSub') {
        const { alias, endpoint } = payload || {};
        if (alias && endpoint) {
          const subsMap = await this.getPushSubs();
          if (Array.isArray(subsMap[alias])) {
            subsMap[alias] = subsMap[alias].filter(s => s && s.endpoint !== endpoint);
            await this.savePushSubs();
          }
        }
        return Response.json({ ok: true });
      }

      const db = await this.getDb();
      const result = this.applyAction(db, body);
      if (!result.ok) {
        return Response.json(result, { status: 400 });
      }
      await this.saveDb();
      this.broadcast({ type: 'full_state', db, onlineAliases: this.getOnlineAliases() });

      if (result.pushTarget && result.pushPayload) {
        this.ctx.waitUntil(this.sendPushToAlias(result.pushTarget, result.pushPayload));
      }

      return Response.json({ ok: true, db, onlineAliases: this.getOnlineAliases(), data: result.data || null });
    }

    return new Response('Not Found', { status: 404 });
  }

  applyAction(db, body) {
    const { action, payload } = body || {};
    if (!action || !payload) return { ok: false, error: 'invalid_payload' };

    switch (action) {
      case 'register': {
        const { user } = payload;
        if (!user || !user.alias || !user.email) return { ok: false, error: 'missing_fields' };
        const aLower = user.alias.toLowerCase();
        const eLower = user.email.toLowerCase();
        if (db.bannedAliases.includes(aLower) || db.bannedEmails.includes(eLower)) {
          return { ok: false, error: 'banned' };
        }
        if (db.users.some(u => u.alias.toLowerCase() === aLower)) {
          return { ok: false, error: 'alias_taken' };
        }
        if (db.users.some(u => (u.email || '').toLowerCase() === eLower)) {
          return { ok: false, error: 'email_taken' };
        }
        user.lastSeen = new Date().toISOString();
        db.users.push(user);
        return { ok: true, data: user };
      }

      case 'upsertUser': {
        const { user } = payload;
        if (!user || !user.id) return { ok: false, error: 'missing_user' };
        const idx = db.users.findIndex(u => u.id === user.id || u.alias === user.alias);
        if (idx >= 0) db.users[idx] = { ...db.users[idx], ...user, lastSeen: new Date().toISOString() };
        else db.users.push({ ...user, lastSeen: new Date().toISOString() });
        return { ok: true, data: user };
      }

      case 'touchOnline': {
        const { userId, alias, lastSeen } = payload;
        const idx = db.users.findIndex(u => (userId && u.id === userId) || (alias && u.alias === alias));
        if (idx >= 0) db.users[idx].lastSeen = lastSeen || new Date().toISOString();
        return { ok: true };
      }

      case 'createPost': {
        const { post } = payload;
        if (!post || !post.id) return { ok: false, error: 'missing_post' };
        if (!db.posts.some(p => p.id === post.id)) {
          db.posts.unshift(post);
        }
        this.touchUserByAlias(db, post.authorAlias);
        return { ok: true, data: post };
      }

      case 'toggleLike': {
        const { postId, userId } = payload;
        const post = db.posts.find(p => p.id === postId);
        if (!post) return { ok: false, error: 'not_found' };
        const likedBy = Array.isArray(post.likedBy) ? post.likedBy : [];
        post.likedBy = likedBy.includes(userId)
          ? likedBy.filter(id => id !== userId)
          : [...likedBy, userId];
        post.likes = post.likedBy.length;
        return { ok: true };
      }

      case 'editPost': {
        const { postId, content, category, authorAlias } = payload;
        const post = db.posts.find(p => p.id === postId);
        if (!post) return { ok: false, error: 'not_found' };
        if (authorAlias && post.authorAlias !== authorAlias) return { ok: false, error: 'forbidden' };
        const ageMs = Date.now() - new Date(post.createdAt).getTime();
        if (ageMs > 24 * 60 * 60 * 1000) return { ok: false, error: 'edit_window_expired' };
        if (content) post.content = content;
        if (category) post.category = category;
        post.editedAt = new Date().toISOString();
        return { ok: true, data: post };
      }

      case 'deletePost': {
        const { postId } = payload;
        db.posts = db.posts.filter(p => p.id !== postId);
        return { ok: true };
      }

      case 'sendMessage': {
        const { msg } = payload;
        if (!msg || !msg.id) return { ok: false, error: 'missing_msg' };
        this.touchUserByAlias(db, msg.senderAlias);
        db.messages.forEach(m => {
          if (m.senderAlias === msg.receiverAlias && m.receiverAlias === msg.senderAlias && !m.read) {
            m.delivered = true;
            m.read = true;
          }
        });
        let isNew = false;
        if (!db.messages.some(m => m.id === msg.id)) {
          db.messages.push({ ...msg, delivered: true });
          db.messages.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
          isNew = true;
        }
        return {
          ok: true,
          data: msg,
          pushTarget: isNew ? msg.receiverAlias : null,
          pushPayload: isNew ? {
            title: `💬 ${msg.senderAlias}`,
            body: String(msg.text || '').slice(0, 120),
            tag: `msg-${msg.senderAlias}`,
            url: '/'
          } : null
        };
      }

      case 'deleteMessage': {
        const { msgId, requesterAlias, isOwner } = payload;
        const msg = db.messages.find(m => m.id === msgId);
        if (!msg) return { ok: false, error: 'not_found' };
        if (!isOwner && msg.senderAlias !== requesterAlias) return { ok: false, error: 'forbidden' };
        const ageMs = Date.now() - new Date(msg.createdAt).getTime();
        if (!isOwner && ageMs > 24 * 60 * 60 * 1000) return { ok: false, error: 'delete_window_expired' };
        msg.deleted = true;
        msg.deletedByOwner = !!(isOwner && msg.senderAlias !== requesterAlias);
        msg.text = '';
        msg.reactions = {};
        msg.replyTo = null;
        return { ok: true, data: msg };
      }

      case 'editMessage': {
        const { msgId, text, senderAlias } = payload;
        const msg = db.messages.find(m => m.id === msgId);
        if (!msg) return { ok: false, error: 'not_found' };
        if (msg.senderAlias !== senderAlias) return { ok: false, error: 'forbidden' };
        const ageMs = Date.now() - new Date(msg.createdAt).getTime();
        if (ageMs > 15 * 60 * 1000) return { ok: false, error: 'edit_window_expired' };
        if (!text || !String(text).trim()) return { ok: false, error: 'empty_text' };
        msg.text = String(text).trim();
        msg.edited = true;
        msg.editedAt = new Date().toISOString();
        return { ok: true, data: msg };
      }

      case 'reactMessage': {
        const { msgId, emoji, alias } = payload;
        const msg = db.messages.find(m => m.id === msgId);
        if (!msg || !emoji || !alias) return { ok: false, error: 'not_found' };
        if (!msg.reactions || typeof msg.reactions !== 'object') msg.reactions = {};
        const list = Array.isArray(msg.reactions[emoji]) ? msg.reactions[emoji] : [];
        if (list.includes(alias)) {
          const next = list.filter(a => a !== alias);
          if (next.length > 0) msg.reactions[emoji] = next;
          else delete msg.reactions[emoji];
        } else {
          msg.reactions[emoji] = [...list, alias];
        }
        return { ok: true, data: msg };
      }

      case 'markRead': {
        const { readerAlias, partnerAlias } = payload;
        this.touchUserByAlias(db, readerAlias);
        db.messages.forEach(m => {
          if (m.senderAlias === partnerAlias && m.receiverAlias === readerAlias) {
            m.delivered = true;
            m.read = true;
          }
        });
        return { ok: true };
      }

      case 'friendRequest': {
        const { fromAlias, toAlias, status } = payload;
        this.touchUserByAlias(db, fromAlias);
        const idx = db.friendRequests.findIndex(
          r => (r.fromAlias === fromAlias && r.toAlias === toAlias) ||
               (r.fromAlias === toAlias && r.toAlias === fromAlias)
        );
        if (idx >= 0) {
          db.friendRequests[idx] = {
            ...db.friendRequests[idx],
            fromAlias: status === 'pending' ? fromAlias : db.friendRequests[idx].fromAlias,
            toAlias: status === 'pending' ? toAlias : db.friendRequests[idx].toAlias,
            status,
            updatedAt: new Date().toISOString()
          };
        } else {
          db.friendRequests.push({
            id: 'fr-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
            fromAlias,
            toAlias,
            status,
            createdAt: new Date().toISOString()
          });
        }
        const pushTarget = status === 'pending' ? toAlias : (status === 'accepted' ? fromAlias : null);
        const pushPayload = status === 'pending'
          ? { title: '🤝 طلب صداقة جديد', body: `${fromAlias} أرسل لك طلب صداقة`, tag: `fr-${fromAlias}`, url: '/' }
          : (status === 'accepted'
              ? { title: '✓ تم قبول الصداقة', body: `${toAlias} قبل طلب الصداقة`, tag: `fr-acc-${toAlias}`, url: '/' }
              : null);
        return { ok: true, pushTarget, pushPayload };
      }

      case 'toggleFollow': {
        const { follower, following } = payload;
        this.touchUserByAlias(db, follower);
        const exists = db.follows.some(f => f.follower === follower && f.following === following);
        if (exists) {
          db.follows = db.follows.filter(f => !(f.follower === follower && f.following === following));
        } else {
          db.follows.push({ follower, following, createdAt: new Date().toISOString() });
        }
        return { ok: true };
      }

      case 'toggleBlock': {
        const { blockerAlias, blockedAlias } = payload;
        if (!blockerAlias || !blockedAlias || blockerAlias === blockedAlias) {
          return { ok: false, error: 'invalid_block' };
        }
        if (!Array.isArray(db.blocks)) db.blocks = [];
        const exists = db.blocks.some(b => b.blockerAlias === blockerAlias && b.blockedAlias === blockedAlias);
        if (exists) {
          db.blocks = db.blocks.filter(b => !(b.blockerAlias === blockerAlias && b.blockedAlias === blockedAlias));
        } else {
          db.blocks.push({ blockerAlias, blockedAlias, createdAt: new Date().toISOString() });
        }
        return { ok: true };
      }

      case 'changeAlias': {
        const { userId, oldAlias, newAlias, aliasChanges } = payload;
        if (db.users.some(u => u.id !== userId && u.alias.toLowerCase() === newAlias.toLowerCase())) {
          return { ok: false, error: 'alias_taken' };
        }
        const uIdx = db.users.findIndex(u => u.id === userId);
        if (uIdx >= 0) {
          db.users[uIdx].alias = newAlias;
          db.users[uIdx].aliasChanges = aliasChanges;
        }
        db.posts.forEach(p => { if (p.authorAlias === oldAlias) p.authorAlias = newAlias; });
        db.messages.forEach(m => {
          if (m.senderAlias === oldAlias) m.senderAlias = newAlias;
          if (m.receiverAlias === oldAlias) m.receiverAlias = newAlias;
        });
        db.friendRequests.forEach(r => {
          if (r.fromAlias === oldAlias) r.fromAlias = newAlias;
          if (r.toAlias === oldAlias) r.toAlias = newAlias;
        });
        db.follows.forEach(f => {
          if (f.follower === oldAlias) f.follower = newAlias;
          if (f.following === oldAlias) f.following = newAlias;
        });
        if (Array.isArray(db.blocks)) {
          db.blocks.forEach(b => {
            if (b.blockerAlias === oldAlias) b.blockerAlias = newAlias;
            if (b.blockedAlias === oldAlias) b.blockedAlias = newAlias;
          });
        }
        db.reports.forEach(rep => {
          if (rep.reporterAlias === oldAlias) rep.reporterAlias = newAlias;
          if (rep.reportedAlias === oldAlias) rep.reportedAlias = newAlias;
        });
        return { ok: true };
      }

      case 'submitReport': {
        const { report } = payload;
        if (report && report.id) db.reports.unshift(report);
        return { ok: true };
      }

      case 'banUser': {
        const { userId } = payload;
        const target = db.users.find(u => u.id === userId);
        if (!target || target.isOwner) return { ok: false, error: 'cannot_ban' };
        const aLower = target.alias.toLowerCase();
        const eLower = (target.email || '').toLowerCase();
        if (!db.bannedAliases.includes(aLower)) db.bannedAliases.push(aLower);
        if (eLower && !db.bannedEmails.includes(eLower)) db.bannedEmails.push(eLower);
        db.users = db.users.filter(u => u.id !== userId);
        db.posts = db.posts.filter(p => p.authorId !== userId && p.authorAlias !== target.alias);
        return { ok: true };
      }

      case 'unbanUser': {
        const { aliasLower } = payload;
        db.bannedAliases = db.bannedAliases.filter(a => a !== aliasLower);
        return { ok: true };
      }

      default:
        return { ok: false, error: 'unknown_action' };
    }
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      const id = env.BODRUM_ROOM.idFromName('global-bodrum-room');
      const stub = env.BODRUM_ROOM.get(id);
      return stub.fetch(request);
    }
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response('Static assets binding missing', { status: 500 });
  }
};
