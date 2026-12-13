(() => {
  'use strict';

  const STORAGE_KEY = 'bodrum_blog_db_v3';
  const SESSION_KEY = 'bodrum_blog_session_v3';
  const PREFS_KEY = 'bodrum_blog_prefs_v3';
  const SYNC_CHANNEL = 'bodrum_blog_sync_v3';
  const CLOUD_URL_KEY = 'bodrum_blog_cloud_url_v1';
  const DEFAULT_CLOUD_DB_URL = ''; // ضع رابط Firebase Realtime Database هنا للربط التلقائي للجميع
  const MAX_PRE_FRIEND_MESSAGES = 3;

  const OWNER_CONFIG = {
    alias: 'الغراب',
    email: 'bodrum0blog@gmail.com',
    password: 'K-Rox_1203',
    avatar: '🦅'
  };

  const AVATARS = ['🕊️', '🌙', '🦊', '🌊', '🌵', '🪐', '🦉', '🍂', '🦋', '⭐', '🌿', '☁️'];

  const CHAT_THEMES = {
    dark: { id: 'dark', labelAr: 'ليلي داكن', labelEn: 'Dark Slate', labelTr: 'Koyu Tema', cls: 'chat-wallpaper-dark' },
    sky: { id: 'sky', labelAr: 'سماوي بودروم', labelEn: 'Bodrum Sky', labelTr: 'Gökyüzü', cls: 'chat-wallpaper-sky' },
    sand: { id: 'sand', labelAr: 'كلاسيكي دافئ', labelEn: 'Warm Classic', labelTr: 'Klasik', cls: 'chat-wallpaper-sand' },
    emerald: { id: 'emerald', labelAr: 'زمردي هادئ', labelEn: 'Deep Emerald', labelTr: 'Zümrüt', cls: 'chat-wallpaper-emerald' }
  };

  const RANDOM_ALIASES = {
    ar: ['مسافر_الليل', 'غيمة_هادئة', 'نجم_البحر', 'ظل_الصباح', 'همس_المطر', 'طائر_الشمال'],
    en: ['Night_Traveler', 'Quiet_Cloud', 'Sea_Star', 'Morning_Shadow', 'Rain_Whisper', 'North_Bird'],
    tr: ['Gece_Yolcusu', 'Sessiz_Bulut', 'Deniz_Yildizi', 'Sabah_Golgesi', 'Yagmur_Fisiltisi', 'Kuzey_Kusu']
  };

  const CATEGORIES = [
    { id: 'all', ar: 'الكل', en: 'All', tr: 'Tümü', icon: '✨' },
    { id: 'stress', ar: 'ضغوط نفسية', en: 'Stress', tr: 'Stres', icon: '🌧️' },
    { id: 'loneliness', ar: 'وحدة', en: 'Loneliness', tr: 'Yalnızlık', icon: '🍂' },
    { id: 'relationships', ar: 'علاقات', en: 'Relationships', tr: 'İlişkiler', icon: '💔' },
    { id: 'study', ar: 'دراسة وعمل', en: 'Study & Work', tr: 'Okul ve İş', icon: '📚' },
    { id: 'advice', ar: 'نصيحة', en: 'Advice', tr: 'Tavsiye', icon: '💡' }
  ];

  const I18N = {
    ar: {
      appName: 'مدونة بودروم',
      appSubtitle: 'مساحتك الآمنة للفضفضة المجهولة.. شارك ما في قلبك بأسماء مستعارة وساند الآخرين.',
      chooseAvatar: 'اختر رمزك المستعار:',
      aliasLabel: 'الاسم المستعار',
      aliasHint: '* لا تكتب اسمك الحقيقي حفاظاً على خصوصيتك.',
      emailLabel: 'البريد الإلكتروني الشخصي',
      emailPlaceholder: 'example@gmail.com',
      emailHint: '* بريدك سري تماماً ولن يظهر لأي مستخدم آخر.',
      passwordLabel: 'كلمة المرور (6 أحرف على الأقل)',
      passwordPlaceholder: '••••••••',
      createAccountBtn: 'إنشاء حساب ←',
      haveAccountLink: 'لديك حساب سابق؟ تسجيل دخول',
      noAccountLink: 'مستخدم جديد؟ إنشاء حساب',
      loginTitle: 'تسجيل الدخول',
      loginSubtitle: 'أدخل اسمك المستعار وبريدك الإلكتروني وكلمة المرور.',
      loginIdentifierLabel: 'الاسم المستعار أو البريد الإلكتروني',
      loginBtn: 'دخول إلى مدونة بودروم',
      fillAllFieldsError: 'يرجى تعبئة جميع الحقول المطلوبة.',
      invalidEmailError: 'يرجى إدخال بريد إلكتروني صحيح.',
      shortPasswordError: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.',
      bannedAccountError: 'هذا الحساب محظور من قبل الإدارة.',
      aliasTakenError: 'هذا الاسم المستعار مستخدم بالفعل.',
      emailTakenError: 'هذا البريد الإلكتروني مسجل مسبقاً.',
      accountNotFoundError: 'لم يتم العثور على حساب بهذه البيانات.',
      wrongPasswordError: 'كلمة المرور غير صحيحة.',
      connectedAnonymous: 'مدونة بودروم • هوية مخفية',
      reloadAppTitle: 'تحديث البيانات',
      reloadedSuccessMsg: 'تم تحديث البيانات بنجاح ✓',
      chatThemeLabel: 'ثيم المحادثة',
      themeLabel: 'مظهر التطبيق',
      themeLight: 'أبيض',
      themeOffwhite: 'أوف وايت',
      themeDark: 'داكن',
      languageLabel: 'اللغة / Language / Dil',
      settingsTitle: 'الإعدادات والقواعد',
      privateAccountTitle: 'حساب خاص (برايفت)',
      privateAccountDesc: 'عند التفعيل، تختفي منشوراتك ومتابعوك عن غير الأصدقاء.',
      privateBadge: 'خاص 🔒',
      publicBadge: 'عام 🌐',
      privateLockedTitle: 'هذا الحساب خاص',
      privateLockedDesc: 'أرسل طلب صداقة أو رسالة (بحد أقصى 3 رسائل قبل قبول الصداقة).',
      followersLabel: 'المتابعون',
      followingLabel: 'يتابع',
      postsCountShort: 'المنشورات',
      followBtn: 'متابعة',
      unfollowBtn: 'إلغاء المتابعة',
      friendRequestsTabTitle: 'طلبات الصداقة',
      noFriendRequestsYet: 'لا توجد طلبات صداقة حالياً.',
      noFollowersYet: 'لا يوجد متابعون حتى الآن.',
      noFollowingYet: 'لا يتابع أي حساب حتى الآن.',
      editAvatarTitle: 'تغيير الرمز الشخصي',
      editAliasTitle: 'تغيير الاسم المستعار (3 مرات سنوياً)',
      editPasswordTitle: 'تغيير كلمة المرور (3 مرات سنوياً)',
      editEmailTitle: 'تغيير البريد الإلكتروني',
      outOfThree: 'من 3',
      unlimitedLabel: 'بلا حدود ∞',
      saveChangeBtn: 'حفظ',
      yearlyLimitReached: 'وصلت للحد السنوي (3 مرات)، يتجدد في 1/1.',
      rulesTitle: 'قواعد مدونة بودروم',
      rulesList: [
        'يُمنع ذكر اسمك الحقيقي أو أي معلومات تكشف هويتك.',
        'يُمنع مشاركة أرقام الهواتف أو حسابات التواصل الخارجية.',
        'يُمنع التنمر أو السخرية من مشاكل الآخرين.'
      ],
      logoutBtn: 'تسجيل الخروج',
      noPostsYet: 'لا توجد منشورات بعد. كن أول من يشارك فضفضته!',
      feelWithYou: 'أشعر بك',
      privateChatBtn: 'محادثة خاصة',
      friendRequestBtn: 'طلب صداقة',
      friendRequestPending: 'بانتظار القبول',
      friendRequestIncoming: 'قبول الصداقة',
      friendRequestReject: 'رفض',
      friendsBadge: 'أصدقاء ✓',
      friendRequestSentMsg: 'تم إرسال طلب الصداقة.',
      friendRequestAcceptedMsg: 'تم قبول طلب الصداقة! يمكنك الآن المراسلة بحرية.',
      friendRequestRejectedMsg: 'تم رفض طلب الصداقة.',
      preFriendLimitError: 'الحد الأقصى 3 رسائل قبل قبول طلب الصداقة.',
      preFriendRemainingLabel: 'المتبقي قبل قبول الصداقة:',
      onlineStatus: 'متصل الآن',
      offlineStatus: 'غير متصل',
      reportBtn: 'إبلاغ',
      deletePostBtn: 'حذف',
      postDeletedMsg: 'تم حذف المنشور.',
      deleteAccountBtn: 'حظر نهائي',
      accountDeletedMsg: 'تم حظر الحساب وحذف منشوراته.',
      unbanAccountBtn: 'إلغاء الحظر',
      accountRestoredMsg: 'تم إلغاء الحظر عن الحساب.',
      newPostTitle: 'أخرج ما في قلبك..',
      postCategoryLabel: 'تصنيف الفضفضة',
      postContentLabel: 'اكتب فضفضتك بهدوء',
      postContentPlaceholder: 'اكتب كل ما يزعجك هنا بكل حرية.. لا أحد يعرف من أنت...',
      publishPostBtn: 'نشر الفضفضة بسرية',
      ruleViolationAlert: '⚠️ يمنع كتابة أرقام الهواتف أو حسابات التواصل الخارجي.',
      spacesTitle: 'مساحات الدعم الجماعي',
      postsCountLabel: 'منشور',
      chatsTitle: 'المحادثات الخاصة',
      noChatsYet: 'لا توجد محادثات بعد. افتح أي بروفايل لبدء محادثة.',
      chatPlaceholder: 'اكتب رسالة...',
      sendBtn: 'إرسال',
      navHome: 'الرئيسية',
      navSpaces: 'المساحات',
      navChats: 'الخاص',
      navProfile: 'البروفايل',
      navOwner: 'الإدارة',
      ownerPanelTitle: 'لوحة الإدارة',
      ownerStatsUsers: 'عدد الأعضاء',
      ownerStatsOnline: 'المتصلون الآن',
      blockBtn: 'حظر',
      unblockBtn: 'إلغاء الحظر',
      blockedUserMsg: 'تم حظر المستخدم.',
      unblockedUserMsg: 'تم إلغاء الحظر.',
      ownerStatsPosts: 'المنشورات',
      ownerStatsReports: 'البلاغات',
      ownerUsersSection: 'الأعضاء والنشاط',
      noOtherUsers: 'لا يوجد أعضاء آخرون مسجلون حالياً.',
      ownerReportsSection: 'سجل البلاغات',
      noReportsYet: 'لا توجد بلاغات حالياً.',
      reportReasonPrompt: 'اذكر سبب البلاغ:',
      reportReasonPlaceholder: 'مثال: مشاركة رقم هاتف أو إساءة...',
      sendReportBtn: 'إرسال البلاغ بسرية',
      reportSentSilent: 'تم إرسال بلاغك للإدارة بسرية.',
      searchPlaceholder: 'ابحث عن حساب أو كلمة في الفضفضات...'
    },
    en: {
      appName: 'Bodrum Blog',
      appSubtitle: 'Your safe space for anonymous venting. Share what is on your mind under an alias.',
      chooseAvatar: 'Choose your anonymous icon:',
      aliasLabel: 'Alias Name',
      aliasHint: '* Never use your real name.',
      emailLabel: 'Personal Email',
      emailPlaceholder: 'example@gmail.com',
      emailHint: '* Your email is private and never shown to others.',
      passwordLabel: 'Password (min 6 characters)',
      passwordPlaceholder: '••••••••',
      createAccountBtn: 'Create Account →',
      haveAccountLink: 'Already have an account? Log in',
      noAccountLink: 'New user? Create account',
      loginTitle: 'Log in',
      loginSubtitle: 'Enter your alias, email, and password.',
      loginIdentifierLabel: 'Alias or Email',
      loginBtn: 'Enter Bodrum Blog',
      fillAllFieldsError: 'Please fill in all required fields.',
      invalidEmailError: 'Please enter a valid email address.',
      shortPasswordError: 'Password must be at least 6 characters.',
      bannedAccountError: 'This account is banned.',
      aliasTakenError: 'This alias is already taken.',
      emailTakenError: 'This email is already registered.',
      accountNotFoundError: 'No account found with these credentials.',
      wrongPasswordError: 'Incorrect password.',
      connectedAnonymous: 'Bodrum Blog • Anonymous',
      reloadAppTitle: 'Refresh Data',
      reloadedSuccessMsg: 'Data refreshed ✓',
      chatThemeLabel: 'Chat Theme',
      themeLabel: 'App Theme',
      themeLight: 'Light',
      themeOffwhite: 'Off-White',
      themeDark: 'Dark',
      languageLabel: 'Language / اللغة / Dil',
      settingsTitle: 'Settings & Rules',
      privateAccountTitle: 'Private Account',
      privateAccountDesc: 'Hides your posts and followers from non-friends.',
      privateBadge: 'Private 🔒',
      publicBadge: 'Public 🌐',
      privateLockedTitle: 'This account is Private',
      privateLockedDesc: 'Send a friend request or up to 3 messages before acceptance.',
      followersLabel: 'Followers',
      followingLabel: 'Following',
      postsCountShort: 'Posts',
      followBtn: 'Follow',
      unfollowBtn: 'Unfollow',
      friendRequestsTabTitle: 'Friend Requests',
      noFriendRequestsYet: 'No friend requests yet.',
      noFollowersYet: 'No followers yet.',
      noFollowingYet: 'Not following anyone yet.',
      editAvatarTitle: 'Change Icon',
      editAliasTitle: 'Change Alias (3x/year)',
      editPasswordTitle: 'Change Password (3x/year)',
      editEmailTitle: 'Change Email',
      outOfThree: 'of 3',
      unlimitedLabel: 'Unlimited ∞',
      saveChangeBtn: 'Save',
      yearlyLimitReached: 'Yearly limit (3/year) reached.',
      rulesTitle: 'Bodrum Blog Rules',
      rulesList: [
        'Never share your real name or identifying details.',
        'Do not share phone numbers or external social handles.',
        'Zero tolerance for bullying or harassment.'
      ],
      logoutBtn: 'Log Out',
      noPostsYet: 'No posts yet. Be the first to share!',
      feelWithYou: 'I feel you',
      privateChatBtn: 'Private Chat',
      friendRequestBtn: 'Add Friend',
      friendRequestPending: 'Pending',
      friendRequestIncoming: 'Accept',
      friendRequestReject: 'Decline',
      friendsBadge: 'Friends ✓',
      friendRequestSentMsg: 'Friend request sent.',
      friendRequestAcceptedMsg: 'Friend request accepted!',
      friendRequestRejectedMsg: 'Friend request declined.',
      preFriendLimitError: 'You can send up to 3 messages before friend acceptance.',
      preFriendRemainingLabel: 'Left before acceptance:',
      onlineStatus: 'Online',
      offlineStatus: 'Offline',
      reportBtn: 'Report',
      deletePostBtn: 'Delete',
      postDeletedMsg: 'Post deleted.',
      deleteAccountBtn: 'Ban',
      accountDeletedMsg: 'Account banned and posts removed.',
      unbanAccountBtn: 'Unban',
      accountRestoredMsg: 'Account restored.',
      newPostTitle: 'Let it out..',
      postCategoryLabel: 'Category',
      postContentLabel: 'Write calmly',
      postContentPlaceholder: 'Write whatever is on your mind..',
      publishPostBtn: 'Post Anonymously',
      ruleViolationAlert: '⚠️ Phone numbers or external contact info are not allowed.',
      spacesTitle: 'Support Spaces',
      postsCountLabel: 'posts',
      chatsTitle: 'Private Chats',
      noChatsYet: 'No private chats yet. Open any profile to start.',
      chatPlaceholder: 'Type a message...',
      sendBtn: 'Send',
      navHome: 'Feed',
      navSpaces: 'Spaces',
      navChats: 'Chats',
      navProfile: 'Profile',
      navOwner: 'Admin',
      ownerPanelTitle: 'Admin Panel',
      ownerStatsUsers: 'Members',
      ownerStatsOnline: 'Online Now',
      blockBtn: 'Block',
      unblockBtn: 'Unblock',
      blockedUserMsg: 'User blocked.',
      unblockedUserMsg: 'User unblocked.',
      ownerStatsPosts: 'Posts',
      ownerStatsReports: 'Reports',
      ownerUsersSection: 'Members & Activity',
      noOtherUsers: 'No other registered members yet.',
      ownerReportsSection: 'Reports',
      noReportsYet: 'No reports yet.',
      reportReasonPrompt: 'Reason for reporting:',
      reportReasonPlaceholder: 'e.g., sharing phone number or abuse...',
      sendReportBtn: 'Send Report',
      reportSentSilent: 'Report sent to administration.',
      searchPlaceholder: 'Search accounts or posts...'
    },
    tr: {
      appName: 'Bodrum Blog',
      appSubtitle: 'Anonim iç dökme için güvenli alanın. Takma adla paylaş ve destek ol.',
      chooseAvatar: 'Anonim simgeni seç:',
      aliasLabel: 'Takma Ad',
      aliasHint: '* Gizliliğin için gerçek adını yazma.',
      emailLabel: 'Kişisel E-posta',
      emailPlaceholder: 'ornek@gmail.com',
      emailHint: '* E-postan gizlidir ve kimseye görünmez.',
      passwordLabel: 'Şifre (en az 6 karakter)',
      passwordPlaceholder: '••••••••',
      createAccountBtn: 'Hesap Oluştur ←',
      haveAccountLink: 'Hesabın var mı? Giriş yap',
      noAccountLink: 'Yeni kullanıcı? Hesap oluştur',
      loginTitle: 'Giriş Yap',
      loginSubtitle: 'Takma adın, e-postan ve şifrenle giriş yap.',
      loginIdentifierLabel: 'Takma Ad veya E-posta',
      loginBtn: 'Giriş Yap',
      fillAllFieldsError: 'Lütfen tüm alanları doldurun.',
      invalidEmailError: 'Geçerli bir e-posta girin.',
      shortPasswordError: 'Şifre en az 6 karakter olmalıdır.',
      bannedAccountError: 'Bu hesap engellenmiştir.',
      aliasTakenError: 'Bu takma ad zaten alınmış.',
      emailTakenError: 'Bu e-posta zaten kayıtlı.',
      accountNotFoundError: 'Hesap bulunamadı.',
      wrongPasswordError: 'Şifre hatalı.',
      connectedAnonymous: 'Bodrum Blog • Gizli Kimlik',
      reloadAppTitle: 'Yenile',
      reloadedSuccessMsg: 'Veriler güncellendi ✓',
      chatThemeLabel: 'Sohbet Teması',
      themeLabel: 'Uygulama Teması',
      themeLight: 'Açık',
      themeOffwhite: 'Kırık Beyaz',
      themeDark: 'Koyu',
      languageLabel: 'Dil / Language / اللغة',
      settingsTitle: 'Ayarlar ve Kurallar',
      privateAccountTitle: 'Gizli Hesap',
      privateAccountDesc: 'Gönderilerini ve takipçilerini arkadaş olmayanlardan gizler.',
      privateBadge: 'Gizli 🔒',
      publicBadge: 'Açık 🌐',
      privateLockedTitle: 'Bu hesap Gizli',
      privateLockedDesc: 'Arkadaşlık isteği veya kabul öncesi en fazla 3 mesaj gönder.',
      followersLabel: 'Takipçiler',
      followingLabel: 'Takip',
      postsCountShort: 'Gönderiler',
      followBtn: 'Takip Et',
      unfollowBtn: 'Takibi Bırak',
      friendRequestsTabTitle: 'Arkadaşlık İstekleri',
      noFriendRequestsYet: 'Henüz istek yok.',
      noFollowersYet: 'Henüz takipçi yok.',
      noFollowingYet: 'Kimseyi takip etmiyor.',
      editAvatarTitle: 'Simgeyi Değiştir',
      editAliasTitle: 'Takma Adı Değiştir (Yılda 3 kez)',
      editPasswordTitle: 'Şifreyi Değiştir (Yılda 3 kez)',
      editEmailTitle: 'E-postayı Değiştir',
      outOfThree: '/ 3',
      unlimitedLabel: 'Sınırsız ∞',
      saveChangeBtn: 'Kaydet',
      yearlyLimitReached: 'Yıllık limite ulaşıldı.',
      rulesTitle: 'Bodrum Blog Kuralları',
      rulesList: [
        'Gerçek adını veya kimlik bilgilerini paylaşma.',
        'Telefon numarası veya sosyal medya hesabı paylaşma.',
        'Zorbalık kesinlikle yasaktır.'
      ],
      logoutBtn: 'Çıkış Yap',
      noPostsYet: 'Henüz gönderi yok. İlk paylaşımı sen yap!',
      feelWithYou: 'Seni anlıyorum',
      privateChatBtn: 'Özel Sohbet',
      friendRequestBtn: 'Arkadaş Ekle',
      friendRequestPending: 'Beklemede',
      friendRequestIncoming: 'Kabul Et',
      friendRequestReject: 'Reddet',
      friendsBadge: 'Arkadaş ✓',
      friendRequestSentMsg: 'Arkadaşlık isteği gönderildi.',
      friendRequestAcceptedMsg: 'Arkadaşlık isteği kabul edildi!',
      friendRequestRejectedMsg: 'İstek reddedildi.',
      preFriendLimitError: 'Kabul edilmeden önce en fazla 3 mesaj gönderebilirsiniz.',
      preFriendRemainingLabel: 'Kabul öncesi kalan:',
      onlineStatus: 'Çevrimiçi',
      offlineStatus: 'Çevrimdışı',
      reportBtn: 'Şikayet Et',
      deletePostBtn: 'Sil',
      postDeletedMsg: 'Gönderi silindi.',
      deleteAccountBtn: 'Engelle',
      accountDeletedMsg: 'Hesap engellendi.',
      unbanAccountBtn: 'Engeli Kaldır',
      accountRestoredMsg: 'Engel kaldırıldı.',
      newPostTitle: 'İçini dök..',
      postCategoryLabel: 'Kategori',
      postContentLabel: 'Sakinçe yaz',
      postContentPlaceholder: 'Seni sıkan her şeyi özgürce yaz..',
      publishPostBtn: 'Anonim Paylaş',
      ruleViolationAlert: '⚠️ Telefon veya harici iletişim bilgisi yasaktır.',
      spacesTitle: 'Destek Alanları',
      postsCountLabel: 'gönderi',
      chatsTitle: 'Özel Sohbetler',
      noChatsYet: 'Henüz sohbet yok.',
      chatPlaceholder: 'Mesaj yaz...',
      sendBtn: 'Gönder',
      navHome: 'Ana Sayfa',
      navSpaces: 'Alanlar',
      navChats: 'Sohbetler',
      navProfile: 'Profil',
      navOwner: 'Yönetim',
      ownerPanelTitle: 'Yönetim Paneli',
      ownerStatsUsers: 'Üyeler',
      ownerStatsOnline: 'Çevrimiçi',
      blockBtn: 'Engelle',
      unblockBtn: 'Engeli Kaldır',
      blockedUserMsg: 'Kullanıcı engellendi.',
      unblockedUserMsg: 'Engel kaldırıldı.',
      ownerStatsPosts: 'Gönderiler',
      ownerStatsReports: 'Şikayetler',
      ownerUsersSection: 'Üyeler ve Aktivite',
      noOtherUsers: 'Başka üye yok.',
      ownerReportsSection: 'Şikayetler',
      noReportsYet: 'Şikayet yok.',
      reportReasonPrompt: 'Şikayet nedeni:',
      reportReasonPlaceholder: 'Örn: telefon paylaşımı...',
      sendReportBtn: 'Şikayet Gönder',
      reportSentSilent: 'Şikayet yönetime iletildi.',
      searchPlaceholder: 'Hesap veya gönderi ara...'
    }
  };

  // Data Store
  let db = {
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

  const state = {
    lang: 'ar',
    theme: 'light',
    chatTheme: 'dark',
    showChatThemeMenu: false,
    isReloading: false,
    searchQuery: '',
    authMode: 'register',
    currentUser: null,
    activeTab: 'home',
    selectedCategory: 'all',
    activeChatPartner: null,
    ownerViewingPair: null,
    chatIsAtBottom: true,
    typingByPartner: {},
    viewingProfileAlias: null,
    modal: null, // { type: 'newPost' | 'settings' | 'report' | 'followers', ... }
    showPasswordInAuth: false,
    newPostCategory: 'stress',
    newPostContent: '',
    chatMessageInput: '',
    replyingToMsg: null,
    editingChatMsg: null,
    editPostCategory: 'stress',
    editPostContent: '',
    regAlias: '',
    regEmail: '',
    regPassword: '',
    regAvatar: '🕊️',
    loginAlias: '',
    loginEmail: '',
    loginPassword: '',
    newAliasInput: '',
    newPasswordInput: '',
    newEmailInput: '',
    ownerSection: 'all',
    lastChatRenderSignature: '',
    serverConnected: false,
    pushEnabled: false,
    onlineAliases: [],
    selectedMsgId: null,
    showCustomEmojiBar: false
  };

  let broadcastChannel = null;
  let wsSocket = null;
  let wsReconnectTimer = null;
  let lastTypingSentAt = 0;
  let lastTouchSentAt = 0;
  let serverAvailable = false;
  let cloudDbUrl = '';
  let cloudEventSource = null;
  let swRegistration = null;

  function t(key) {
    const dict = I18N[state.lang] || I18N.ar;
    return dict[key] !== undefined ? dict[key] : (I18N.ar[key] || key);
  }


  function normSearch(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .trim();
  }

  function canEditPost(post) {
    if (!post || !state.currentUser) return false;
    const isMe = post.authorId === state.currentUser.id || post.authorAlias === state.currentUser.alias;
    if (!isMe) return false;
    const ageMs = Date.now() - new Date(post.createdAt).getTime();
    return ageMs >= 0 && ageMs <= 24 * 60 * 60 * 1000;
  }

  function canDeleteMessage(msg) {
    if (!msg || !state.currentUser) return false;
    if (state.currentUser.isOwner) return true;
    if (msg.senderAlias !== state.currentUser.alias) return false;
    const ageMs = Date.now() - new Date(msg.createdAt).getTime();
    return ageMs >= 0 && ageMs <= 24 * 60 * 60 * 1000;
  }

  function canEditMessage(msg) {
    if (!msg || !state.currentUser) return false;
    if (msg.senderAlias !== state.currentUser.alias) return false;
    const ageMs = Date.now() - new Date(msg.createdAt).getTime();
    return ageMs >= 0 && ageMs <= 15 * 60 * 1000;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getCurrentYear() {
    return new Date().getFullYear();
  }

  function formatDateTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    return `${yyyy}/${mm}/${dd} ${hh}:${min}`;
  }

  function formatShortTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
  }

  function containsRuleViolation(text) {
    const clean = String(text || '');
    const hasPhone = /(?:(?:\+|00)\d{1,3}[\s-]?)?\d[\d\s-]{6,}\d/.test(clean);
    const hasForbiddenApp = /(whatsapp|واتس|واتساب|snapchat|سناب|instagram|انستا|telegram|تليجرام|رقم|رقمي|هاتفي)/i.test(clean);
    return hasPhone || hasForbiddenApp;
  }

  function showToast(type, text) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const item = document.createElement('div');
    item.className = `toast-item toast-${type || 'info'}`;
    item.textContent = text;
    root.appendChild(item);
    setTimeout(() => {
      item.remove();
    }, 3400);
  }


  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.lang && I18N[parsed.lang]) state.lang = parsed.lang;
        if (parsed.theme) state.theme = parsed.theme;
        if (parsed.chatTheme && CHAT_THEMES[parsed.chatTheme]) state.chatTheme = parsed.chatTheme;
      }
      const savedUrl = localStorage.getItem(CLOUD_URL_KEY);
      cloudDbUrl = (savedUrl || DEFAULT_CLOUD_DB_URL || '').trim().replace(/\/+$/, '');
    } catch (_) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        lang: state.lang,
        theme: state.theme,
        chatTheme: state.chatTheme
      }));
    } catch (_) {}
  }

  function loadDb() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          db = {
            users: Array.isArray(parsed.users) ? parsed.users : [],
            posts: Array.isArray(parsed.posts) ? parsed.posts : [],
            messages: Array.isArray(parsed.messages) ? parsed.messages : [],
            reports: Array.isArray(parsed.reports) ? parsed.reports : [],
            friendRequests: Array.isArray(parsed.friendRequests) ? parsed.friendRequests : [],
            follows: Array.isArray(parsed.follows) ? parsed.follows : [],
            blocks: Array.isArray(parsed.blocks) ? parsed.blocks : [],
            activityLogs: Array.isArray(parsed.activityLogs) ? parsed.activityLogs : [],
            bannedAliases: Array.isArray(parsed.bannedAliases) ? parsed.bannedAliases : [],
            bannedEmails: Array.isArray(parsed.bannedEmails) ? parsed.bannedEmails : []
          };
        }
      }
    } catch (_) {}
    const hadSeedUsers = db.users.some(u => String(u.id || '').startsWith('user-seed-'));
    const hadSeedPosts = db.posts.some(p => String(p.id || '').startsWith('post-seed-'));
    if (hadSeedUsers || hadSeedPosts) {
      db.users = db.users.filter(u => !String(u.id || '').startsWith('user-seed-'));
      db.posts = db.posts
        .filter(p => !String(p.id || '').startsWith('post-seed-'))
        .map(p => ({
          ...p,
          likedBy: Array.isArray(p.likedBy) ? p.likedBy.filter(id => !String(id).startsWith('user-seed-')) : [],
        }));
      db.posts.forEach(p => { p.likes = p.likedBy.length; });
      saveDb(false);
    }
  }

  let cloudPushTimer = null;
  function pushToCloudDb() {
    if (!cloudDbUrl || serverAvailable) return;
    if (cloudPushTimer) clearTimeout(cloudPushTimer);
    cloudPushTimer = setTimeout(async () => {
      try {
        await fetch(`${cloudDbUrl}/bodrum_db.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(db)
        });
      } catch (_) {}
    }, 120);
  }

  function saveDb(broadcast = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (_) {}
    if (broadcast) {
      if (broadcastChannel) {
        try {
          broadcastChannel.postMessage({ type: 'db_sync', ts: Date.now() });
        } catch (_) {}
      }
      pushToCloudDb();
    }
  }

  function saveSession(userObj) {
    try {
      if (userObj) localStorage.setItem(SESSION_KEY, JSON.stringify(userObj));
      else localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.alias) return;
      const fresh = db.users.find(u => u.id === parsed.id || u.alias === parsed.alias) || parsed;
      if (
        !fresh.isOwner &&
        (db.bannedAliases.includes(fresh.alias.toLowerCase()) ||
          db.bannedEmails.includes((fresh.email || '').toLowerCase()))
      ) {
        saveSession(null);
        return;
      }
      state.currentUser = { ...fresh, lastSeen: new Date().toISOString() };
      saveSession(state.currentUser);
    } catch (_) {}
  }

  function initBroadcastSync() {
    try {
      if (!('BroadcastChannel' in window)) return;
      broadcastChannel = new BroadcastChannel(SYNC_CHANNEL);
      broadcastChannel.onmessage = (ev) => {
        const msg = ev.data;
        if (!msg) return;
        if (msg.type === 'db_sync') {
          loadDb();
          syncCurrentUser();
          if (state.activeTab === 'chats' && state.activeChatPartner) {
            markConversationRead(state.activeChatPartner, false);
            updateChatThreadDomOnly();
          } else if (!isInputFocused()) {
            render();
          }
        } else if (msg.type === 'typing' && state.currentUser && msg.toAlias === state.currentUser.alias) {
          state.typingByPartner[msg.fromAlias] = Date.now();
          if (state.activeTab === 'chats' && state.activeChatPartner === msg.fromAlias) {
            updateChatThreadDomOnly();
          }
        }
      };
    } catch (_) {}
  }

  function applyServerDb(serverDb) {
    if (!serverDb || typeof serverDb !== 'object') return;
    const prevMsgIds = new Set(db.messages.map(m => m.id));
    db = {
      users: Array.isArray(serverDb.users) ? serverDb.users : [],
      posts: Array.isArray(serverDb.posts) ? serverDb.posts : [],
      messages: Array.isArray(serverDb.messages) ? serverDb.messages : [],
      reports: Array.isArray(serverDb.reports) ? serverDb.reports : [],
      friendRequests: Array.isArray(serverDb.friendRequests) ? serverDb.friendRequests : [],
      follows: Array.isArray(serverDb.follows) ? serverDb.follows : [],
      blocks: Array.isArray(serverDb.blocks) ? serverDb.blocks : [],
      activityLogs: Array.isArray(serverDb.activityLogs) ? serverDb.activityLogs : [],
      bannedAliases: Array.isArray(serverDb.bannedAliases) ? serverDb.bannedAliases : [],
      bannedEmails: Array.isArray(serverDb.bannedEmails) ? serverDb.bannedEmails : []
    };
    saveDb(false);
    syncCurrentUser();

    if (state.currentUser) {
      const newIncoming = db.messages.filter(
        m => !prevMsgIds.has(m.id) &&
             m.receiverAlias === state.currentUser.alias &&
             m.senderAlias !== state.currentUser.alias
      );
      if (newIncoming.length > 0) {
        const latest = newIncoming[newIncoming.length - 1];
        const inThisChat = state.activeTab === 'chats' && state.activeChatPartner === latest.senderAlias;
        if (!inThisChat) {
          showToast('info', `📩 ${latest.senderAlias}: ${String(latest.text || '').slice(0, 50)}`);
        }
      }
    }

    if (state.activeTab === 'chats' && state.activeChatPartner) {
      markConversationRead(state.activeChatPartner, true);
      updateChatThreadDomOnly();
    } else if (!isInputFocused()) {
      render();
    }
  }

  async function sendServerAction(action, payload) {
    if (!serverAvailable) return null;
    try {
      const res = await fetch('/api/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, payload })
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data.ok && data.db) {
        if (Array.isArray(data.onlineAliases)) state.onlineAliases = data.onlineAliases;
        applyServerDb(data.db);
      }
      return data;
    } catch (_) {
      return null;
    }
  }

  function connectWebSocket() {
    if (!serverAvailable || !('WebSocket' in window)) return;
    if (wsSocket && (wsSocket.readyState === WebSocket.OPEN || wsSocket.readyState === WebSocket.CONNECTING)) return;
    try {
      const wsProto = location.protocol === 'https:' ? 'wss:' : 'ws:';
      wsSocket = new WebSocket(`${wsProto}//${location.host}/api/ws`);
      wsSocket.onopen = () => {
        state.serverConnected = true;
        if (state.currentUser) {
          try { wsSocket.send(JSON.stringify({ type: 'presence', alias: state.currentUser.alias })); } catch (_) {}
        }
        if (!isInputFocused()) render();
      };
      wsSocket.onmessage = (ev) => {
        try {
          const pkt = JSON.parse(ev.data);
          if (pkt && pkt.type === 'full_state' && pkt.db) {
            if (Array.isArray(pkt.onlineAliases)) state.onlineAliases = pkt.onlineAliases;
            applyServerDb(pkt.db);
          } else if (pkt && pkt.type === 'presence_update' && Array.isArray(pkt.onlineAliases)) {
            state.onlineAliases = pkt.onlineAliases;
            if (!isInputFocused()) render();
          } else if (pkt && pkt.type === 'typing' && state.currentUser && pkt.toAlias === state.currentUser.alias) {
            state.typingByPartner[pkt.fromAlias] = Date.now();
            if (state.activeTab === 'chats' && state.activeChatPartner === pkt.fromAlias) {
              updateChatThreadDomOnly();
            }
          }
        } catch (_) {}
      };
      wsSocket.onclose = () => {
        state.serverConnected = false;
        if (wsReconnectTimer) clearTimeout(wsReconnectTimer);
        wsReconnectTimer = setTimeout(connectWebSocket, 2000);
      };
      wsSocket.onerror = () => {};
    } catch (_) {}
  }


  function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  async function syncPushSubscription(requestPrompt = false) {
    if (!serverAvailable || !('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      return false;
    }
    try {
      if (!swRegistration) {
        swRegistration = await navigator.serviceWorker.register('/sw.js');
      }
      await navigator.serviceWorker.ready;

      let perm = Notification.permission;
      if (perm === 'default' && requestPrompt) {
        perm = await Notification.requestPermission();
      }
      if (perm !== 'granted') {
        state.pushEnabled = false;
        return false;
      }

      let sub = await swRegistration.pushManager.getSubscription();
      if (!sub) {
        const keyRes = await fetch('/api/vapid-key', { cache: 'no-store' });
        if (!keyRes.ok) return false;
        const keyData = await keyRes.json();
        if (!keyData || !keyData.publicKey) return false;
        sub = await swRegistration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(keyData.publicKey)
        });
      }

      if (sub && state.currentUser) {
        await sendServerAction('savePushSub', {
          alias: state.currentUser.alias,
          subscription: sub.toJSON()
        });
        state.pushEnabled = true;
        return true;
      }
    } catch (_) {}
    return false;
  }

  async function initServerSync() {
    if (!location.protocol.startsWith('http')) return;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6000);
      const res = await fetch('/api/state', { cache: 'no-store', signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) return;
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) return;
      const data = await res.json();
      if (data && data.ok && data.db) {
        serverAvailable = true;
        state.serverConnected = true;
        if (Array.isArray(data.onlineAliases)) state.onlineAliases = data.onlineAliases;
        applyServerDb(data.db);
        if (state.currentUser && !db.users.some(u => u.id === state.currentUser.id || u.alias === state.currentUser.alias)) {
          const aLower = (state.currentUser.alias || '').toLowerCase();
          const eLower = (state.currentUser.email || '').toLowerCase();
          if (state.currentUser.isOwner || (!db.bannedAliases.includes(aLower) && !db.bannedEmails.includes(eLower))) {
            sendServerAction('upsertUser', { user: state.currentUser });
          }
        }
        connectWebSocket();
        syncPushSubscription(false).then(() => { if (!isInputFocused()) render(); });
      }
    } catch (_) {
      serverAvailable = false;
      state.serverConnected = false;
    }

    if (!serverAvailable && cloudDbUrl) {
      await connectFirebaseRtdb();
    }
  }

  async function connectFirebaseRtdb() {
    if (!cloudDbUrl) return;
    try {
      const res = await fetch(`${cloudDbUrl}/bodrum_db.json`, { cache: 'no-store' });
      if (res.ok) {
        const remoteDb = await res.json();
        state.serverConnected = true;
        if (remoteDb && typeof remoteDb === 'object') {
          applyServerDb(remoteDb);
        } else if (db.users.length > 0 || db.posts.length > 0) {
          pushToCloudDb();
        }
      }
      if ('EventSource' in window) {
        if (cloudEventSource) {
          try { cloudEventSource.close(); } catch (_) {}
        }
        cloudEventSource = new EventSource(`${cloudDbUrl}/bodrum_db.json`);
        cloudEventSource.addEventListener('put', (ev) => {
          try {
            const parsed = JSON.parse(ev.data);
            if (parsed && parsed.data && typeof parsed.data === 'object') {
              state.serverConnected = true;
              applyServerDb(parsed.data);
            }
          } catch (_) {}
        });
      }
    } catch (_) {
      state.serverConnected = false;
    }
  }

  function isInputFocused() {
    const el = document.activeElement;
    return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
  }

  function syncCurrentUser() {
    if (!state.currentUser) return;
    if (!state.currentUser.isOwner) {
      const aLower = state.currentUser.alias.toLowerCase();
      const eLower = (state.currentUser.email || '').toLowerCase();
      if (db.bannedAliases.includes(aLower) || db.bannedEmails.includes(eLower)) {
        state.currentUser = null;
        saveSession(null);
        state.activeChatPartner = null;
        state.modal = null;
        showToast('error', t('bannedAccountError'));
        render();
        return;
      }
    }
    const fresh = db.users.find(u => u.id === state.currentUser.id);
    if (fresh) {
      state.currentUser = fresh;
      saveSession(fresh);
    }
  }

  function logActivity(alias, action) {
    if (!alias || !action) return;
    db.activityLogs.unshift({
      id: 'act-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      alias,
      action,
      createdAt: new Date().toISOString()
    });
    if (db.activityLogs.length > 100) db.activityLogs.length = 100;
  }

  function touchOnlineStatus(forceServer = false) {
    if (!state.currentUser) return;
    const nowIso = new Date().toISOString();
    state.currentUser.lastSeen = nowIso;
    const idx = db.users.findIndex(u => u.id === state.currentUser.id);
    if (idx >= 0) {
      db.users[idx] = { ...db.users[idx], lastSeen: nowIso };
      saveDb(false);
    }
    const nowMs = Date.now();
    if (serverAvailable && (forceServer || nowMs - lastTouchSentAt > 25000)) {
      lastTouchSentAt = nowMs;
      sendServerAction('touchOnline', {
        userId: state.currentUser.id,
        alias: state.currentUser.alias,
        lastSeen: nowIso
      });
    }
  }

  function isUserOnline(userObj) {
    if (!userObj) return false;
    if (state.currentUser && state.currentUser.alias === userObj.alias) return true;
    if (Array.isArray(state.onlineAliases) && state.onlineAliases.includes(userObj.alias)) return true;
    if (!userObj.lastSeen) return false;
    const diff = Date.now() - new Date(userObj.lastSeen).getTime();
    return diff >= 0 && diff < 120000;
  }

  function getUserByAlias(alias) {
    if (!alias) return null;
    return db.users.find(u => u.alias === alias) || null;
  }

  function getFollowersOf(alias) {
    return db.follows.filter(f => f.following === alias).map(f => f.follower);
  }

  function getFollowingOf(alias) {
    return db.follows.filter(f => f.follower === alias).map(f => f.following);
  }

  function isFollowing(followerAlias, targetAlias) {
    return db.follows.some(f => f.follower === followerAlias && f.following === targetAlias);
  }

  function toggleFollow(targetAlias) {
    if (!state.currentUser || !targetAlias || targetAlias === state.currentUser.alias) return;
    const me = state.currentUser.alias;
    if (isFollowing(me, targetAlias)) {
      db.follows = db.follows.filter(f => !(f.follower === me && f.following === targetAlias));
    } else {
      db.follows.push({ follower: me, following: targetAlias, createdAt: new Date().toISOString() });
    }
    saveDb();
    sendServerAction('toggleFollow', { follower: me, following: targetAlias });
    render();
  }


  function hasBlocked(blockerAlias, targetAlias) {
    if (!blockerAlias || !targetAlias) return false;
    return (db.blocks || []).some(b => b.blockerAlias === blockerAlias && b.blockedAlias === targetAlias);
  }

  function isBlockedBy(viewerAlias, targetAlias) {
    if (!viewerAlias || !targetAlias) return false;
    return (db.blocks || []).some(b => b.blockerAlias === targetAlias && b.blockedAlias === viewerAlias);
  }

  function toggleBlockUser(targetAlias) {
    if (!state.currentUser || !targetAlias || targetAlias === state.currentUser.alias) return;
    const me = state.currentUser.alias;
    if (!Array.isArray(db.blocks)) db.blocks = [];
    const exists = hasBlocked(me, targetAlias);
    if (exists) {
      db.blocks = db.blocks.filter(b => !(b.blockerAlias === me && b.blockedAlias === targetAlias));
      showToast('success', t('unblockedUserMsg'));
    } else {
      db.blocks.push({ blockerAlias: me, blockedAlias: targetAlias, createdAt: new Date().toISOString() });
      showToast('success', t('blockedUserMsg'));
    }
    saveDb();
    sendServerAction('toggleBlock', { blockerAlias: me, blockedAlias: targetAlias });
    render();
  }

  function getFriendshipStatus(aliasA, aliasB) {
    if (!aliasA || !aliasB || aliasA === aliasB) return 'self';
    const rel = db.friendRequests.find(
      r => (r.fromAlias === aliasA && r.toAlias === aliasB) ||
           (r.fromAlias === aliasB && r.toAlias === aliasA)
    );
    if (!rel) return 'none';
    if (rel.status === 'accepted') return 'accepted';
    if (rel.status === 'pending') {
      return rel.fromAlias === aliasA ? 'outgoing_pending' : 'incoming_pending';
    }
    return 'none';
  }

  function getRemainingPreFriendMessages(myAlias, partnerAlias) {
    if (!state.currentUser) return 0;
    if (state.currentUser.isOwner) return 999;
    if (getFriendshipStatus(myAlias, partnerAlias) === 'accepted') return 999;
    const sent = db.messages.filter(m => m.senderAlias === myAlias && m.receiverAlias === partnerAlias).length;
    return Math.max(0, MAX_PRE_FRIEND_MESSAGES - sent);
  }

  function sendFriendRequest(targetAlias) {
    if (!state.currentUser || !targetAlias || targetAlias === state.currentUser.alias) return;
    const me = state.currentUser.alias;
    const existingIdx = db.friendRequests.findIndex(
      r => (r.fromAlias === me && r.toAlias === targetAlias) ||
           (r.fromAlias === targetAlias && r.toAlias === me)
    );

    if (existingIdx >= 0) {
      const existing = db.friendRequests[existingIdx];
      if (existing.status === 'accepted') {
        openChatWith(targetAlias);
        return;
      }
      if (existing.status === 'pending') {
        showToast('info', t('friendRequestSentMsg'));
        return;
      }
      // Re-open rejected request cleanly instead of duplicating
      db.friendRequests[existingIdx] = {
        ...existing,
        fromAlias: me,
        toAlias: targetAlias,
        status: 'pending',
        updatedAt: new Date().toISOString()
      };
    } else {
      db.friendRequests.push({
        id: 'fr-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        fromAlias: me,
        toAlias: targetAlias,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
    }

    logActivity(me, `أرسل طلب صداقة إلى ${targetAlias}`);
    saveDb();
    sendServerAction('friendRequest', { fromAlias: me, toAlias: targetAlias, status: 'pending' });
    showToast('success', t('friendRequestSentMsg'));
    render();
  }

  function respondToFriendRequest(partnerAlias, accept, targetOwnerAlias) {
    if (!state.currentUser || !partnerAlias) return;
    const actor = (state.currentUser.isOwner && targetOwnerAlias) ? targetOwnerAlias : state.currentUser.alias;
    const idx = db.friendRequests.findIndex(
      r => ((r.fromAlias === partnerAlias && r.toAlias === actor) ||
            (r.fromAlias === actor && r.toAlias === partnerAlias)) && r.status === 'pending'
    );
    if (idx < 0) return;

    db.friendRequests[idx] = {
      ...db.friendRequests[idx],
      status: accept ? 'accepted' : 'rejected',
      updatedAt: new Date().toISOString()
    };
    logActivity(state.currentUser.alias, `${accept ? 'قبل' : 'رفض'} طلب صداقة (${partnerAlias})`);
    saveDb();
    sendServerAction('friendRequest', { fromAlias: partnerAlias, toAlias: actor, status: accept ? 'accepted' : 'rejected' });
    showToast('success', accept ? t('friendRequestAcceptedMsg') : t('friendRequestRejectedMsg'));
    render();
  }

  function canViewUserContent(targetUser) {
    if (!targetUser) return true;
    if (!targetUser.isPrivate) return true;
    if (!state.currentUser) return false;
    if (state.currentUser.isOwner || state.currentUser.alias === targetUser.alias) return true;
    return getFriendshipStatus(state.currentUser.alias, targetUser.alias) === 'accepted';
  }

  function markConversationRead(partnerAlias, doSave = true) {
    if (!state.currentUser || !partnerAlias) return;
    const me = state.currentUser.alias;
    let changed = false;
    db.messages = db.messages.map(m => {
      if (m.senderAlias === partnerAlias && m.receiverAlias === me && !m.read) {
        changed = true;
        return { ...m, delivered: true, read: true };
      }
      return m;
    });
    if (changed && doSave) {
      saveDb();
      sendServerAction('markRead', { readerAlias: me, partnerAlias });
    }
  }

  function openChatWith(partnerAlias) {
    if (!partnerAlias) return;
    state.activeChatPartner = partnerAlias;
    state.ownerViewingPair = null;
    state.activeTab = 'chats';
    state.showChatThemeMenu = false;
    state.chatIsAtBottom = true;
    state.modal = null;
    state.lastChatRenderSignature = '';
    markConversationRead(partnerAlias);
    render();
  }

  function openUserProfile(alias) {
    if (!alias) return;
    state.viewingProfileAlias = alias;
    state.activeTab = 'user_profile';
    state.modal = null;
    render();
  }

  function getUnreadMessagesCount() {
    if (!state.currentUser) return 0;
    const me = state.currentUser.alias;
    return db.messages.filter(m => m.receiverAlias === me && !m.read).length;
  }

  function getPendingIncomingCount() {
    if (!state.currentUser) return 0;
    const me = state.currentUser.alias;
    return db.friendRequests.filter(r => r.toAlias === me && r.status === 'pending').length;
  }

  // Auth Actions
  async function handleRegister(e) {
    e.preventDefault();
    const alias = state.regAlias.trim();
    const email = state.regEmail.trim().toLowerCase();
    const password = state.regPassword;

    if (!alias || !email || !password) {
      showToast('error', t('fillAllFieldsError'));
      return;
    }
    if (!isValidEmail(email)) {
      showToast('error', t('invalidEmailError'));
      return;
    }
    if (password.length < 6) {
      showToast('error', t('shortPasswordError'));
      return;
    }
    if (db.bannedAliases.includes(alias.toLowerCase()) || db.bannedEmails.includes(email)) {
      showToast('error', t('bannedAccountError'));
      return;
    }
    if (db.users.some(u => u.alias.toLowerCase() === alias.toLowerCase())) {
      showToast('error', t('aliasTakenError'));
      return;
    }
    if (db.users.some(u => (u.email || '').toLowerCase() === email)) {
      showToast('error', t('emailTakenError'));
      return;
    }

    const isOwner =
      alias === OWNER_CONFIG.alias &&
      email === OWNER_CONFIG.email.toLowerCase() &&
      password === OWNER_CONFIG.password;

    const newUser = {
      id: isOwner ? 'owner-ghorab' : 'user-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      alias,
      email,
      password,
      avatar: isOwner ? OWNER_CONFIG.avatar : state.regAvatar,
      isOwner,
      isPrivate: false,
      createdAt: new Date().toISOString(),
      lastSeen: new Date().toISOString(),
      aliasChanges: { year: getCurrentYear(), count: 0 },
      passwordChanges: { year: getCurrentYear(), count: 0 }
    };

    db.users.push(newUser);
    logActivity(alias, 'إنشاء حساب جديد');
    saveDb();
    if (!serverAvailable) await initServerSync();
    sendServerAction('register', { user: newUser });

    state.currentUser = newUser;
    saveSession(newUser);
    state.activeTab = 'home';
    state.regAlias = '';
    state.regEmail = '';
    state.regPassword = '';
    if (wsSocket && wsSocket.readyState === WebSocket.OPEN) { try { wsSocket.send(JSON.stringify({ type: 'presence', alias: newUser.alias })); } catch (_) {} }
    syncPushSubscription(false);
    render();
  }

  async function handleLogin(e) {
    e.preventDefault();
    const alias = state.loginAlias.trim();
    const email = state.loginEmail.trim().toLowerCase();
    const password = state.loginPassword;

    if (!alias || !email || !password) {
      showToast('error', t('fillAllFieldsError'));
      return;
    }
    if (!isValidEmail(email)) {
      showToast('error', t('invalidEmailError'));
      return;
    }

    if (
      alias === OWNER_CONFIG.alias &&
      email === OWNER_CONFIG.email.toLowerCase() &&
      password === OWNER_CONFIG.password
    ) {
      let owner = db.users.find(u => u.alias === OWNER_CONFIG.alias);
      if (!owner) {
        owner = {
          id: 'owner-ghorab',
          alias: OWNER_CONFIG.alias,
          email: OWNER_CONFIG.email,
          password: OWNER_CONFIG.password,
          avatar: OWNER_CONFIG.avatar,
          isOwner: true,
          isPrivate: false,
          createdAt: new Date().toISOString(),
          lastSeen: new Date().toISOString(),
          aliasChanges: { year: getCurrentYear(), count: 0 },
          passwordChanges: { year: getCurrentYear(), count: 0 }
        };
        db.users.push(owner);
      } else {
        owner.lastSeen = new Date().toISOString();
      }
      logActivity(owner.alias, 'تسجيل دخول');
      saveDb();
      if (!serverAvailable) await initServerSync();
      sendServerAction('upsertUser', { user: owner });
      state.currentUser = owner;
      saveSession(owner);
      state.activeTab = 'home';
      state.loginAlias = '';
      state.loginEmail = '';
      state.loginPassword = '';
      render();
      return;
    }

    if (db.bannedAliases.includes(alias.toLowerCase()) || db.bannedEmails.includes(email)) {
      showToast('error', t('bannedAccountError'));
      return;
    }

    const found = db.users.find(
      u => u.alias.toLowerCase() === alias.toLowerCase() && (u.email || '').toLowerCase() === email
    );
    if (!found) {
      showToast('error', t('accountNotFoundError'));
      return;
    }
    if (found.password !== password) {
      showToast('error', t('wrongPasswordError'));
      return;
    }

    found.lastSeen = new Date().toISOString();
    logActivity(found.alias, 'تسجيل دخول');
    saveDb();
    if (!serverAvailable) await initServerSync();
    sendServerAction('upsertUser', { user: found });

    state.currentUser = found;
    saveSession(found);
    state.activeTab = 'home';
    state.loginAlias = '';
    state.loginEmail = '';
    state.loginPassword = '';
    if (wsSocket && wsSocket.readyState === WebSocket.OPEN) { try { wsSocket.send(JSON.stringify({ type: 'presence', alias: state.currentUser.alias })); } catch (_) {} }
    syncPushSubscription(false);
    render();
  }

  function handlePublishPost(e) {
    e.preventDefault();
    if (!state.currentUser) return;
    const content = state.newPostContent.trim();
    if (!content) return;
    if (containsRuleViolation(content)) {
      showToast('error', t('ruleViolationAlert'));
      return;
    }

    const post = {
      id: 'post-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      authorId: state.currentUser.id,
      authorAlias: state.currentUser.alias,
      authorAvatar: state.currentUser.avatar,
      category: state.newPostCategory,
      content,
      likes: 0,
      likedBy: [],
      createdAt: new Date().toISOString()
    };

    db.posts.unshift(post);
    logActivity(state.currentUser.alias, `نشر فضفضة (${post.category})`);
    saveDb();
    sendServerAction('createPost', { post });

    state.newPostContent = '';
    state.modal = null;
    render();
  }

  function handleToggleLike(postId) {
    if (!state.currentUser) return;
    const post = db.posts.find(p => p.id === postId);
    if (!post) return;
    const likedBy = post.likedBy || [];
    const exists = likedBy.includes(state.currentUser.id);
    post.likedBy = exists ? likedBy.filter(id => id !== state.currentUser.id) : [...likedBy, state.currentUser.id];
    post.likes = post.likedBy.length;
    saveDb();
    sendServerAction('toggleLike', { postId, userId: state.currentUser.id });
    render();
  }

  function handleDeletePost(postId) {
    if (!state.currentUser) return;
    const post = db.posts.find(p => p.id === postId);
    if (!post) return;
    const canDelete = post.authorId === state.currentUser.id || post.authorAlias === state.currentUser.alias || state.currentUser.isOwner;
    if (!canDelete) return;
    db.posts = db.posts.filter(p => p.id !== postId);
    saveDb();
    sendServerAction('deletePost', { postId });
    showToast('success', t('postDeletedMsg'));
    render();
  }

  function handleSendChat(e) {
    e.preventDefault();
    if (!state.currentUser || !state.activeChatPartner) return;
    const partner = state.activeChatPartner;
    const text = state.chatMessageInput.trim();
    if (!text) return;

    if (!state.currentUser.isOwner && containsRuleViolation(text)) {
      showToast('error', t('ruleViolationAlert'));
      return;
    }

    if (state.editingChatMsg) {
      const targetMsg = db.messages.find(m => m.id === state.editingChatMsg.id);
      if (targetMsg && canEditMessage(targetMsg)) {
        targetMsg.text = text;
        targetMsg.edited = true;
        targetMsg.editedAt = new Date().toISOString();
        saveDb();
        sendServerAction('editMessage', {
          msgId: targetMsg.id,
          text,
          senderAlias: state.currentUser.alias
        });
      }
      state.editingChatMsg = null;
      state.chatMessageInput = '';
      render();
      const inputEl = document.getElementById('chatInputField');
      if (inputEl) inputEl.focus();
      return;
    }

    const isAccepted = getFriendshipStatus(state.currentUser.alias, partner) === 'accepted' || state.currentUser.isOwner;
    if (!isAccepted && getRemainingPreFriendMessages(state.currentUser.alias, partner) <= 0) {
      showToast('error', t('preFriendLimitError'));
      return;
    }

    const partnerObj = getUserByAlias(partner);
    db.messages.forEach(m => {
      if (m.senderAlias === partner && m.receiverAlias === state.currentUser.alias && !m.read) {
        m.delivered = true;
        m.read = true;
      }
    });
    const msg = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      senderAlias: state.currentUser.alias,
      receiverAlias: partner,
      text,
      replyTo: state.replyingToMsg ? { ...state.replyingToMsg } : null,
      reactions: {},
      delivered: serverAvailable || isUserOnline(partnerObj),
      read: false,
      createdAt: new Date().toISOString()
    };

    db.messages.push(msg);
    logActivity(state.currentUser.alias, `أرسل رسالة إلى ${partner}`);
    saveDb();
    sendServerAction('sendMessage', { msg });

    const hadReply = !!state.replyingToMsg;
    state.replyingToMsg = null;
    state.chatMessageInput = '';
    state.chatIsAtBottom = true;
    if (hadReply) {
      render();
      const inputEl = document.getElementById('chatInputField');
      if (inputEl) inputEl.focus();
    } else {
      const inputEl = document.getElementById('chatInputField');
      if (inputEl) {
        inputEl.value = '';
        inputEl.style.height = 'auto';
        inputEl.focus();
      }
      updateChatThreadDomOnly();
    }
  }

  function handleSaveEditPost(e) {
    e.preventDefault();
    if (!state.currentUser || !state.modal || state.modal.type !== 'editPost') return;
    const post = db.posts.find(p => p.id === state.modal.postId);
    if (!post || !canEditPost(post)) {
      state.modal = null;
      render();
      return;
    }
    const content = state.editPostContent.trim();
    if (!content) return;
    if (containsRuleViolation(content)) {
      showToast('error', t('ruleViolationAlert'));
      return;
    }
    post.content = content;
    post.category = state.editPostCategory;
    post.editedAt = new Date().toISOString();
    saveDb();
    sendServerAction('editPost', {
      postId: post.id,
      content,
      category: post.category,
      authorAlias: state.currentUser.alias
    });
    state.modal = null;
    showToast('success', 'تم تعديل المنشور ✓');
    render();
  }

  function handleReactMessage(msgId, emoji) {
    if (!state.currentUser || !msgId || !emoji) return;
    const msg = db.messages.find(m => m.id === msgId);
    if (!msg || msg.deleted) return;
    if (!msg.reactions || typeof msg.reactions !== 'object') msg.reactions = {};
    const me = state.currentUser.alias;
    const list = Array.isArray(msg.reactions[emoji]) ? msg.reactions[emoji] : [];
    if (list.includes(me)) {
      const next = list.filter(a => a !== me);
      if (next.length > 0) msg.reactions[emoji] = next;
      else delete msg.reactions[emoji];
    } else {
      msg.reactions[emoji] = [...list, me];
    }
    state.selectedMsgId = null;
    state.showCustomEmojiBar = false;
    saveDb();
    sendServerAction('reactMessage', { msgId, emoji, alias: me });
    render();
  }

  function handleDeleteChatMsg(msgId) {
    if (!state.currentUser || !msgId) return;
    const msg = db.messages.find(m => m.id === msgId);
    if (!msg || msg.deleted || !canDeleteMessage(msg)) return;
    msg.deleted = true;
    msg.deletedByOwner = !!(state.currentUser.isOwner && msg.senderAlias !== state.currentUser.alias);
    msg.text = '';
    msg.reactions = {};
    msg.replyTo = null;
    state.selectedMsgId = null;
    state.showCustomEmojiBar = false;
    saveDb();
    sendServerAction('deleteMessage', {
      msgId,
      requesterAlias: state.currentUser.alias,
      isOwner: !!state.currentUser.isOwner
    });
    render();
  }

  function startReplyToMsg(msgId) {
    const msg = db.messages.find(m => m.id === msgId);
    if (!msg) return;
    state.editingChatMsg = null;
    state.replyingToMsg = {
      id: msg.id,
      senderAlias: msg.senderAlias,
      text: String(msg.text || '').slice(0, 120)
    };
    state.selectedMsgId = null;
    state.showCustomEmojiBar = false;
    state.modal = null;
    render();
    const inputEl = document.getElementById('chatInputField');
    if (inputEl) inputEl.focus();
  }

  function startEditChatMsg(msgId) {
    const msg = db.messages.find(m => m.id === msgId);
    if (!msg || !canEditMessage(msg)) return;
    state.replyingToMsg = null;
    state.editingChatMsg = { id: msg.id, text: msg.text };
    state.chatMessageInput = msg.text;
    state.selectedMsgId = null;
    state.showCustomEmojiBar = false;
    state.modal = null;
    render();
    const inputEl = document.getElementById('chatInputField');
    if (inputEl) {
      inputEl.focus();
      inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length);
    }
  }

  function getYearlyCount(record) {
    if (!record || record.year !== getCurrentYear()) return 0;
    return record.count || 0;
  }

  function handleChangeAlias() {
    if (!state.currentUser) return;
    const newAlias = state.newAliasInput.trim();
    if (!newAlias) {
      showToast('error', t('fillAllFieldsError'));
      return;
    }
    const oldAlias = state.currentUser.alias;
    if (newAlias.toLowerCase() === oldAlias.toLowerCase()) return;
    if (db.bannedAliases.includes(newAlias.toLowerCase())) {
      showToast('error', t('bannedAccountError'));
      return;
    }
    if (db.users.some(u => u.id !== state.currentUser.id && u.alias.toLowerCase() === newAlias.toLowerCase())) {
      showToast('error', t('aliasTakenError'));
      return;
    }
    const used = getYearlyCount(state.currentUser.aliasChanges);
    if (!state.currentUser.isOwner && used >= 3) {
      showToast('error', t('yearlyLimitReached'));
      return;
    }

    state.currentUser.alias = newAlias;
    state.currentUser.aliasChanges = { year: getCurrentYear(), count: used + 1 };

    const uIdx = db.users.findIndex(u => u.id === state.currentUser.id);
    if (uIdx >= 0) db.users[uIdx] = { ...state.currentUser };

    // Cascade alias update across all entities so nothing breaks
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
    (db.blocks || []).forEach(b => {
      if (b.blockerAlias === oldAlias) b.blockerAlias = newAlias;
      if (b.blockedAlias === oldAlias) b.blockedAlias = newAlias;
    });
    db.reports.forEach(rep => {
      if (rep.reporterAlias === oldAlias) rep.reporterAlias = newAlias;
      if (rep.reportedAlias === oldAlias) rep.reportedAlias = newAlias;
    });
    db.activityLogs.forEach(act => {
      if (act.alias === oldAlias) act.alias = newAlias;
    });

    if (state.activeChatPartner === oldAlias) state.activeChatPartner = newAlias;
    if (state.viewingProfileAlias === oldAlias) state.viewingProfileAlias = newAlias;

    state.newAliasInput = '';
    saveSession(state.currentUser);
    saveDb();
    sendServerAction('changeAlias', { userId: state.currentUser.id, oldAlias, newAlias, aliasChanges: state.currentUser.aliasChanges });
    showToast('success', t('reloadedSuccessMsg'));
    render();
  }

  function handleChangePassword() {
    if (!state.currentUser) return;
    const newPass = state.newPasswordInput;
    if (!newPass || newPass.length < 6) {
      showToast('error', t('shortPasswordError'));
      return;
    }
    const used = getYearlyCount(state.currentUser.passwordChanges);
    if (!state.currentUser.isOwner && used >= 3) {
      showToast('error', t('yearlyLimitReached'));
      return;
    }
    state.currentUser.password = newPass;
    state.currentUser.passwordChanges = { year: getCurrentYear(), count: used + 1 };
    const uIdx = db.users.findIndex(u => u.id === state.currentUser.id);
    if (uIdx >= 0) db.users[uIdx] = { ...state.currentUser };
    state.newPasswordInput = '';
    saveSession(state.currentUser);
    saveDb();
    sendServerAction('upsertUser', { user: state.currentUser });
    showToast('success', t('reloadedSuccessMsg'));
    render();
  }

  function handleChangeEmail() {
    if (!state.currentUser) return;
    const newEmail = state.newEmailInput.trim().toLowerCase();
    if (!isValidEmail(newEmail)) {
      showToast('error', t('invalidEmailError'));
      return;
    }
    if (db.bannedEmails.includes(newEmail)) {
      showToast('error', t('bannedAccountError'));
      return;
    }
    if (db.users.some(u => u.id !== state.currentUser.id && (u.email || '').toLowerCase() === newEmail)) {
      showToast('error', t('emailTakenError'));
      return;
    }
    state.currentUser.email = newEmail;
    const uIdx = db.users.findIndex(u => u.id === state.currentUser.id);
    if (uIdx >= 0) db.users[uIdx] = { ...state.currentUser };
    state.newEmailInput = '';
    saveSession(state.currentUser);
    saveDb();
    sendServerAction('upsertUser', { user: state.currentUser });
    showToast('success', t('reloadedSuccessMsg'));
    render();
  }

  function handleSubmitReport() {
    if (!state.currentUser || !state.modal || state.modal.type !== 'report') return;
    const reason = (state.modal.reason || '').trim() || 'مخالفة قواعد المدونة';
    const reportObj = {
      id: 'rep-' + Date.now(),
      reporterAlias: state.currentUser.alias,
      reportedAlias: state.modal.targetAlias,
      reason,
      createdAt: new Date().toISOString()
    };
    db.reports.unshift(reportObj);
    saveDb();
    sendServerAction('submitReport', { report: reportObj });
    state.modal = null;
    showToast('success', t('reportSentSilent'));
    render();
  }

  function ownerBanUser(userId) {
    if (!state.currentUser || !state.currentUser.isOwner) return;
    const target = db.users.find(u => u.id === userId);
    if (!target || target.isOwner) return;
    const aLower = target.alias.toLowerCase();
    const eLower = (target.email || '').toLowerCase();
    if (!db.bannedAliases.includes(aLower)) db.bannedAliases.push(aLower);
    if (eLower && !db.bannedEmails.includes(eLower)) db.bannedEmails.push(eLower);

    db.users = db.users.filter(u => u.id !== userId);
    db.posts = db.posts.filter(p => p.authorId !== userId && p.authorAlias !== target.alias);
    logActivity(state.currentUser.alias, `حظر حساب ${target.alias}`);
    saveDb();
    sendServerAction('banUser', { userId });
    showToast('success', t('accountDeletedMsg'));
    render();
  }

  function ownerUnban(aliasLower) {
    if (!state.currentUser || !state.currentUser.isOwner) return;
    db.bannedAliases = db.bannedAliases.filter(a => a !== aliasLower);
    saveDb();
    sendServerAction('unbanUser', { aliasLower });
    showToast('success', t('accountRestoredMsg'));
    render();
  }

  // Rendering helpers
  function renderReloadBtn(isChatHeader = false) {
    return `
      <button type="button" data-action="reload" class="${isChatHeader ? 'chat-header-btn' : 'icon-btn'}" title="${t('reloadAppTitle')}" aria-label="${t('reloadAppTitle')}">
        <svg width="16" height="16" class="${state.isReloading ? 'spin' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/>
          <path d="M21 3v5h-5"/>
        </svg>
      </button>
    `;
  }

  function renderAuthScreen() {
    const isReg = state.authMode === 'register';
    return `
      <div class="scroll-area">
        <div class="auth-wrap">
          <div>
            <div style="display:flex;justify-content:flex-end;margin-bottom:4px;">
              ${renderReloadBtn()}
            </div>
            <div class="auth-hero">
              <div class="auth-logo">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 8c2.5-2 5.5-2 8 0s5.5 2 8 0 4-1 4-1" />
                  <path d="M2 14c2.5-2 5.5-2 8 0s5.5 2 8 0 4-1 4-1" />
                  <path d="M2 20c2.5-2 5.5-2 8 0s5.5 2 8 0 4-1 4-1" />
                </svg>
              </div>
              <h1 class="auth-title">${t('appName')}</h1>
              <p class="auth-subtitle">${t('appSubtitle')}</p>
            </div>

            ${isReg ? `
              <form id="registerForm" class="form-stack">
                <div>
                  <span class="field-label">${t('chooseAvatar')}</span>
                  <div class="avatar-grid">
                    ${AVATARS.map(av => `
                      <button type="button" data-action="pick-reg-avatar" data-avatar="${av}" class="avatar-option ${state.regAvatar === av ? 'selected' : ''}">${av}</button>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <label class="field-label" for="regAliasInput">${t('aliasLabel')}</label>
                  <div class="input-row">
                    <button type="button" data-action="random-alias" class="icon-btn" style="border-radius:14px;width:44px;height:44px;" title="Random">🎲</button>
                    <input id="regAliasInput" class="input-box" type="text" value="${escapeHtml(state.regAlias)}" placeholder="${t('aliasLabel')}" />
                  </div>
                  <p class="field-hint">${t('aliasHint')}</p>
                </div>
                <div>
                  <label class="field-label" for="regEmailInput">${t('emailLabel')}</label>
                  <input id="regEmailInput" class="input-box" type="email" dir="ltr" value="${escapeHtml(state.regEmail)}" placeholder="${t('emailPlaceholder')}" />
                  <p class="field-hint">${t('emailHint')}</p>
                </div>
                <div>
                  <label class="field-label" for="regPasswordInput">${t('passwordLabel')}</label>
                  <div class="password-wrap">
                    <input id="regPasswordInput" class="input-box" type="${state.showPasswordInAuth ? 'text' : 'password'}" value="${escapeHtml(state.regPassword)}" placeholder="${t('passwordPlaceholder')}" />
                    <button type="button" data-action="toggle-pass" class="pass-eye-btn" aria-label="Toggle password">${state.showPasswordInAuth ? '🙈' : '👁️'}</button>
                  </div>
                </div>
                <button type="submit" class="btn btn-primary">${t('createAccountBtn')}</button>
              </form>
            ` : `
              <form id="loginForm" class="form-stack">
                <div class="card" style="background:var(--bg-muted);">
                  <div style="font-size:15px;font-weight:800;margin-bottom:4px;">${t('loginTitle')}</div>
                  <div class="muted-text">${t('loginSubtitle')}</div>
                </div>
                <div>
                  <label class="field-label" for="loginAliasInput">${t('aliasLabel')}</label>
                  <input id="loginAliasInput" class="input-box" type="text" value="${escapeHtml(state.loginAlias)}" placeholder="${t('aliasLabel')}" />
                </div>
                <div>
                  <label class="field-label" for="loginEmailInput">${t('emailLabel')}</label>
                  <input id="loginEmailInput" class="input-box" type="email" dir="ltr" value="${escapeHtml(state.loginEmail)}" placeholder="${t('emailPlaceholder')}" />
                </div>
                <div>
                  <label class="field-label" for="loginPasswordInput">${t('passwordLabel')}</label>
                  <div class="password-wrap">
                    <input id="loginPasswordInput" class="input-box" type="${state.showPasswordInAuth ? 'text' : 'password'}" value="${escapeHtml(state.loginPassword)}" placeholder="${t('passwordPlaceholder')}" />
                    <button type="button" data-action="toggle-pass" class="pass-eye-btn" aria-label="Toggle password">${state.showPasswordInAuth ? '🙈' : '👁️'}</button>
                  </div>
                </div>
                <button type="submit" class="btn btn-primary">${t('loginBtn')}</button>
              </form>
            `}
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;text-align:center;">
            <button type="button" data-action="switch-auth" class="btn btn-outline">
              ${isReg ? t('haveAccountLink') : t('noAccountLink')}
            </button>
            <div style="display:flex;justify-content:center;gap:12px;font-size:12px;font-weight:700;">
              <button type="button" data-action="set-lang" data-lang="ar" style="${state.lang === 'ar' ? 'color:var(--brand-600);text-decoration:underline;' : ''}">العربية</button>
              <span>•</span>
              <button type="button" data-action="set-lang" data-lang="en" style="${state.lang === 'en' ? 'color:var(--brand-600);text-decoration:underline;' : ''}">English</button>
              <span>•</span>
              <button type="button" data-action="set-lang" data-lang="tr" style="${state.lang === 'tr' ? 'color:var(--brand-600);text-decoration:underline;' : ''}">Türkçe</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderHeader() {
    const u = state.currentUser;
    return `
      <header class="app-header">
        <button type="button" data-action="open-profile" data-alias="${escapeHtml(u.alias)}" class="header-user" style="text-align:start;">
          <div class="avatar-badge">${escapeHtml(u.avatar)}</div>
          <div class="header-meta">
            <span class="header-alias">${escapeHtml(u.alias)}</span>
          </div>
        </button>
        <div class="icon-actions">
          ${renderReloadBtn()}
          <button type="button" data-action="quick-theme" class="icon-btn" title="${t('themeLabel')}">${state.theme === 'dark' ? '☀️' : '🌤️'}</button>
          <button type="button" data-action="open-settings" class="icon-btn" title="${t('settingsTitle')}">⚙️</button>
        </div>
      </header>
    `;
  }

  function renderPostCard(post) {
    const u = state.currentUser;
    const isMe = post.authorId === u.id || post.authorAlias === u.alias;
    const liked = (post.likedBy || []).includes(u.id);
    const cat = CATEGORIES.find(c => c.id === post.category) || CATEGORIES[1];
    const catLabel = cat[state.lang] || cat.ar;
    const authorUser = getUserByAlias(post.authorAlias);
    const friendStatus = !isMe ? getFriendshipStatus(u.alias, post.authorAlias) : 'self';
    const canDelete = isMe || u.isOwner;

    return `
      <article class="card post-card animate-fade">
        <div class="post-head">
          <button type="button" data-action="open-profile" data-alias="${escapeHtml(post.authorAlias)}" class="post-author-btn">
            <div class="post-avatar">${escapeHtml(authorUser?.avatar || post.authorAvatar || '🕊️')}</div>
            <div>
              <span class="post-author-name">${escapeHtml(post.authorAlias)}</span>
              <span class="post-date" dir="ltr">${escapeHtml(formatDateTime(post.createdAt))}</span>
            </div>
          </button>
          <span class="cat-pill">${cat.icon} ${escapeHtml(catLabel)}</span>
        </div>

        <p class="post-body">${escapeHtml(post.content)}</p>

        <div class="post-footer">
          <div class="post-actions-group">
            <button type="button" data-action="toggle-like" data-post-id="${post.id}" class="btn btn-sm ${liked ? 'btn-primary' : 'btn-soft'}" style="${liked ? 'width:auto;height:auto;' : ''}">
              ${liked ? '💙' : '🤍'} ${t('feelWithYou')} (${post.likes || 0})
            </button>
            ${!isMe ? `
              <button type="button" data-action="open-chat" data-alias="${escapeHtml(post.authorAlias)}" class="btn btn-sm btn-soft">💬 ${t('privateChatBtn')}</button>
              ${friendStatus === 'none' ? `<button type="button" data-action="send-friend" data-alias="${escapeHtml(post.authorAlias)}" class="btn btn-sm btn-outline" style="width:auto;padding:5px 10px;">➕ ${t('friendRequestBtn')}</button>` : ''}
              ${friendStatus === 'outgoing_pending' ? `<span class="btn btn-sm btn-warn-soft">⏳ ${t('friendRequestPending')}</span>` : ''}
              ${friendStatus === 'incoming_pending' ? `<button type="button" data-action="accept-friend" data-alias="${escapeHtml(post.authorAlias)}" class="btn btn-sm btn-success">✓ ${t('friendRequestIncoming')}</button>` : ''}
            ` : ''}
          </div>
          <div class="post-actions-group">
            ${!isMe ? `<button type="button" data-action="open-report" data-alias="${escapeHtml(post.authorAlias)}" class="btn btn-sm btn-warn-soft">🚩 ${t('reportBtn')}</button>` : ''}
            ${canEditPost(post) ? `<button type="button" data-action="open-edit-post" data-post-id="${post.id}" class="btn btn-sm btn-soft">✏️ تعديل</button>` : ''}
            ${canDelete ? `<button type="button" data-action="delete-post" data-post-id="${post.id}" class="btn btn-sm btn-danger-soft">🗑️ ${t('deletePostBtn')}</button>` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function buildSearchAndFeedHtml() {
    const q = normSearch(state.searchQuery);
    const knownUsersMap = new Map();
    db.users.forEach(u => {
      if (u && u.alias && !db.bannedAliases.includes(u.alias.toLowerCase())) {
        knownUsersMap.set(u.alias, u);
      }
    });
    db.posts.forEach(p => {
      if (p && p.authorAlias && !knownUsersMap.has(p.authorAlias) && !db.bannedAliases.includes(p.authorAlias.toLowerCase())) {
        knownUsersMap.set(p.authorAlias, { alias: p.authorAlias, avatar: p.authorAvatar || '🕊️' });
      }
    });
    const matchingUsers = q
      ? Array.from(knownUsersMap.values()).filter(u => normSearch(u.alias).includes(q))
      : [];

    const visiblePosts = db.posts.filter(p => {
      const catMatch = state.selectedCategory === 'all' || p.category === state.selectedCategory;
      if (!catMatch) return false;
      if (!state.currentUser.isOwner && isBlockedBy(state.currentUser.alias, p.authorAlias)) return false;
      const authorObj = getUserByAlias(p.authorAlias);
      if (!canViewUserContent(authorObj)) return false;
      if (!q) return true;
      return normSearch(p.authorAlias).includes(q) || normSearch(p.content).includes(q);
    });

    return `
      ${q ? `
        <div class="card" style="display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:12px;font-weight:800;color:var(--brand-600);">
            ${state.lang === 'ar' ? `الحسابات المطابقة (${matchingUsers.length})` : `Matching Accounts (${matchingUsers.length})`}
          </div>
          ${matchingUsers.length > 0 ? matchingUsers.map(usr => `
            <button type="button" data-action="open-profile" data-alias="${escapeHtml(usr.alias)}" class="btn" style="justify-content:space-between;padding:8px 12px;background:var(--bg-muted);border:1px solid var(--border-subtle);width:100%;">
              <span style="display:flex;align-items:center;gap:8px;font-size:13px;">
                <span>${escapeHtml(usr.avatar || '🕊️')}</span>
                <span>${escapeHtml(usr.alias)}</span>
              </span>
              <span class="btn btn-sm btn-soft">${t('navProfile')}</span>
            </button>
          `).join('') : `<div class="muted-text">${t('noOtherUsers')}</div>`}
        </div>
      ` : ''}

      <div class="chips-row">
        ${CATEGORIES.map(cat => `
          <button type="button" data-action="filter-cat" data-cat="${cat.id}" class="chip ${state.selectedCategory === cat.id ? 'active' : ''}">
            ${cat.icon} ${escapeHtml(cat[state.lang] || cat.ar)}
          </button>
        `).join('')}
      </div>

      ${visiblePosts.length > 0 ? visiblePosts.map(renderPostCard).join('') : `
        <div class="card empty-box">
          <div style="font-size:32px;margin-bottom:6px;">🌊</div>
          <div class="muted-text">${t('noPostsYet')}</div>
        </div>
      `}
    `;
  }

  function renderHomeTab() {
    return `
      <div class="page-pad">
        <div class="search-wrap">
          <span class="search-icon">🔎</span>
          <input id="accountSearchInput" class="input-box" type="text" autocomplete="off" value="${escapeHtml(state.searchQuery)}" placeholder="${t('searchPlaceholder')}" />
          ${state.searchQuery ? `<button type="button" data-action="clear-search" class="search-clear" aria-label="Clear">✕</button>` : ''}
        </div>
        <div id="searchResultsContainer" style="display:flex;flex-direction:column;gap:12px;">
          ${buildSearchAndFeedHtml()}
        </div>
      </div>
    `;
  }

  function renderSpacesTab() {
    return `
      <div class="page-pad">
        <div class="page-title-row">
          <h2 class="page-title">${t('spacesTitle')}</h2>
          ${renderReloadBtn()}
        </div>
        ${CATEGORIES.filter(c => c.id !== 'all').map(cat => {
          const count = db.posts.filter(p => p.category === cat.id && (state.currentUser.isOwner || !isBlockedBy(state.currentUser.alias, p.authorAlias)) && canViewUserContent(getUserByAlias(p.authorAlias))).length;
          return `
            <button type="button" data-action="open-space" data-cat="${cat.id}" class="card" style="display:flex;align-items:center;justify-content:space-between;width:100%;text-align:start;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div class="post-avatar" style="width:46px;height:46px;border-radius:14px;font-size:22px;">${cat.icon}</div>
                <div>
                  <div style="font-size:14px;font-weight:800;">${escapeHtml(cat[state.lang] || cat.ar)}</div>
                  <div class="muted-text">${count} ${t('postsCountLabel')}</div>
                </div>
              </div>
              <span style="font-size:18px;font-weight:800;color:var(--brand-500);">${state.lang === 'ar' ? '←' : '→'}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function buildChatBubblesHtml(me, partnerAlias, isInspection = false) {
    const thread = db.messages.filter(
      m => (m.senderAlias === me && m.receiverAlias === partnerAlias) ||
           (m.senderAlias === partnerAlias && m.receiverAlias === me)
    );
    const isTyping = !isInspection && (Date.now() - (state.typingByPartner[partnerAlias] || 0)) < 3200;

    if (thread.length === 0 && !isTyping) {
      return `<div class="empty-box" style="color:var(--chat-meta);font-size:12px;font-weight:700;">${t('chatPlaceholder')}</div>`;
    }

    const html = thread.map(m => {
      const mine = m.senderAlias === me;
      const isSelected = state.selectedMsgId === m.id;
      let ticks = '';
      if (mine && !m.deleted) {
        if (m.read) ticks = `<span class="tick-read" title="Read">✓✓</span>`;
        else if (m.delivered) ticks = `<span>✓✓</span>`;
        else ticks = `<span>✓</span>`;
      }
      const senderTag = isInspection ? `<div style="font-size:10.5px;font-weight:800;color:var(--brand-400);margin-bottom:2px;">${escapeHtml(m.senderAlias)}</div>` : '';
      if (m.deleted) {
        const delText = m.deletedByOwner ? '🚫 لقد تم حذف هذه الرسالة بواسطة المالك' : '🚫 تم حذف هذه الرسالة';
        return `<div class="msg-row ${mine ? 'mine' : 'other'}"><div class="msg-bubble-wrap"><div class="msg-bubble">${senderTag}<div class="msg-deleted">${delText}</div><div class="msg-meta" dir="ltr"><span>${formatShortTime(m.createdAt)}</span></div></div></div></div>`;
      }
      const replyHtml = m.replyTo
        ? `<div class="msg-reply-quote"><div class="msg-reply-author">${escapeHtml(m.replyTo.senderAlias)}</div><div class="msg-reply-text">${escapeHtml(m.replyTo.text)}</div></div>`
        : '';
      const reactionsObj = (m.reactions && typeof m.reactions === 'object') ? m.reactions : {};
      const reactionEntries = Object.entries(reactionsObj).filter(([, list]) => Array.isArray(list) && list.length > 0);
      const reactionsHtml = reactionEntries.length > 0
        ? `<div class="msg-reactions-row">${reactionEntries.map(([em, list]) => `<button type="button" data-action="react-msg" data-msg-id="${m.id}" data-emoji="${escapeHtml(em)}" class="msg-reaction-pill ${list.includes(state.currentUser.alias) ? 'active' : ''}"><span>${escapeHtml(em)}</span>${list.length > 1 ? `<span>${list.length}</span>` : ''}</button>`).join('')}</div>`
        : '';
      return `<div class="msg-row ${mine ? 'mine' : 'other'} ${isSelected ? 'selected' : ''}" data-msg-id="${m.id}"><div class="msg-bubble-wrap"><div class="msg-bubble">${senderTag}${replyHtml}<div class="msg-text">${escapeHtml(m.text)}</div><div class="msg-meta" dir="ltr">${m.edited ? `<span style="opacity:0.75;font-size:9.5px;">(تم التعديل)</span>` : ''}<span>${formatShortTime(m.createdAt)}</span>${ticks}</div></div>${reactionsHtml}</div></div>`;
    }).join('');

    const typingHtml = isTyping
      ? `<div class="msg-row other"><div class="msg-bubble" style="display:flex;gap:4px;align-items:center;padding:10px 12px;"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div></div>`
      : '';

    return html + typingHtml;
  }

  function renderChatsTab() {
    const me = state.currentUser.alias;
    const isOwner = !!state.currentUser.isOwner;

    if (isOwner && state.ownerViewingPair) {
      const { userA, userB } = state.ownerViewingPair;
      const cTheme = CHAT_THEMES[state.chatTheme] || CHAT_THEMES.dark;
      const selMsg = state.selectedMsgId ? db.messages.find(m => m.id === state.selectedMsgId && !m.deleted) : null;
      return `
        <div class="chat-screen ${cTheme.cls}">
          ${selMsg ? `
            <div class="chat-header">
              <div style="display:flex;align-items:center;gap:10px;">
                <button type="button" data-action="deselect-msg" class="chat-header-btn">✕</button>
                <span style="font-size:14px;font-weight:800;">1</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <button type="button" data-action="copy-msg" data-msg-id="${selMsg.id}" class="chat-header-btn" title="نسخ">📋</button>
                <button type="button" data-action="delete-msg" data-msg-id="${selMsg.id}" class="chat-header-btn" title="حذف">🗑️</button>
              </div>
            </div>
          ` : `
            <div class="chat-header">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <button type="button" data-action="close-chat" class="chat-header-btn">${state.lang === 'ar' ? '→' : '←'}</button>
                <div style="min-width:0;">
                  <div style="font-size:13.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(userA)} ↔ ${escapeHtml(userB)}</div>
                  <div style="font-size:10.5px;opacity:0.85;">👑 معاينة الإدارة</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                ${renderReloadBtn(true)}
              </div>
            </div>
          `}
          <div id="chatMessagesContainer" class="chat-messages">
            ${buildChatBubblesHtml(userA, userB, true)}
          </div>
        </div>
      `;
    }

    if (state.activeChatPartner) {
      const partner = state.activeChatPartner;
      const partnerObj = getUserByAlias(partner);
      const friendStatus = getFriendshipStatus(me, partner);
      const isFriend = friendStatus === 'accepted' || isOwner;
      const remaining = getRemainingPreFriendMessages(me, partner);
      const cTheme = CHAT_THEMES[state.chatTheme] || CHAT_THEMES.dark;
      const online = isUserOnline(partnerObj);

      const selMsg = state.selectedMsgId ? db.messages.find(m => m.id === state.selectedMsgId && !m.deleted) : null;
      const quickEmojis = ['👍', '❤️', '😂', '😮', '😢', '🙏'];
      return `
        <div class="chat-screen ${cTheme.cls}">
          ${selMsg ? `
            <div class="chat-header">
              <div style="display:flex;align-items:center;gap:10px;">
                <button type="button" data-action="deselect-msg" class="chat-header-btn">✕</button>
                <span style="font-size:14px;font-weight:800;">1</span>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button type="button" data-action="reply-msg" data-msg-id="${selMsg.id}" class="chat-header-btn" title="رد">↩️</button>
                <button type="button" data-action="copy-msg" data-msg-id="${selMsg.id}" class="chat-header-btn" title="نسخ">📋</button>
                ${canEditMessage(selMsg) ? `<button type="button" data-action="edit-msg" data-msg-id="${selMsg.id}" class="chat-header-btn" title="تعديل">✏️</button>` : ''}
                ${canDeleteMessage(selMsg) ? `<button type="button" data-action="delete-msg" data-msg-id="${selMsg.id}" class="chat-header-btn" title="حذف">🗑️</button>` : ''}
              </div>
            </div>
            <div class="wa-emoji-overlay">
              <div class="wa-emoji-pill">
                <button type="button" data-action="toggle-custom-emoji" class="wa-plus-btn">+</button>
                ${quickEmojis.map(em => `<button type="button" data-action="react-msg" data-msg-id="${selMsg.id}" data-emoji="${em}" class="emoji-react-btn">${em}</button>`).join('')}
              </div>
              ${state.showCustomEmojiBar ? `
                <div class="wa-custom-emoji-box">
                  <input id="customEmojiInput" class="input-box" type="text" placeholder="اكتب أي إيموجي..." style="height:34px;width:155px;font-size:13px;background:#2a3942;color:#fff;border:none;" />
                  <button type="button" data-action="send-custom-emoji" data-msg-id="${selMsg.id}" class="btn btn-sm btn-primary" style="width:auto;height:34px;padding:0 12px;">إرسال</button>
                </div>
              ` : ''}
            </div>
          ` : `
            <div class="chat-header">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <button type="button" data-action="close-chat" class="chat-header-btn">${state.lang === 'ar' ? '→' : '←'}</button>
                <button type="button" data-action="open-profile" data-alias="${escapeHtml(partner)}" style="display:flex;align-items:center;gap:8px;min-width:0;text-align:start;">
                  <div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.16);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">
                    ${escapeHtml(partnerObj?.avatar || '🕊️')}
                  </div>
                  <div style="min-width:0;">
                    <div style="font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(partner)}</div>
                    <div style="font-size:10.5px;opacity:0.85;">${online ? t('onlineStatus') : t('offlineStatus')}</div>
                  </div>
                </button>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                ${!isFriend && friendStatus === 'none' ? `<button type="button" data-action="send-friend" data-alias="${escapeHtml(partner)}" class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#fff;">➕ ${t('friendRequestBtn')}</button>` : ''}
                <button type="button" data-action="toggle-chat-themes" class="chat-header-btn" title="${t('chatThemeLabel')}">🎨</button>
                ${renderReloadBtn(true)}
                <button type="button" data-action="open-report" data-alias="${escapeHtml(partner)}" class="chat-header-btn" title="${t('reportBtn')}">🚩</button>
              </div>
            </div>
          `}

          ${state.showChatThemeMenu ? `
            <div style="padding:8px 12px;background:rgba(15,23,42,0.94);color:#fff;display:flex;align-items:center;gap:6px;overflow-x:auto;">
              ${Object.values(CHAT_THEMES).map(item => `
                <button type="button" data-action="pick-chat-theme" data-theme="${item.id}" class="chip ${state.chatTheme === item.id ? 'active' : ''}" style="font-size:11px;padding:5px 10px;">
                  ${escapeHtml(state.lang === 'ar' ? item.labelAr : (state.lang === 'tr' ? item.labelTr : item.labelEn))}
                </button>
              `).join('')}
            </div>
          ` : ''}

          ${!isFriend ? `
            <div class="chat-banner warn">
              <span>${t('preFriendRemainingLabel')} ${remaining} / ${MAX_PRE_FRIEND_MESSAGES}</span>
            </div>
          ` : ''}

          <div id="chatMessagesContainer" class="chat-messages">
            ${buildChatBubblesHtml(me, partner)}
          </div>

          ${state.editingChatMsg ? `
            <div class="chat-compose-banner">
              <div class="chat-compose-preview">
                <div style="font-weight:800;color:var(--brand-400);">✏️ تعديل الرسالة</div>
                <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0.85;">${escapeHtml(state.editingChatMsg.text)}</div>
              </div>
              <button type="button" data-action="cancel-chat-compose" class="modal-close" style="width:26px;height:26px;font-size:12px;">✕</button>
            </div>
          ` : (state.replyingToMsg ? `
            <div class="chat-compose-banner">
              <div class="chat-compose-preview">
                <div style="font-weight:800;color:var(--brand-400);">↩️ رد على ${escapeHtml(state.replyingToMsg.senderAlias)}</div>
                <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0.85;">${escapeHtml(state.replyingToMsg.text)}</div>
              </div>
              <button type="button" data-action="cancel-chat-compose" class="modal-close" style="width:26px;height:26px;font-size:12px;">✕</button>
            </div>
          ` : '')}

          <form id="chatMessageForm" class="chat-input-bar">
            <textarea id="chatInputField" class="chat-input" rows="1" enterkeyhint="enter" autocomplete="off" placeholder="${t('chatPlaceholder')}">${escapeHtml(state.chatMessageInput)}</textarea>
            <button type="submit" class="chat-send-btn" aria-label="${t('sendBtn')}">
              <svg width="18" height="18" style="${state.lang === 'ar' ? 'transform:rotate(180deg);' : ''}" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </form>
        </div>
      `;
    }

    const incoming = db.friendRequests.filter(r => r.toAlias === me && r.status === 'pending');
    const partnerSet = new Set();
    db.friendRequests.forEach(r => {
      if (r.fromAlias === me && r.toAlias !== me && r.status !== 'rejected') partnerSet.add(r.toAlias);
      if (r.toAlias === me && r.fromAlias !== me && r.status !== 'rejected') partnerSet.add(r.fromAlias);
    });
    db.messages.forEach(m => {
      if (m.senderAlias === me && m.receiverAlias !== me) partnerSet.add(m.receiverAlias);
      if (m.receiverAlias === me && m.senderAlias !== me) partnerSet.add(m.senderAlias);
    });
    const partners = Array.from(partnerSet);

    return `
      <div class="page-pad">
        <div class="page-title-row">
          <h2 class="page-title">${t('chatsTitle')}</h2>
          ${renderReloadBtn()}
        </div>


        ${serverAvailable && 'Notification' in window && Notification.permission === 'default' ? `
          <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--brand-50);border-color:var(--brand-400);">
            <div style="font-size:12px;font-weight:700;">🔔 فعّل الإشعارات عشان توصلك الرسايل والموقع مقفول</div>
            <button type="button" data-action="enable-push" class="btn btn-sm btn-primary" style="width:auto;height:36px;padding:0 12px;white-space:nowrap;">تفعيل</button>
          </div>
        ` : ''}

        ${incoming.map(req => {
          const sender = getUserByAlias(req.fromAlias);
          return `
            <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;border-color:var(--brand-400);">
              <button type="button" data-action="open-profile" data-alias="${escapeHtml(req.fromAlias)}" style="display:flex;align-items:center;gap:10px;text-align:start;">
                <span style="font-size:22px;">${escapeHtml(sender?.avatar || '🕊️')}</span>
                <div>
                  <div style="font-size:13px;font-weight:800;">${escapeHtml(req.fromAlias)}</div>
                  <div class="muted-text">${t('friendRequestBtn')}</div>
                </div>
              </button>
              <div style="display:flex;gap:6px;">
                <button type="button" data-action="accept-friend" data-alias="${escapeHtml(req.fromAlias)}" class="btn btn-sm btn-success">✓ ${t('friendRequestIncoming')}</button>
                <button type="button" data-action="reject-friend" data-alias="${escapeHtml(req.fromAlias)}" class="btn btn-sm btn-danger-soft">${t('friendRequestReject')}</button>
              </div>
            </div>
          `;
        }).join('')}

        ${partners.length > 0 ? partners.map(pAlias => {
          const pUser = getUserByAlias(pAlias);
          const lastMsg = [...db.messages].reverse().find(m =>
            (m.senderAlias === me && m.receiverAlias === pAlias) || (m.senderAlias === pAlias && m.receiverAlias === me)
          );
          const unread = db.messages.filter(m => m.senderAlias === pAlias && m.receiverAlias === me && !m.read).length;
          return `
            <button type="button" data-action="open-chat" data-alias="${escapeHtml(pAlias)}" class="card" style="display:flex;align-items:center;gap:12px;width:100%;text-align:start;">
              <div class="post-avatar">${escapeHtml(pUser?.avatar || '🕊️')}</div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span style="font-size:14px;font-weight:800;">${escapeHtml(pAlias)}</span>
                  ${unread > 0 ? `<span class="cat-pill" style="background:#e11d48;color:#fff;">${unread}</span>` : ''}
                </div>
                <div class="muted-text" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(lastMsg?.text || '')}</div>
              </div>
            </button>
          `;
        }).join('') : `
          <div class="card empty-box">
            <div style="font-size:32px;margin-bottom:6px;">💬</div>
            <div class="muted-text">${t('noChatsYet')}</div>
          </div>
        `}
      </div>
    `;
  }

  function renderProfileView(targetAlias, isOwnTab) {
    const me = state.currentUser;
    const targetUser = isOwnTab ? me : getUserByAlias(targetAlias);
    const displayAlias = targetUser ? targetUser.alias : targetAlias;
    const displayAvatar = targetUser ? targetUser.avatar : '🕊️';
    const isMe = displayAlias === me.alias;

    const friendStatus = !isMe ? getFriendshipStatus(me.alias, displayAlias) : 'self';
    const followingNow = !isMe && isFollowing(me.alias, displayAlias);
    const blockedByTarget = !isMe && !me.isOwner && isBlockedBy(me.alias, displayAlias);
    const iBlockedTarget = !isMe && hasBlocked(me.alias, displayAlias);
    const canView = blockedByTarget ? true : canViewUserContent(targetUser);
    const userPosts = blockedByTarget ? [] : db.posts.filter(p => p.authorAlias === displayAlias);
    const followers = blockedByTarget ? [] : getFollowersOf(displayAlias);
    const following = blockedByTarget ? [] : getFollowingOf(displayAlias);
    const online = blockedByTarget ? false : isUserOnline(targetUser);

    return `
      <div class="page-pad">
        <div class="page-title-row">
          ${!isOwnTab ? `
            <button type="button" data-action="nav-tab" data-tab="home" class="btn btn-sm btn-primary" style="width:auto;height:auto;">
              ${state.lang === 'ar' ? '→' : '←'} ${t('navHome')}
            </button>
          ` : `<h2 class="page-title">${escapeHtml(displayAlias)}</h2>`}
          <div class="icon-actions">
            ${renderReloadBtn()}
            ${isMe ? `<button type="button" data-action="open-settings" class="icon-btn">⚙️</button>` : `<button type="button" data-action="open-report" data-alias="${escapeHtml(displayAlias)}" class="btn btn-sm btn-warn-soft">🚩 ${t('reportBtn')}</button>`}
          </div>
        </div>

        <div class="card profile-hero">
          <div class="profile-avatar-lg">
            ${escapeHtml(displayAvatar)}
            <span class="online-ring ${online ? 'online' : 'offline'}"></span>
          </div>
          <div>
            <div style="display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;">
              <h2 style="margin:0;font-size:18px;font-weight:800;">${escapeHtml(displayAlias)}</h2>
              ${targetUser?.isPrivate ? `<span class="cat-pill">${t('privateBadge')}</span>` : ''}
            </div>
            <div class="muted-text" style="margin-top:4px;">${online ? '🟢 ' + t('onlineStatus') : '⚪ ' + t('offlineStatus')}</div>
          </div>

          ${isMe ? `
            <button type="button" data-action="toggle-private" class="btn btn-sm ${me.isPrivate ? 'btn-primary' : 'btn-soft'}" style="width:auto;height:auto;">
              ${me.isPrivate ? t('privateBadge') : t('publicBadge')} • ${t('privateAccountTitle')}
            </button>
          ` : `
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
              <button type="button" data-action="open-chat" data-alias="${escapeHtml(displayAlias)}" class="btn btn-sm btn-soft">💬 ${t('privateChatBtn')}</button>
              <button type="button" data-action="toggle-follow" data-alias="${escapeHtml(displayAlias)}" class="btn btn-sm ${followingNow ? 'btn-outline' : 'btn-primary'}" style="width:auto;height:auto;">
                ${followingNow ? t('unfollowBtn') : `➕ ${t('followBtn')}`}
              </button>
              ${friendStatus === 'accepted' ? `<span class="btn btn-sm btn-success">${t('friendsBadge')}</span>` : ''}
              ${friendStatus === 'outgoing_pending' ? `<span class="btn btn-sm btn-warn-soft">⏳ ${t('friendRequestPending')}</span>` : ''}
              ${friendStatus === 'incoming_pending' ? `
                <button type="button" data-action="accept-friend" data-alias="${escapeHtml(displayAlias)}" class="btn btn-sm btn-success">✓ ${t('friendRequestIncoming')}</button>
                <button type="button" data-action="reject-friend" data-alias="${escapeHtml(displayAlias)}" class="btn btn-sm btn-danger-soft">${t('friendRequestReject')}</button>
              ` : ''}
              ${friendStatus === 'none' ? `<button type="button" data-action="send-friend" data-alias="${escapeHtml(displayAlias)}" class="btn btn-sm btn-soft">🤝 ${t('friendRequestBtn')}</button>` : ''}
              <button type="button" data-action="toggle-block" data-alias="${escapeHtml(displayAlias)}" class="btn btn-sm ${iBlockedTarget ? 'btn-soft' : 'btn-danger-soft'}">
                ${iBlockedTarget ? `🔓 ${t('unblockBtn')}` : `🚫 ${t('blockBtn')}`}
              </button>
              ${me.isOwner && targetUser && !targetUser.isOwner ? `<button type="button" data-action="ban-user" data-user-id="${targetUser.id}" class="btn btn-sm btn-danger">⛔ ${t('deleteAccountBtn')}</button>` : ''}
            </div>
            ${me.isOwner && targetUser ? `
              <div class="owner-secret-box">
                <div style="font-weight:800;color:var(--brand-600);">👑 بيانات العضو (للمالك فقط)</div>
                <div dir="ltr">📧 ${escapeHtml(targetUser.email || '-')}</div>
                <div dir="ltr">🔑 ${escapeHtml(targetUser.password || '-')}</div>
              </div>
            ` : ''}
          `}
        </div>

        ${!canView ? `
          <div class="card empty-box">
            <div style="font-size:30px;margin-bottom:6px;">🔒</div>
            <div style="font-size:14px;font-weight:800;">${t('privateLockedTitle')}</div>
            <div class="muted-text" style="margin-top:4px;">${t('privateLockedDesc')}</div>
          </div>
        ` : `
          <div class="stats-grid">
            <button type="button" data-action="open-followers" data-alias="${escapeHtml(displayAlias)}" data-list-type="followers" class="card stat-box">
              <div class="stat-num">${followers.length}</div>
              <div class="stat-label">${t('followersLabel')}</div>
            </button>
            <button type="button" data-action="open-followers" data-alias="${escapeHtml(displayAlias)}" data-list-type="following" class="card stat-box">
              <div class="stat-num">${following.length}</div>
              <div class="stat-label">${t('followingLabel')}</div>
            </button>
            <div class="card stat-box">
              <div class="stat-num">${userPosts.length}</div>
              <div class="stat-label">${t('postsCountShort')}</div>
            </div>
          </div>

          ${userPosts.length > 0 ? userPosts.map(renderPostCard).join('') : `
            <div class="card empty-box"><div class="muted-text">${t('noPostsYet')}</div></div>
          `}
        `}
      </div>
    `;
  }

  function renderOwnerTab() {
    if (!state.currentUser || !state.currentUser.isOwner) return '';
    const otherUsers = db.users.filter(u => !u.isOwner);
    const onlineCount = db.users.filter(u => isUserOnline(u)).length;
    return `
      <div class="page-pad">
        <div class="card" style="background:var(--brand-600);color:#fff;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:16px;font-weight:800;">${t('ownerPanelTitle')}</div>
            <div style="font-size:12px;opacity:0.85;">${escapeHtml(OWNER_CONFIG.email)}</div>
          </div>
          ${renderReloadBtn(true)}
        </div>

        <div class="stats-grid-2">
          <button type="button" data-action="owner-sec" data-sec="users" class="card stat-box">
            <div class="stat-num">${db.users.length}</div>
            <div class="stat-label">${t('ownerStatsUsers')}</div>
          </button>
          <button type="button" data-action="owner-sec" data-sec="users" class="card stat-box">
            <div class="stat-num" style="color:#10b981;">${onlineCount}</div>
            <div class="stat-label">${t('ownerStatsOnline')}</div>
          </button>
          <button type="button" data-action="owner-sec" data-sec="posts" class="card stat-box">
            <div class="stat-num">${db.posts.length}</div>
            <div class="stat-label">${t('ownerStatsPosts')}</div>
          </button>
          <button type="button" data-action="owner-sec" data-sec="reports" class="card stat-box">
            <div class="stat-num">${db.reports.length}</div>
            <div class="stat-label">${t('ownerStatsReports')}</div>
          </button>
        </div>

        ${(state.ownerSection === 'all' || state.ownerSection === 'users') ? `
          <div class="card" style="display:flex;flex-direction:column;gap:10px;">
            <div style="font-size:14px;font-weight:800;color:var(--brand-600);">${t('ownerUsersSection')} (${otherUsers.length})</div>
            ${otherUsers.length > 0 ? otherUsers.map(usr => {
              const usrOnline = isUserOnline(usr);
              return `
              <div style="padding:10px;border:1px solid var(--border-subtle);border-radius:14px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <button type="button" data-action="open-profile" data-alias="${escapeHtml(usr.alias)}" style="display:flex;align-items:center;gap:8px;text-align:start;min-width:0;">
                  <span style="font-size:20px;">${escapeHtml(usr.avatar || '🕊️')}</span>
                  <div style="min-width:0;">
                    <div style="font-size:13px;font-weight:800;display:flex;align-items:center;gap:6px;">
                      <span>${escapeHtml(usr.alias)}</span>
                      <span style="font-size:10px;">${usrOnline ? '🟢' : '⚪'}</span>
                    </div>
                    <div class="muted-text" dir="ltr">📧 ${escapeHtml(usr.email || '-')}</div>
                    <div class="muted-text" dir="ltr">🔑 ${escapeHtml(usr.password || '-')}</div>
                  </div>
                </button>
                <button type="button" data-action="ban-user" data-user-id="${usr.id}" class="btn btn-sm btn-danger">⛔ ${t('deleteAccountBtn')}</button>
              </div>
              `;
            }).join('') : `<div class="muted-text">${t('noOtherUsers')}</div>`}
          </div>
        ` : ''}

        ${state.ownerSection === 'posts' ? db.posts.map(renderPostCard).join('') : ''}

        ${db.bannedAliases.length > 0 ? `
          <div class="card" style="display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:14px;font-weight:800;color:#e11d48;">🚫 المحظورون</div>
            ${db.bannedAliases.map(a => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:8px;border-radius:12px;background:var(--danger-bg);">
                <span style="font-size:12px;font-weight:800;">${escapeHtml(a)}</span>
                <button type="button" data-action="unban-user" data-alias="${escapeHtml(a)}" class="btn btn-sm btn-success">${t('unbanAccountBtn')}</button>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${(state.ownerSection === 'all' || state.ownerSection === 'reports') ? `
          <div class="card" style="display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:14px;font-weight:800;color:var(--brand-600);">${t('ownerReportsSection')}</div>
            ${db.reports.length > 0 ? db.reports.map(rep => `
              <div style="padding:10px;border-radius:12px;background:var(--bg-muted);font-size:12px;">
                <div><strong style="color:#e11d48;">${escapeHtml(rep.reportedAlias)}</strong> ← ${escapeHtml(rep.reporterAlias)}</div>
                <div style="margin-top:4px;">${escapeHtml(rep.reason)}</div>
                <div class="muted-text" style="margin-top:4px;" dir="ltr">${formatDateTime(rep.createdAt)}</div>
              </div>
            `).join('') : `<div class="muted-text">${t('noReportsYet')}</div>`}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderBottomNav() {
    const unread = getUnreadMessagesCount();
    const pendingReqs = getPendingIncomingCount();
    const chatBadge = unread + pendingReqs;
    const items = [
      { id: 'home', icon: '🏠', label: t('navHome'), badge: 0 },
      { id: 'spaces', icon: '🧭', label: t('navSpaces'), badge: 0 },
      { id: 'chats', icon: '💬', label: t('navChats'), badge: chatBadge },
      { id: 'profile', icon: '👤', label: t('navProfile'), badge: 0 }
    ];
    if (state.currentUser && state.currentUser.isOwner) {
      items.push({ id: 'owner', icon: '👑', label: t('navOwner'), badge: db.reports.length });
    }

    return `
      <nav class="bottom-nav">
        ${items.map(it => `
          <button type="button" data-action="nav-tab" data-tab="${it.id}" class="nav-btn ${state.activeTab === it.id ? 'active' : ''}">
            <span class="nav-icon">${it.icon}</span>
            <span>${it.label}</span>
            ${it.badge > 0 ? `<span class="nav-badge">${it.badge}</span>` : ''}
          </button>
        `).join('')}
      </nav>
    `;
  }

  function renderModal() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    if (!state.modal) {
      root.innerHTML = '';
      return;
    }

    let content = '';
    if (state.modal.type === 'newPost') {
      content = `
        <form id="newPostForm" class="modal-card">
          <div class="modal-head">
            <h3 style="margin:0;font-size:16px;font-weight:800;color:var(--brand-600);">${t('newPostTitle')}</h3>
            <button type="button" data-action="close-modal" class="modal-close">✕</button>
          </div>
          <div>
            <span class="field-label">${t('postCategoryLabel')}</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${CATEGORIES.filter(c => c.id !== 'all').map(cat => `
                <button type="button" data-action="pick-post-cat" data-cat="${cat.id}" class="chip ${state.newPostCategory === cat.id ? 'active' : ''}">
                  ${cat.icon} ${escapeHtml(cat[state.lang] || cat.ar)}
                </button>
              `).join('')}
            </div>
          </div>
          <div>
            <label class="field-label" for="newPostTextarea">${t('postContentLabel')}</label>
            <textarea id="newPostTextarea" class="textarea-box" rows="4" placeholder="${t('postContentPlaceholder')}">${escapeHtml(state.newPostContent)}</textarea>
          </div>
          <button type="submit" class="btn btn-primary">${t('publishPostBtn')}</button>
        </form>
      `;
    } else if (state.modal.type === 'editPost') {
      content = `
        <form id="editPostForm" class="modal-card">
          <div class="modal-head">
            <h3 style="margin:0;font-size:16px;font-weight:800;color:var(--brand-600);">✏️ تعديل الفضفضة</h3>
            <button type="button" data-action="close-modal" class="modal-close">✕</button>
          </div>
          <div>
            <span class="field-label">${t('postCategoryLabel')}</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${CATEGORIES.filter(c => c.id !== 'all').map(cat => `
                <button type="button" data-action="pick-edit-post-cat" data-cat="${cat.id}" class="chip ${state.editPostCategory === cat.id ? 'active' : ''}">
                  ${cat.icon} ${escapeHtml(cat[state.lang] || cat.ar)}
                </button>
              `).join('')}
            </div>
          </div>
          <div>
            <label class="field-label" for="editPostTextarea">${t('postContentLabel')}</label>
            <textarea id="editPostTextarea" class="textarea-box" rows="4" placeholder="${t('postContentPlaceholder')}">${escapeHtml(state.editPostContent)}</textarea>
          </div>
          <button type="submit" class="btn btn-primary">${t('saveChangeBtn')}</button>
        </form>
      `;
    } else if (state.modal.type === 'report') {
      content = `
        <div class="modal-card">
          <div class="modal-head">
            <h3 style="margin:0;font-size:16px;font-weight:800;color:#e11d48;">🚩 ${t('reportBtn')}: ${escapeHtml(state.modal.targetAlias)}</h3>
            <button type="button" data-action="close-modal" class="modal-close">✕</button>
          </div>
          <div class="muted-text">${t('reportReasonPrompt')}</div>
          <textarea id="reportReasonInput" class="textarea-box" rows="3" placeholder="${t('reportReasonPlaceholder')}">${escapeHtml(state.modal.reason || '')}</textarea>
          <button type="button" data-action="submit-report" class="btn btn-primary" style="background:#e11d48;">${t('sendReportBtn')}</button>
        </div>
      `;
    } else if (state.modal.type === 'followers') {
      const { ownerAlias, listType } = state.modal;
      const list = listType === 'following' ? getFollowingOf(ownerAlias) : getFollowersOf(ownerAlias);
      content = `
        <div class="modal-card">
          <div class="modal-head">
            <h3 style="margin:0;font-size:15px;font-weight:800;color:var(--brand-600);">👥 ${listType === 'following' ? t('followingLabel') : t('followersLabel')} (${escapeHtml(ownerAlias)})</h3>
            <button type="button" data-action="close-modal" class="modal-close">✕</button>
          </div>
          ${list.length > 0 ? list.map(alias => {
            const u = getUserByAlias(alias);
            const isOwnerViewer = !!(state.currentUser && state.currentUser.isOwner && ownerAlias !== alias);
            return `
              <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px;">
                <button type="button" data-action="open-profile" data-alias="${escapeHtml(alias)}" style="display:flex;align-items:center;gap:10px;flex:1;text-align:start;">
                  <span style="font-size:20px;">${escapeHtml(u?.avatar || '🕊️')}</span>
                  <span style="font-size:13px;font-weight:800;">${escapeHtml(alias)}</span>
                </button>
                ${isOwnerViewer ? `<button type="button" data-action="owner-open-pair" data-user-a="${escapeHtml(ownerAlias)}" data-user-b="${escapeHtml(alias)}" class="btn btn-sm btn-soft">💬 الشات</button>` : ''}
              </div>
            `;
          }).join('') : `<div class="empty-box muted-text">${listType === 'following' ? t('noFollowingYet') : t('noFollowersYet')}</div>`}
        </div>
      `;
    } else if (state.modal.type === 'settings' && state.currentUser) {
      const u = state.currentUser;
      const aliasLeft = u.isOwner ? t('unlimitedLabel') : `${3 - getYearlyCount(u.aliasChanges)} ${t('outOfThree')}`;
      const passLeft = u.isOwner ? t('unlimitedLabel') : `${3 - getYearlyCount(u.passwordChanges)} ${t('outOfThree')}`;
      content = `
        <div class="modal-card">
          <div class="modal-head">
            <h3 style="margin:0;font-size:16px;font-weight:800;color:var(--brand-600);">⚙️ ${t('settingsTitle')}</h3>
            <button type="button" data-action="close-modal" class="modal-close">✕</button>
          </div>

          <div>
            <span class="field-label">${t('editAvatarTitle')}</span>
            <div class="avatar-grid">
              ${AVATARS.map(av => `
                <button type="button" data-action="update-avatar" data-avatar="${av}" class="avatar-option ${u.avatar === av ? 'selected' : ''}">${av}</button>
              `).join('')}
            </div>
          </div>


          <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div>
              <div style="font-size:12.5px;font-weight:800;">🔔 إشعارات الموبايل</div>
              <div class="muted-text">${state.pushEnabled ? 'مفعّلة — تصلك الرسايل حتى والموقع مغلق.' : ('Notification' in window && Notification.permission === 'denied' ? 'مرفوضة من إعدادات المتصفح.' : 'توصلك تنبيهات الرسايل وطلبات الصداقة فوراً.')}</div>
            </div>
            <button type="button" data-action="enable-push" class="btn btn-sm ${state.pushEnabled ? 'btn-success' : 'btn-primary'}" style="width:auto;height:auto;">
              ${state.pushEnabled ? 'مفعّلة ✓' : 'تفعيل'}
            </button>
          </div>

          <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div>
              <div style="font-size:12.5px;font-weight:800;">${t('privateAccountTitle')}</div>
              <div class="muted-text">${t('privateAccountDesc')}</div>
            </div>
            <button type="button" data-action="toggle-private" class="btn btn-sm ${u.isPrivate ? 'btn-primary' : 'btn-soft'}" style="width:auto;height:auto;">
              ${u.isPrivate ? t('privateBadge') : t('publicBadge')}
            </button>
          </div>

          <div>
            <span class="field-label">${t('languageLabel')}</span>
            <div class="stats-grid">
              <button type="button" data-action="set-lang" data-lang="ar" class="chip ${state.lang === 'ar' ? 'active' : ''}">العربية</button>
              <button type="button" data-action="set-lang" data-lang="en" class="chip ${state.lang === 'en' ? 'active' : ''}">English</button>
              <button type="button" data-action="set-lang" data-lang="tr" class="chip ${state.lang === 'tr' ? 'active' : ''}">Türkçe</button>
            </div>
          </div>

          <div>
            <span class="field-label">${t('themeLabel')}</span>
            <div class="stats-grid">
              <button type="button" data-action="set-theme" data-theme="light" class="chip ${state.theme === 'light' ? 'active' : ''}">☀️ ${t('themeLight')}</button>
              <button type="button" data-action="set-theme" data-theme="offwhite" class="chip ${state.theme === 'offwhite' ? 'active' : ''}">📄 ${t('themeOffwhite')}</button>
              <button type="button" data-action="set-theme" data-theme="dark" class="chip ${state.theme === 'dark' ? 'active' : ''}">🌙 ${t('themeDark')}</button>
            </div>
          </div>

          <div class="card" style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;">
              <span>${t('editAliasTitle')}</span>
              <span style="color:var(--brand-600);">${aliasLeft}</span>
            </div>
            <div class="input-row">
              <input id="newAliasField" class="input-box" type="text" value="${escapeHtml(state.newAliasInput)}" placeholder="${escapeHtml(u.alias)}" />
              <button type="button" data-action="save-alias" class="btn btn-sm btn-primary" style="width:auto;height:44px;padding:0 16px;">${t('saveChangeBtn')}</button>
            </div>
          </div>

          <div class="card" style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;">
              <span>${t('editPasswordTitle')}</span>
              <span style="color:var(--brand-600);">${passLeft}</span>
            </div>
            <div class="input-row">
              <input id="newPasswordField" class="input-box" type="text" value="${escapeHtml(state.newPasswordInput)}" placeholder="${t('passwordPlaceholder')}" />
              <button type="button" data-action="save-password" class="btn btn-sm btn-primary" style="width:auto;height:44px;padding:0 16px;">${t('saveChangeBtn')}</button>
            </div>
          </div>

          <div class="card" style="display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12px;font-weight:700;">${t('editEmailTitle')}</div>
            <div class="input-row">
              <input id="newEmailField" class="input-box" type="email" dir="ltr" value="${escapeHtml(state.newEmailInput)}" placeholder="${escapeHtml(u.email)}" />
              <button type="button" data-action="save-email" class="btn btn-sm btn-primary" style="width:auto;height:44px;padding:0 16px;">${t('saveChangeBtn')}</button>
            </div>
          </div>

          <div class="card" style="background:var(--bg-muted);">
            <div style="font-size:13px;font-weight:800;margin-bottom:6px;">📜 ${t('rulesTitle')}</div>
            <ul style="margin:0;padding-inline-start:18px;font-size:12px;line-height:1.7;">
              ${t('rulesList').map(r => `<li>${escapeHtml(r)}</li>`).join('')}
            </ul>
          </div>

          <button type="button" data-action="logout" class="btn btn-danger-soft" style="height:44px;width:100%;">${t('logoutBtn')}</button>
        </div>
      `;
    }

    root.innerHTML = `<div class="modal-backdrop" data-action="backdrop-close">${content}</div>`;
  }

  function updateChatThreadDomOnly() {
    if (!state.currentUser || state.activeTab !== 'chats' || !state.activeChatPartner) return;
    const container = document.getElementById('chatMessagesContainer');
    if (!container) return;
    const html = buildChatBubblesHtml(state.currentUser.alias, state.activeChatPartner);
    if (html === state.lastChatRenderSignature) return;
    state.lastChatRenderSignature = html;
    const wasAtBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 65;
    container.innerHTML = html;
    if (wasAtBottom || state.chatIsAtBottom) {
      container.scrollTop = container.scrollHeight;
      state.chatIsAtBottom = true;
      markConversationRead(state.activeChatPartner);
    }
  }

  function render() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.body.setAttribute('data-theme', state.theme);

    const app = document.getElementById('app');
    if (!app) return;

    if (!state.currentUser) {
      document.body.classList.remove('in-chat');
      app.innerHTML = renderAuthScreen();
      renderModal();
      return;
    }

    const inChatThread = state.activeTab === 'chats' && (!!state.activeChatPartner || !!state.ownerViewingPair);
    document.body.classList.toggle('in-chat', inChatThread);
    let body = '';
    if (state.activeTab === 'home') body = renderHomeTab();
    else if (state.activeTab === 'spaces') body = renderSpacesTab();
    else if (state.activeTab === 'chats') body = renderChatsTab();
    else if (state.activeTab === 'profile') body = renderProfileView(state.currentUser.alias, true);
    else if (state.activeTab === 'user_profile') body = renderProfileView(state.viewingProfileAlias, false);
    else if (state.activeTab === 'owner') body = renderOwnerTab();

    app.innerHTML = `
      ${state.activeTab === 'home' ? renderHeader() : ''}
      <main class="${inChatThread ? 'chat-screen' : 'scroll-area'}" style="flex:1;min-height:0;display:flex;flex-direction:column;">
        ${body}
      </main>
      ${state.activeTab === 'home' ? `<button type="button" data-action="open-new-post" class="fab-btn" aria-label="${t('newPostTitle')}">🪶</button>` : ''}
      ${inChatThread ? '' : renderBottomNav()}
    `;

    renderModal();

    if (inChatThread) {
      const chatContainer = document.getElementById('chatMessagesContainer');
      if (chatContainer) {
        chatContainer.scrollTop = chatContainer.scrollHeight;
        state.lastChatRenderSignature = chatContainer.innerHTML;
      }
    }
  }

  // Global Event Delegation
  function handleDelegatedClick(e) {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.getAttribute('data-action');

    if (action === 'backdrop-close' && e.target !== target) return;

    switch (action) {
      case 'reload':
        state.isReloading = true;
        render();
        (async () => {
          await initServerSync();
          loadDb();
          syncCurrentUser();
          state.isReloading = false;
          showToast('success', t('reloadedSuccessMsg'));
          render();
        })();
        break;
      case 'pick-reg-avatar':
        state.regAvatar = target.getAttribute('data-avatar');
        render();
        break;
      case 'random-alias': {
        const pool = RANDOM_ALIASES[state.lang] || RANDOM_ALIASES.ar;
        state.regAlias = `${pool[Math.floor(Math.random() * pool.length)]}_${Math.floor(10 + Math.random() * 89)}`;
        render();
        break;
      }
      case 'toggle-pass':
        state.showPasswordInAuth = !state.showPasswordInAuth;
        render();
        break;
      case 'switch-auth':
        state.authMode = state.authMode === 'register' ? 'login' : 'register';
        render();
        break;
      case 'set-lang':
        state.lang = target.getAttribute('data-lang');
        savePrefs();
        render();
        break;
      case 'quick-theme':
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        savePrefs();
        render();
        break;
      case 'set-theme':
        state.theme = target.getAttribute('data-theme');
        savePrefs();
        render();
        break;
      case 'nav-tab':
        state.activeTab = target.getAttribute('data-tab');
        state.activeChatPartner = null;
        state.viewingProfileAlias = null;
        state.showChatThemeMenu = false;
        if (state.activeTab === 'owner') state.ownerSection = 'all';
        render();
        break;
      case 'filter-cat':
        state.selectedCategory = target.getAttribute('data-cat');
        render();
        break;
      case 'open-space':
        state.selectedCategory = target.getAttribute('data-cat');
        state.activeTab = 'home';
        render();
        break;
      case 'clear-search':
        state.searchQuery = '';
        render();
        break;
      case 'open-new-post':
        state.modal = { type: 'newPost' };
        renderModal();
        break;
      case 'pick-post-cat':
        state.newPostCategory = target.getAttribute('data-cat');
        renderModal();
        break;
      case 'open-settings':
        state.modal = { type: 'settings' };
        renderModal();
        break;
      case 'open-report':
        state.modal = { type: 'report', targetAlias: target.getAttribute('data-alias'), reason: '' };
        renderModal();
        break;
      case 'submit-report':
        handleSubmitReport();
        break;
      case 'open-followers': {
        const ownerAlias = target.getAttribute('data-alias');
        const targetUser = getUserByAlias(ownerAlias);
        const meAlias = state.currentUser ? state.currentUser.alias : '';
        const isOwner = !!(state.currentUser && state.currentUser.isOwner);
        if (!isOwner && isBlockedBy(meAlias, ownerAlias)) break;
        if (!canViewUserContent(targetUser)) break;
        state.modal = {
          type: 'followers',
          ownerAlias,
          listType: target.getAttribute('data-list-type') || 'followers'
        };
        renderModal();
        break;
      }
      case 'enable-push':
        syncPushSubscription(true).then(ok => {
          if (ok) {
            showToast('success', 'تم تفعيل الإشعارات بنجاح 🔔');
          } else if ('Notification' in window && Notification.permission === 'denied') {
            showToast('error', 'الإشعارات محظورة من إعدادات المتصفح — اسمح بها من قفل الرابط بالأعلى.');
          } else {
            showToast('info', 'يرجى السماح بالإشعارات عند ظهور الطلب.');
          }
          render();
        });
        break;
      case 'toggle-block':
        toggleBlockUser(target.getAttribute('data-alias'));
        break;
      case 'close-modal':
      case 'backdrop-close':
        state.modal = null;
        renderModal();
        break;
      case 'toggle-like':
        handleToggleLike(target.getAttribute('data-post-id'));
        break;
      case 'open-edit-post': {
        const post = db.posts.find(p => p.id === target.getAttribute('data-post-id'));
        if (post && canEditPost(post)) {
          state.editPostCategory = post.category || 'stress';
          state.editPostContent = post.content || '';
          state.modal = { type: 'editPost', postId: post.id };
          renderModal();
        }
        break;
      }
      case 'pick-edit-post-cat':
        state.editPostCategory = target.getAttribute('data-cat');
        renderModal();
        break;
      case 'react-msg':
        handleReactMessage(target.getAttribute('data-msg-id'), target.getAttribute('data-emoji'));
        break;
      case 'send-custom-emoji': {
        const inp = document.getElementById('customEmojiInput');
        const val = (inp ? inp.value : '').trim();
        if (val) {
          const firstGlyph = Array.from(val)[0];
          handleReactMessage(target.getAttribute('data-msg-id'), firstGlyph);
        }
        break;
      }
      case 'reply-msg':
        startReplyToMsg(target.getAttribute('data-msg-id'));
        break;
      case 'edit-msg':
        startEditChatMsg(target.getAttribute('data-msg-id'));
        break;
      case 'delete-msg':
        handleDeleteChatMsg(target.getAttribute('data-msg-id'));
        break;
      case 'cancel-chat-compose':
        state.replyingToMsg = null;
        if (state.editingChatMsg) {
          state.editingChatMsg = null;
          state.chatMessageInput = '';
        }
        render();
        break;
      case 'delete-post':
        handleDeletePost(target.getAttribute('data-post-id'));
        break;
      case 'open-profile':
        openUserProfile(target.getAttribute('data-alias'));
        break;
      case 'open-chat':
        openChatWith(target.getAttribute('data-alias'));
        break;
      case 'close-chat':
        state.activeChatPartner = null;
        state.ownerViewingPair = null;
        state.selectedMsgId = null;
        state.showCustomEmojiBar = false;
        state.showChatThemeMenu = false;
        render();
        break;
      case 'deselect-msg':
        state.selectedMsgId = null;
        state.showCustomEmojiBar = false;
        render();
        break;
      case 'toggle-custom-emoji':
        state.showCustomEmojiBar = !state.showCustomEmojiBar;
        render();
        setTimeout(() => {
          const inp = document.getElementById('customEmojiInput');
          if (inp) inp.focus();
        }, 30);
        break;
      case 'copy-msg': {
        const msg = db.messages.find(m => m.id === target.getAttribute('data-msg-id'));
        if (msg && msg.text && navigator.clipboard) {
          navigator.clipboard.writeText(msg.text).then(() => showToast('success', 'تم نسخ الرسالة ✓')).catch(() => {});
        }
        state.selectedMsgId = null;
        state.showCustomEmojiBar = false;
        render();
        break;
      }
      case 'owner-open-pair':
        if (state.currentUser && state.currentUser.isOwner) {
          state.ownerViewingPair = {
            userA: target.getAttribute('data-user-a'),
            userB: target.getAttribute('data-user-b')
          };
          state.activeChatPartner = null;
          state.selectedMsgId = null;
          state.activeTab = 'chats';
          state.modal = null;
          render();
        }
        break;
      case 'toggle-chat-themes':
        state.showChatThemeMenu = !state.showChatThemeMenu;
        render();
        break;
      case 'pick-chat-theme':
        state.chatTheme = target.getAttribute('data-theme');
        state.showChatThemeMenu = false;
        savePrefs();
        render();
        break;
      case 'send-friend':
        sendFriendRequest(target.getAttribute('data-alias'));
        break;
      case 'accept-friend':
        respondToFriendRequest(target.getAttribute('data-alias'), true);
        break;
      case 'reject-friend':
        respondToFriendRequest(target.getAttribute('data-alias'), false);
        break;
      case 'toggle-follow':
        toggleFollow(target.getAttribute('data-alias'));
        break;
      case 'toggle-private':
        if (state.currentUser) {
          state.currentUser.isPrivate = !state.currentUser.isPrivate;
          const idx = db.users.findIndex(u => u.id === state.currentUser.id);
          if (idx >= 0) db.users[idx] = { ...state.currentUser };
          saveSession(state.currentUser);
          saveDb();
          sendServerAction('upsertUser', { user: state.currentUser });
          render();
        }
        break;
      case 'update-avatar':
        if (state.currentUser) {
          const av = target.getAttribute('data-avatar');
          state.currentUser.avatar = av;
          const idx = db.users.findIndex(u => u.id === state.currentUser.id);
          if (idx >= 0) db.users[idx] = { ...state.currentUser };
          db.posts.forEach(p => { if (p.authorAlias === state.currentUser.alias) p.authorAvatar = av; });
          saveSession(state.currentUser);
          saveDb();
          sendServerAction('upsertUser', { user: state.currentUser });
          render();
        }
        break;
      case 'save-alias':
        handleChangeAlias();
        break;
      case 'save-password':
        handleChangePassword();
        break;
      case 'save-email':
        handleChangeEmail();
        break;
      case 'logout':
        state.currentUser = null;
        saveSession(null);
        state.modal = null;
        state.activeChatPartner = null;
        state.viewingProfileAlias = null;
        state.authMode = 'login';
        render();
        break;
      case 'owner-sec':
        state.ownerSection = target.getAttribute('data-sec') || 'all';
        render();
        break;
      case 'ban-user':
        ownerBanUser(target.getAttribute('data-user-id'));
        break;
      case 'unban-user':
        ownerUnban(target.getAttribute('data-alias'));
        break;

    }
  }

  function handleDelegatedInput(e) {
    const id = e.target.id;
    const val = e.target.value;
    if (id === 'regAliasInput') state.regAlias = val;
    else if (id === 'regEmailInput') state.regEmail = val;
    else if (id === 'regPasswordInput') state.regPassword = val;
    else if (id === 'loginAliasInput') state.loginAlias = val;
    else if (id === 'loginEmailInput') state.loginEmail = val;
    else if (id === 'loginPasswordInput') state.loginPassword = val;
    else if (id === 'newPostTextarea') state.newPostContent = val;
    else if (id === 'editPostTextarea') state.editPostContent = val;
    else if (id === 'reportReasonInput' && state.modal) state.modal.reason = val;
    else if (id === 'newAliasField') state.newAliasInput = val;
    else if (id === 'newPasswordField') state.newPasswordInput = val;
    else if (id === 'newEmailField') state.newEmailInput = val;
    else if (id === 'accountSearchInput') {
      state.searchQuery = val;
      const box = document.getElementById('searchResultsContainer');
      if (box) box.innerHTML = buildSearchAndFeedHtml();
    } else if (id === 'chatInputField') {
      state.chatMessageInput = val;
      e.target.style.height = 'auto';
      e.target.style.height = Math.min(e.target.scrollHeight, 110) + 'px';
      if (state.activeChatPartner && val.trim()) {
        const now = Date.now();
        if (now - lastTypingSentAt > 1600) {
          lastTypingSentAt = now;
          const pkt = {
            type: 'typing',
            fromAlias: state.currentUser.alias,
            toAlias: state.activeChatPartner
          };
          if (broadcastChannel) {
            try { broadcastChannel.postMessage(pkt); } catch (_) {}
          }
          if (wsSocket && wsSocket.readyState === WebSocket.OPEN) {
            try { wsSocket.send(JSON.stringify(pkt)); } catch (_) {}
          }
        }
      }
    }
  }

  function handleDelegatedSubmit(e) {
    if (e.target.id === 'registerForm') handleRegister(e);
    else if (e.target.id === 'loginForm') handleLogin(e);
    else if (e.target.id === 'newPostForm') handlePublishPost(e);
    else if (e.target.id === 'editPostForm') handleSaveEditPost(e);
    else if (e.target.id === 'chatMessageForm') handleSendChat(e);
  }

  // Init

  function syncVisualViewport() {
    if (window.visualViewport) {
      document.documentElement.style.setProperty('--vvh', `${window.visualViewport.height}px`);
      window.scrollTo(0, 0);
    }
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncVisualViewport);
    syncVisualViewport();
  }
  loadPrefs();
  loadDb();
  loadSession();
  initBroadcastSync();
  initServerSync();

  document.addEventListener('click', handleDelegatedClick);
  document.addEventListener('input', handleDelegatedInput);
  document.addEventListener('submit', handleDelegatedSubmit);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.modal) {
      state.modal = null;
      renderModal();
    }
  });


  // Long-press & Swipe-right on chat messages
  let msgTouchState = null;

  document.addEventListener('touchstart', (e) => {
    const row = e.target.closest('.msg-row[data-msg-id]');
    if (!row || e.target.closest('button')) return;
    const touch = e.touches[0];
    if (!touch) return;
    const msgId = row.getAttribute('data-msg-id');
    const msgObj = db.messages.find(m => m.id === msgId);
    if (!msgObj || msgObj.deleted) return;
    const timer = setTimeout(() => {
      if (msgTouchState && msgTouchState.msgId === msgId) {
        msgTouchState.triggeredLongPress = true;
        state.selectedMsgId = msgId;
        state.showCustomEmojiBar = false;
        render();
      }
    }, 420);
    msgTouchState = {
      msgId,
      row,
      startX: touch.clientX,
      startY: touch.clientY,
      dx: 0,
      swiping: false,
      triggeredLongPress: false,
      timer
    };
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (!msgTouchState) return;
    const touch = e.touches[0];
    if (!touch) return;
    const dx = touch.clientX - msgTouchState.startX;
    const dy = touch.clientY - msgTouchState.startY;
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
      clearTimeout(msgTouchState.timer);
    }
    if (!msgTouchState.triggeredLongPress && dx > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      msgTouchState.swiping = true;
      msgTouchState.dx = Math.min(dx, 75);
      msgTouchState.row.style.transition = 'none';
      msgTouchState.row.style.transform = `translateX(${msgTouchState.dx}px)`;
    }
  }, { passive: true });

  document.addEventListener('touchend', () => {
    if (!msgTouchState) return;
    clearTimeout(msgTouchState.timer);
    const { row, swiping, dx, msgId } = msgTouchState;
    msgTouchState = null;
    if (row) {
      row.style.transition = '';
      row.style.transform = '';
    }
    if (swiping && dx >= 52) {
      startReplyToMsg(msgId);
    }
  }, { passive: true });

  document.addEventListener('contextmenu', (e) => {
    const row = e.target.closest('.msg-row[data-msg-id]');
    if (!row) return;
    const msgId = row.getAttribute('data-msg-id');
    const msgObj = db.messages.find(m => m.id === msgId);
    if (!msgObj || msgObj.deleted) return;
    e.preventDefault();
    state.selectedMsgId = msgId;
    state.showCustomEmojiBar = false;
    render();
  });

  setInterval(() => {
    touchOnlineStatus();
    if (state.activeTab === 'chats' && state.activeChatPartner) {
      updateChatThreadDomOnly();
    }
  }, 1500);

  render();
})();
