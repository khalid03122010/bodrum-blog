export class BodrumRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.db = null;
    this.sessions = new Set();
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
        server.send(JSON.stringify({ type: 'full_state', db }));
      } catch (_) {}

      server.addEventListener('message', async (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          if (msg && msg.type === 'typing' && msg.fromAlias && msg.toAlias) {
            this.broadcast(msg, server);
          } else if (msg && msg.type === 'ping') {
            server.send(JSON.stringify({ type: 'pong', ts: Date.now() }));
          }
        } catch (_) {}
      });

      server.addEventListener('close', () => {
        this.sessions.delete(server);
      });
      server.addEventListener('error', () => {
        this.sessions.delete(server);
      });

      return new Response(null, { status: 101, webSocket: client });
    }

    if (url.pathname === '/api/state' && request.method === 'GET') {
      const db = await this.getDb();
      return Response.json({ ok: true, db });
    }

    if (url.pathname === '/api/action' && request.method === 'POST') {
      const body = await request.json();
      const db = await this.getDb();
      const result = this.applyAction(db, body);
      if (!result.ok) {
        return Response.json(result, { status: 400 });
      }
      await this.saveDb();
      this.broadcast({ type: 'full_state', db });
      return Response.json({ ok: true, db, data: result.data || null });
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

      case 'deletePost': {
        const { postId } = payload;
        db.posts = db.posts.filter(p => p.id !== postId);
        return { ok: true };
      }

      case 'sendMessage': {
        const { msg } = payload;
        if (!msg || !msg.id) return { ok: false, error: 'missing_msg' };
        this.touchUserByAlias(db, msg.senderAlias);
        // Mark any earlier messages from receiver to sender as read since sender just replied
        db.messages.forEach(m => {
          if (m.senderAlias === msg.receiverAlias && m.receiverAlias === msg.senderAlias && !m.read) {
            m.delivered = true;
            m.read = true;
          }
        });
        if (!db.messages.some(m => m.id === msg.id)) {
          db.messages.push({ ...msg, delivered: true });
          db.messages.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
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
        return { ok: true };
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
