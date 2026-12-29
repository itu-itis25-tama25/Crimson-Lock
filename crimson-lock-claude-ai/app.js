(function () {
  'use strict';
  var DAY = 864e5, HOUR = 36e5;
  var LKEY = 'crimsonlock-lang', FXKEY = 'crimsonlock-fx', SNDKEY = 'crimsonlock-snd', OUTKEY = 'crimsonlock-out';
  var MON = { tr: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  MON.ar = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var WD = { tr: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ar: ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'] };

  var I = {
    tr: {
      l1: 'Kilitlen.', l2: 'Çalış.', l3: 'Kazan.',
      sub: 'Turlar boyunca süreni yaz, sıralamada yüksel, tepedeki hediyeyi alsın.',
      yourName: 'Takma adın', namePh: 'Adın', startBtn: 'Başla', nameReq: 'Önce bir ad yaz.',
      terms: 'Adın ve girdiğin süreler, bu sayfaya erişimi olan herkes tarafından görülebilir.',
      loading: 'Yükleniyor…', slow: 'Sunucuya ulaşılamıyor. Bağlantını kontrol et, bekliyorum…',
      noDb: 'Paylaşımlı veri bu görünümde açılamadı. Sayfayı claude.ai üzerinden aç ve giriş yap.',
      noWrite: 'Yazma iznin yok. Sayfanın sahibinden seni "Düzenleyici" (Editor) olarak eklemesini iste. Şimdilik sadece izleyebilirsin.',
      errWrite: 'Kaydedilemedi, tekrar dene.', wait: 'Veriler yükleniyor, birkaç saniye sonra tekrar dene.',
      myGroups: 'Gruplarım', add: '+ Yeni', joinInvite: 'Davet koduyla katıl', prize: 'Hediye',
      tabGroups: 'Gruplar', tabProfile: 'Profil', noGroups: 'Henüz grubun yok. Yeni bir grup kur ya da davet koduyla katıl.',
      newGroup: 'Yeni grup', create: 'Grup kur', join: 'Koda katıl', gName: 'Grup adı', roundLen: 'Tur süresi',
      roundHint: 'Tur kurduğun gün başlar, bitince yenisi kendiliğinden açılır.',
      gPrize: 'Kazananın hediyesi', prizeHint: 'Hediyeyi grup kendi arasında verir, uygulama ödeme almaz.',
      invite: 'Davet kodu', copy: 'Kopyala', copied: 'Kod kopyalandı', createBtn: 'Grubu kur',
      joinBtn: 'Gruba katıl', joinHint: 'Arkadaşının verdiği kodu yaz. Örnek: KX7-4PQ', joinErr: 'Bu kodla bir grup bulunamadı. Kodu kontrol et.', joinDup: 'Bu gruba zaten üyesin.',
      defName: 'Yeni grup', defPrize: 'Kahve ısmarlama',
      winnerGets: 'Kazanana: ', you: ' (sen)', addTime: 'Süre ekle', prevRound: 'Geçen turun sonucu', back: 'Geri', close: 'Kapat',
      whichDay: 'Hangi gün?', range: 'Çalıştığın saat aralığı', start: 'Başlangıç', end: 'Bitiş', rangeLen: 'Bu aralığın süresi',
      addedToday: 'Bugün eklenenler', addedOn: 'Eklenenler', none: 'Bu gün için henüz aralık yok.', noLimit: 'Süre sınırı yok. Grup arkadaşların girdiğin aralıkları görebilir.',
      save: 'Kaydet', errOrder: 'Bitiş saati başlangıçtan sonra olmalı.', errOverlap: 'Bu aralık, o gün kaydettiğin başka bir aralıkla çakışıyor. Aynı süre iki kez eklenemez.', saved: 'Kaydedildi', delRange: 'Aralığı sil',
      ended: 'bitti', winner: 'KAZANAN', tied: 'BERABERE', fxLbl: 'Geçiş efekti', fxOn: 'Açık', fxOff: 'Kapalı', logout: 'Çıkış yap', demoBtn: 'Kazanan ekranını dene', demoGroup: 'Örnek grup', demoPrize: 'Kahve ısmarlama', bye: 'Çıkış yaptın', byeSub: 'Uygulama bu cihazda kilitlendi. Verilerin silinmedi.', byeAlt: 'Başka bir hesapla girmek için claude.ai\'da o hesaba geç ve bu sayfayı yeniden aç. Her claude.ai hesabı ayrı bir oyuncudur.', signIn: 'Tekrar gir', sndLbl: 'Ses efekti', memberSub: 'Bu turdaki çalışma saatleri', memberTotal: 'Tur toplamı', memberNone: 'Bu turda henüz süre girmedi.', memberDay: 'gün', tieTag: 'berabere', tieNote: 'Ödülü paylaşın.', noWinner: 'Bu turda kimse süre girmedi.',
      profile: 'Profil', account: 'HESAP', accNote: 'claude.ai hesabınla giriş yaptın.',
      editName: 'Adı düzenle', lang: 'Dil', leave: 'Gruptan ayrıl', nameLbl: 'Adın', cancel: 'Vazgeç',
      leaveTitle: 'Hangi gruptan ayrılacaksın?', leaveBtn: 'Ayrıl', left: 'Gruptan ayrıldın', leaveNote: 'Ayrılırsan o gruptaki girdiğin süreler silinir.',
      members: 'üye'
    },
    en: {
      l1: 'Lock in.', l2: 'Study.', l3: 'Win.',
      sub: 'Log your time every round, climb the ranking, and the top spot wins the prize.',
      yourName: 'Your nickname', namePh: 'Your name', startBtn: 'Start', nameReq: 'Write a name first.',
      terms: 'Your name and the times you log are visible to everyone who has access to this page.',
      loading: 'Loading…', slow: 'Cannot reach the server. Check your connection, still waiting…',
      noDb: 'Shared data could not open in this view. Open the page on claude.ai and sign in.',
      noWrite: 'You cannot write data. Ask the page owner to add you as an Editor. For now you can only watch.',
      errWrite: 'Could not save, try again.', wait: 'Data is still loading, try again in a few seconds.',
      myGroups: 'My groups', add: '+ New', joinInvite: 'Join with invite code', prize: 'Prize',
      tabGroups: 'Groups', tabProfile: 'Profile', noGroups: 'No groups yet. Create a new one or join with an invite code.',
      newGroup: 'New group', create: 'Create', join: 'Join', gName: 'Group name', roundLen: 'Round length',
      roundHint: 'A round starts the day you create it, and the next one opens automatically when it ends.',
      gPrize: 'Winner\'s prize', prizeHint: 'The group hands out the prize itself. The app takes no payment.',
      invite: 'Invite code', copy: 'Copy', copied: 'Code copied', createBtn: 'Create group',
      joinBtn: 'Join group', joinHint: 'Type the code your friend gave you. Example: KX7-4PQ', joinErr: 'No group found with this code. Check the code.', joinDup: 'You are already in this group.',
      defName: 'New group', defPrize: 'Coffee treat',
      winnerGets: 'Winner gets: ', you: ' (you)', addTime: 'Add time', prevRound: 'Last round result', back: 'Back', close: 'Close',
      whichDay: 'Which day?', range: 'Time range you studied', start: 'Start', end: 'End', rangeLen: 'Length of this range',
      addedToday: 'Added today', addedOn: 'Added', none: 'No ranges for this day yet.', noLimit: 'No time limit. Your group can see the ranges you enter.',
      save: 'Save', errOrder: 'The end time must be after the start time.', errOverlap: 'This range overlaps another range you saved that day. The same time cannot be added twice.', saved: 'Saved', delRange: 'Delete range',
      ended: 'ended', winner: 'WINNER', tied: 'TIE', fxLbl: 'Screen transition', fxOn: 'On', fxOff: 'Off', logout: 'Log out', demoBtn: 'Try the winner screen', demoGroup: 'Sample group', demoPrize: 'Coffee on the winner', bye: 'You are logged out', byeSub: 'The app is locked on this device. Your data was not deleted.', byeAlt: 'To use another account, switch to it in claude.ai and reopen this page. Each claude.ai account is a separate player.', signIn: 'Log back in', sndLbl: 'Sound effect', memberSub: 'Study hours this round', memberTotal: 'Round total', memberNone: 'No time logged this round yet.', memberDay: 'day', tieTag: 'tied', tieNote: 'Share the prize.', noWinner: 'Nobody logged time in this round.',
      profile: 'Profile', account: 'ACCOUNT', accNote: 'You are signed in with your claude.ai account.',
      editName: 'Edit name', lang: 'Language', leave: 'Leave group', nameLbl: 'Your name', cancel: 'Cancel',
      leaveTitle: 'Which group do you want to leave?', leaveBtn: 'Leave', left: 'You left the group', leaveNote: 'If you leave, the times you logged in that group are deleted.',
      members: 'members'
    },
    ar: {
      l1: 'ركّز.', l2: 'ذاكر.', l3: 'اربح.',
      sub: 'سجّل وقت دراستك في كل جولة، واصعد في الترتيب، وصاحب المركز الأول يفوز بالجائزة.',
      yourName: 'اسمك المستعار', namePh: 'اسمك', startBtn: 'ابدأ', nameReq: 'اكتب اسمًا أولًا.',
      terms: 'اسمك والأوقات التي تسجّلها يراها كل من لديه حق الوصول إلى هذه الصفحة.',
      loading: 'جارٍ التحميل…', slow: 'تعذّر الوصول إلى الخادم. تحقق من اتصالك، ما زلت أنتظر…',
      noDb: 'تعذّر فتح البيانات المشتركة في هذا العرض. افتح الصفحة من claude.ai وسجّل الدخول.',
      noWrite: 'ليس لديك إذن الكتابة. اطلب من مالك الصفحة أن يضيفك بصفة "محرّر" (Editor). حاليًا يمكنك المشاهدة فقط.',
      errWrite: 'تعذّر الحفظ، حاول مرة أخرى.', wait: 'ما زالت البيانات قيد التحميل، حاول بعد بضع ثوانٍ.',
      myGroups: 'مجموعاتي', add: '+ جديدة', joinInvite: 'انضم برمز الدعوة', prize: 'الجائزة',
      tabGroups: 'المجموعات', tabProfile: 'الملف الشخصي', noGroups: 'لا توجد مجموعات بعد. أنشئ مجموعة جديدة أو انضم برمز دعوة.',
      newGroup: 'مجموعة جديدة', create: 'إنشاء', join: 'انضمام', gName: 'اسم المجموعة', roundLen: 'مدة الجولة',
      roundHint: 'تبدأ الجولة في اليوم الذي تنشئها فيه، وتُفتح الجولة التالية تلقائيًا عند انتهائها.',
      gPrize: 'جائزة الفائز', prizeHint: 'المجموعة هي التي تقدّم الجائزة بنفسها. التطبيق لا يستلم أي مدفوعات.',
      invite: 'رمز الدعوة', copy: 'نسخ', copied: 'تم نسخ الرمز', createBtn: 'إنشاء المجموعة',
      joinBtn: 'الانضمام إلى المجموعة', joinHint: 'اكتب الرمز الذي أعطاك إياه صديقك. مثال: KX7-4PQ', joinErr: 'لم يتم العثور على مجموعة بهذا الرمز. تحقق من الرمز.', joinDup: 'أنت عضو في هذه المجموعة بالفعل.',
      defName: 'مجموعة جديدة', defPrize: 'قهوة على الفائز',
      winnerGets: 'الفائز يحصل على: ', you: ' (أنت)', addTime: 'إضافة وقت', prevRound: 'نتيجة الجولة السابقة', back: 'رجوع', close: 'إغلاق',
      whichDay: 'أي يوم؟', range: 'الفترة التي درستَ فيها', start: 'البداية', end: 'النهاية', rangeLen: 'مدة هذه الفترة',
      addedToday: 'ما أُضيف اليوم', addedOn: 'ما أُضيف', none: 'لا توجد فترات لهذا اليوم بعد.', noLimit: 'لا يوجد حد للوقت. يمكن لمجموعتك رؤية الفترات التي تدخلها.',
      save: 'حفظ', errOrder: 'يجب أن يكون وقت النهاية بعد وقت البداية.', errOverlap: 'هذه الفترة تتداخل مع فترة أخرى حفظتها في اليوم نفسه. لا يمكن إضافة الوقت نفسه مرتين.', saved: 'تم الحفظ', delRange: 'حذف الفترة',
      ended: 'انتهت', winner: 'الفائز', tied: 'تعادل', fxLbl: 'تأثير الانتقال', fxOn: 'مفعّل', fxOff: 'متوقف', logout: 'تسجيل الخروج', demoBtn: 'جرّب شاشة الفائز', demoGroup: 'مجموعة تجريبية', demoPrize: 'قهوة على الفائز', bye: 'تم تسجيل خروجك', byeSub: 'تم قفل التطبيق على هذا الجهاز. لم تُحذف بياناتك.', byeAlt: 'للدخول بحساب آخر، بدّل إلى ذلك الحساب في claude.ai ثم أعد فتح هذه الصفحة. كل حساب في claude.ai هو لاعب منفصل.', signIn: 'الدخول مرة أخرى', sndLbl: 'المؤثر الصوتي', memberSub: 'ساعات الدراسة في هذه الجولة', memberTotal: 'مجموع الجولة', memberNone: 'لم يُسجَّل أي وقت في هذه الجولة بعد.', memberDay: 'يوم', tieTag: 'تعادل', tieNote: 'اقتسموا الجائزة.', noWinner: 'لم يسجّل أحد وقتًا في هذه الجولة.',
      profile: 'الملف الشخصي', account: 'الحساب', accNote: 'سجّلت الدخول بحساب claude.ai الخاص بك.',
      editName: 'تعديل الاسم', lang: 'اللغة', leave: 'مغادرة المجموعة', nameLbl: 'اسمك', cancel: 'إلغاء',
      leaveTitle: 'من أي مجموعة تريد المغادرة؟', leaveBtn: 'مغادرة', left: 'غادرتَ المجموعة', leaveNote: 'إذا غادرت، تُحذف الأوقات التي سجّلتها في تلك المجموعة.',
      members: 'أعضاء'
    }
  };

  /* 12-hour clocks (AM/PM) need narrower time fields */
  try { if (new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions().hour12) { document.documentElement.classList.add('h12'); } } catch (e5) { /* ignore */ }

  /* ---------- state ---------- */
  var lang = 'en';
  try { var nl = (navigator.language || '').toLowerCase(); lang = nl.indexOf('tr') === 0 ? 'tr' : nl.indexOf('ar') === 0 ? 'ar' : 'en'; } catch (e0) { /* keep en */ }
  try { var sl = window.localStorage.getItem(LKEY); if (sl === 'tr' || sl === 'en' || sl === 'ar') { lang = sl; } } catch (e1) { /* ignore */ }

  var loggedOut = false;
  try { loggedOut = window.localStorage.getItem(OUTKEY) === '1'; } catch (e6) { /* ignore */ }
  var db = null, uid = null, canWrite = null;
  var me = { data: { name: '', groups: [], e: {} }, confirmed: false, seen: false };
  var G = {}, M = {};
  var subs = { g: {}, m: {}, self: null };
  var S = { screen: 'boot', gid: null };
  var ui = { createTab: 'create', cName: '', cDays: 14, cPrize: '', joinCode: '', joinErr: '', day: '', startT: '00:00', endT: '00:00', err: '', sheet: null, winner: null, nameIn: '', slow: false, busy: false };
  var chain = Promise.resolve();

  /* ---------- helpers ---------- */
  var uidN = 0;
  function newId() { uidN += 1; return 'e' + Date.now().toString(36) + uidN + Math.floor(Math.random() * 1e4).toString(36); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dayKeyOf(ms) { var d = new Date(ms); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function keyToMs(k) { var p = k.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).getTime(); }
  function addDays(ms, n) { var d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime(); }
  function todayKey() { return dayKeyOf(Date.now()); }
  function toMin(hhmm) { var p = String(hhmm || '').split(':'); if (p.length < 2) { return NaN; } return (+p[0]) * 60 + (+p[1]); }
  function hm(min) { return pad(Math.floor(min / 60)) + ':' + pad(min % 60); }
  function fd(min) {
    var h = Math.floor(min / 60), m = min % 60;
    if (lang === 'tr') { return h === 0 ? m + ' dk' : h + ' sa ' + pad(m) + ' dk'; }
    if (lang === 'ar') { return h === 0 ? m + ' د' : h + ' س ' + pad(m) + ' د'; }
    return h === 0 ? m + ' min' : h + ' h ' + pad(m) + ' min';
  }
  function t(k) { var v = I[lang][k]; return v === undefined ? I.en[k] : v; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var RE_DAY = /^\d{4}-\d{2}-\d{2}$/, RE_TIME = /^([01]\d|2[0-3]):[0-5]\d$/, RE_CODE = /^[A-Z0-9]{3}-[A-Z0-9]{3}$/;
  function validItem(it) { return !!it && typeof it === 'object' && typeof it.i === 'string' && RE_DAY.test(it.d) && RE_TIME.test(it.s) && RE_TIME.test(it.e); }
  function cleanName(n) { return typeof n === 'string' ? n.replace(/\s+/g, ' ').trim().slice(0, 20) : ''; }
  /* names stay as typed: a lowercase i or ı is never turned into I or İ */
  function initial(n) {
    var c = String(n).trim().charAt(0) || '?';
    return esc((c === 'i' || c === 'ı' || c === 'İ' || c === 'I') ? c : c.toUpperCase());
  }

  /* ---------- data shaping (shared data is untrusted) ---------- */
  function normSelf(d) {
    var out = { name: '', groups: [], e: {} };
    if (d && typeof d === 'object') {
      out.name = cleanName(d.name);
      if (Array.isArray(d.groups)) { out.groups = d.groups.filter(function (x) { return typeof x === 'string' && RE_CODE.test(x); }); }
      if (d.e && typeof d.e === 'object') { Object.keys(d.e).forEach(function (k) { if (Array.isArray(d.e[k])) { out.e[k] = d.e[k].filter(validItem); } }); }
    }
    return out;
  }
  function normGroup(gid, d) {
    if (!d || typeof d !== 'object' || typeof d.start !== 'string' || !RE_DAY.test(d.start)) { return null; }
    var days = (d.days === 7 || d.days === 14 || d.days === 30) ? d.days : 14;
    return { id: gid, name: String(d.name || '').slice(0, 28) || '?', prize: String(d.prize || '').slice(0, 32), days: days, start: d.start };
  }
  function normUser(gid, id, d) {
    var items = (d && d.e && Array.isArray(d.e[gid])) ? d.e[gid].filter(validItem) : [];
    return { id: id, name: cleanName(d && d.name), items: items };
  }

  /* ---------- rounds ---------- */
  function dayIdx(g, key) { return Math.round((keyToMs(key) - keyToMs(g.start)) / DAY); }
  function roundOf(g, key) { var i = dayIdx(g, key); return i < 0 ? 0 : Math.floor(i / g.days) + 1; }
  function curRound(g) { return Math.max(1, roundOf(g, todayKey())); }
  function roundStartMs(g, r) { return addDays(keyToMs(g.start), (r - 1) * g.days); }
  function left(g, r) {
    var ms = addDays(keyToMs(g.start), r * g.days) - Date.now(); if (ms < 0) { ms = 0; }
    return { d: Math.floor(ms / DAY), h: Math.floor((ms % DAY) / HOUR) };
  }
  function range(g, r) {
    var a = new Date(roundStartMs(g, r)), b = new Date(addDays(roundStartMs(g, r), g.days - 1)), mo = MON[lang];
    if (lang === 'ar') { return a.getMonth() === b.getMonth() ? 'من ' + a.getDate() + ' إلى ' + b.getDate() + ' ' + mo[b.getMonth()] : 'من ' + a.getDate() + ' ' + mo[a.getMonth()] + ' إلى ' + b.getDate() + ' ' + mo[b.getMonth()]; }
    if (lang !== 'en') { return a.getMonth() === b.getMonth() ? a.getDate() + '–' + b.getDate() + ' ' + mo[b.getMonth()] : a.getDate() + ' ' + mo[a.getMonth()] + ' – ' + b.getDate() + ' ' + mo[b.getMonth()]; }
    return a.getMonth() === b.getMonth() ? mo[a.getMonth()] + ' ' + a.getDate() + '–' + b.getDate() : mo[a.getMonth()] + ' ' + a.getDate() + ' – ' + mo[b.getMonth()] + ' ' + b.getDate();
  }
  function members(gid) {
    var list = (M[gid] || []).slice(), has = list.some(function (u) { return u.id === uid; });
    if (!has && me.data.groups.indexOf(gid) >= 0) { list.push({ id: uid, name: me.data.name, items: (me.data.e[gid] || []) }); }
    return list;
  }
  function standings(gid, round) {
    var g = G[gid]; if (!g) { return []; }
    var rows = members(gid).map(function (u) {
      var min = 0, byDay = {};
      u.items.forEach(function (it) {
        if (roundOf(g, it.d) !== round) { return; }
        var a = toMin(it.s), b = toMin(it.e); if (b > a) { (byDay[it.d] = byDay[it.d] || []).push([a, b]); }
      });
      /* overlapping or repeated ranges on one day count once */
      Object.keys(byDay).forEach(function (day) {
        var iv = byDay[day].sort(function (x, y) { return x[0] - y[0]; }), cs = iv[0][0], ce = iv[0][1];
        for (var k = 1; k < iv.length; k++) {
          if (iv[k][0] <= ce) { ce = Math.max(ce, iv[k][1]); } else { min += ce - cs; cs = iv[k][0]; ce = iv[k][1]; }
        }
        min += ce - cs;
      });
      return { id: u.id, name: u.name || '?', min: min, days: Object.keys(byDay).length, me: u.id === uid };
    });
    /* equal minutes = tie: same rank (1, 1, 3); name order only decides the display order */
    rows.sort(function (a, b) { return (b.min - a.min) || a.name.localeCompare(b.name); });
    rows.forEach(function (r, i) { r.rank = (i > 0 && rows[i - 1].min === r.min) ? rows[i - 1].rank : i + 1; });
    rows.forEach(function (r) { r.tie = r.min > 0 && rows.filter(function (o) { return o.min === r.min; }).length > 1; });
    return rows;
  }
  function myRow(gid, round) { return standings(gid, round).filter(function (x) { return x.me; })[0] || { rank: 1, min: 0 }; }
  function curG() { return G[S.gid] || null; }

  /* ---------- icons ---------- */
  var IC = {
    back: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    close: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    trash: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    gift: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4"/><path d="M12 8v13M5 12v8h14v-8M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/></svg>',
    groups: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17.5 14c2.4 0 4 1.7 4 4.5"/></svg>',
    user: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"/></svg>',
    chev: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A3A3AB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    lock: '<svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><path d="M7 15V10a8 8 0 0116 0v5" fill="none" stroke="#F4F4F5" stroke-width="3.5"/><path d="M2 15h26v17H2z" fill="#DC143C"/><path d="M13 21h4v6h-4z" fill="#0A0A0B"/></svg>',
    crown: '<svg width="48" height="32" viewBox="0 0 44 30" aria-hidden="true"><path d="M4 26L2 8l11 8 9-12 9 12 11-8-2 18z" fill="#F4F4F5"/></svg>'
  };

  function langSeg(cls) {
    return '<div class="seg ' + (cls || '') + '" role="group" aria-label="' + esc(t('lang')) + '">' +
      '<button data-act="lang" data-v="tr" aria-pressed="' + (lang === 'tr') + '">' + (cls === 'pf' ? 'Türkçe' : 'TR') + '</button>' +
      '<button data-act="lang" data-v="en" aria-pressed="' + (lang === 'en') + '">' + (cls === 'pf' ? 'English' : 'EN') + '</button>' +
      '<button data-act="lang" data-v="ar" aria-pressed="' + (lang === 'ar') + '" lang="ar">' + (cls === 'pf' ? 'العربية' : 'AR') + '</button></div>';
  }
  function navBar(cur) {
    return '<nav class="nav" aria-label="Menu">' +
      '<button data-act="go" data-v="groups"' + (cur === 'groups' ? ' aria-current="page"' : '') + '>' + IC.groups + t('tabGroups') + '</button>' +
      '<button data-act="go" data-v="profile"' + (cur === 'profile' ? ' aria-current="page"' : '') + '>' + IC.user + t('tabProfile') + '</button></nav>';
  }
  function banner() { return (canWrite === false ? '<p class="banner" role="status">' + esc(t('noWrite')) + '</p>' : ''); }

  /* ---------- screens ---------- */
  function logoRow() { return '<div class="z logo">' + IC.lock + '<b>Crimson Lock</b>' + langSeg('') + '</div>'; }
  function vBoot() {
    return '<main class="screen login"><div class="bar1"></div><div class="bar2"></div>' + logoRow() +
      '<div class="spacer"></div><p class="z sub" role="status">' + esc(ui.slow ? t('slow') : t('loading')) + '</p><div class="spacer"></div></main>';
  }
  function vNoDb() {
    return '<main class="screen login"><div class="bar1"></div><div class="bar2"></div>' + logoRow() +
      '<div class="spacer"></div><p class="z sub" role="alert">' + esc(t('noDb')) + '</p><div class="spacer"></div></main>';
  }
  function vBye() {
    return '<main class="screen login"><div class="bar1"></div><div class="bar2"></div>' + logoRow() +
      '<div class="spacer"></div><h1 class="z hero"><span class="red">' + esc(t('bye')) + '</span></h1><p class="z sub">' + esc(t('byeSub')) + '</p><p class="z hint">' + esc(t('byeAlt')) + '</p><div class="spacer"></div>' +
      '<div class="z stack"><button class="btn red cut" data-act="signin">' + t('signIn') + '</button></div></main>';
  }
  function vLogin() {
    return '<main class="screen login"><div class="bar1"></div><div class="bar2"></div>' + logoRow() +
      '<h1 class="z hero"><span>' + t('l1') + '</span><span>' + t('l2') + '</span><span class="red">' + t('l3') + '</span></h1>' +
      '<p class="z sub">' + t('sub') + '</p><div class="spacer"></div>' +
      '<div class="z field"><label class="label" for="nameFirst">' + t('yourName') + '</label><input class="inp" id="nameFirst" data-field="nameIn" maxlength="20" autocomplete="off" placeholder="' + esc(t('namePh')) + '" value="' + esc(ui.nameIn) + '"><p class="err" id="nErr" role="alert"></p></div>' +
      '<div class="z stack"><button class="btn red cut" data-act="start">' + t('startBtn') + '</button></div>' +
      '<p class="z fine">' + t('terms') + '</p></main>';
  }

  function vGroups() {
    var h = '<main class="screen"><div class="top"><h1 class="h1">' + t('myGroups') + '</h1><button class="btn red sm cut10" style="margin-inline-start:auto" data-act="newgroup">' + t('add') + '</button></div>' + banner();
    var gs = me.data.groups.filter(function (id) { return G[id]; });
    if (!gs.length) { h += '<p class="empty">' + t('noGroups') + '</p>'; }
    gs.forEach(function (gid) {
      var g = G[gid], r = curRound(g), mr = myRow(gid, r), l = left(g, r), first = mr.rank === 1 && mr.min > 0, low = mr.rank > 2;
      var dayWord = lang === 'tr' ? 'gün' : lang === 'ar' ? 'يوم' : (l.d === 1 ? 'day' : 'days');
      var meta = lang === 'tr'
        ? 'Tur ' + r + ' · ' + l.d + ' ' + dayWord + ' kaldı · Sen ' + fd(mr.min)
        : lang === 'ar'
          ? 'الجولة ' + r + ' · متبقٍ ' + l.d + ' ' + dayWord + ' · أنت ' + fd(mr.min)
          : 'Round ' + r + ' · ' + l.d + ' ' + dayWord + ' left · You ' + fd(mr.min);
      var ms = members(gid), avs = '';
      ms.slice(0, 3).forEach(function (m) { avs += '<span class="av sm' + (m.id === uid && !first ? ' me' : '') + '">' + initial(m.name || '?') + '</span>'; });
      if (ms.length > 3) { avs += '<span class="av sm more">+' + (ms.length - 3) + '</span>'; }
      h += '<button class="card cut16' + (first ? ' lead' : '') + (low ? ' low' : '') + '" data-act="open" data-id="' + esc(gid) + '">' +
        '<div class="t"><div><div class="n">' + esc(g.name) + '</div><div class="m">' + esc(meta) + '</div></div><div class="rk">' + pad(mr.rank) + '</div></div>' +
        '<div class="b"><div class="avs">' + avs + '</div><span>' + t('prize') + ': ' + esc(g.prize) + '</span></div></button>';
    });
    h += '<button class="btn ghost" data-act="joinfirst">' + t('joinInvite') + '</button><div class="spacer"></div><button class="textbtn" data-act="logout">' + t('logout') + '</button></main>' + navBar('groups');
    return h;
  }

  function vCreate() {
    var c = ui.createTab === 'create';
    var h = '<main class="screen"><div class="top"><button class="iconbtn l" data-act="go" data-v="groups" aria-label="' + t('back') + '">' + IC.back + '</button><h1 class="h1 m">' + t('newGroup') + '</h1></div>' + banner() +
      '<div class="tabs" role="tablist"><button class="cut10" role="tab" data-act="ctab" data-v="create" aria-selected="' + c + '">' + t('create') + '</button><button class="cut10" role="tab" data-act="ctab" data-v="join" aria-selected="' + !c + '">' + t('join') + '</button></div>';
    if (c) {
      h += '<div class="field"><label class="label" for="cName">' + t('gName') + '</label><input class="inp" id="cName" data-field="cName" maxlength="28" autocomplete="off" placeholder="' + esc(t('defName')) + '" value="' + esc(ui.cName) + '"></div>' +
        '<div class="field"><span class="label">' + t('roundLen') + '</span><div class="pills">';
      [7, 14, 30].forEach(function (n) {
        h += '<button class="pill cut10" data-act="cdays" data-v="' + n + '" aria-pressed="' + (ui.cDays === n) + '">' + n + (lang === 'tr' ? ' GÜN' : lang === 'ar' ? ' يوم' : ' DAYS') + '</button>';
      });
      h += '</div><p class="hint">' + t('roundHint') + '</p></div>' +
        '<div class="field"><label class="label" for="cPrize">' + t('gPrize') + '</label><input class="inp" id="cPrize" data-field="cPrize" maxlength="32" autocomplete="off" placeholder="' + esc(t('defPrize')) + '" value="' + esc(ui.cPrize) + '"><p class="hint">' + t('prizeHint') + '</p></div>' +
        '<div class="spacer"></div><button class="btn red cut" data-act="create">' + t('createBtn') + '</button>';
    } else {
      h += '<div class="field"><label class="label" for="jCode">' + t('invite') + '</label><input class="inp code" id="jCode" data-field="joinCode" maxlength="7" autocomplete="off" autocapitalize="characters" placeholder="XXX-XXX" value="' + esc(ui.joinCode) + '"><p class="hint">' + t('joinHint') + '</p><p class="err" id="jErr" role="alert">' + (ui.joinErr ? esc(t(ui.joinErr)) : '') + '</p></div>' +
        '<div class="spacer"></div><button class="btn red cut" data-act="join">' + t('joinBtn') + '</button>';
    }
    return h + '</main>';
  }

  function vRanking() {
    var g = curG(); if (!g) { return vGroups(); }
    var r = curRound(g), st = standings(g.id, r), top = (st[0] && st[0].min) || 1, l = left(g, r);
    var cd = lang === 'tr' ? l.d + ' gün ' + l.h + ' sa' : lang === 'ar' ? l.d + ' يوم ' + l.h + ' س' : l.d + ' d ' + l.h + ' h';
    var h = '<main class="screen"><div class="top"><button class="iconbtn l" data-act="go" data-v="groups" aria-label="' + t('back') + '">' + IC.back + '</button><h1 class="h1 m nu">' + esc(g.name) + '</h1></div>' + banner() +
      '<div class="count cut16"><span class="k">' + (lang === 'tr' ? 'Tur ' : lang === 'ar' ? 'الجولة ' : 'Round ') + r + ' · ' + range(g, r) + '</span><span class="v">' + cd + '</span>' +
      '<div class="g">' + IC.gift + '<span>' + t('winnerGets') + '<span class="nu">' + esc(g.prize) + '</span></span></div></div>' +
      '<div class="codebox cut10"><div><span class="label">' + t('invite') + '</span><b>' + esc(g.id) + '</b></div><button class="btn dark sm cut10" data-act="copy" data-id="' + esc(g.id) + '">' + t('copy') + '</button></div><div class="board">';
    st.forEach(function (x) {
      var pct = Math.max(2, Math.round(x.min / top * 100));
      h += '<div class="row tap' + (x.me ? ' me' : '') + (x.rank === 1 && x.min > 0 ? ' first' : '') + '" role="button" tabindex="0" data-act="member" data-id="' + esc(x.id) + '"><span class="rk">' + pad(x.rank) + '</span><span class="av' + (x.me ? '' : (x.rank === 1 && x.min > 0 ? ' lead' : '')) + '" style="' + (x.me ? 'background:#0A0A0B;color:#fff' : '') + '">' + initial(x.name) + '</span>' +
        '<div class="mid"><span class="nm">' + esc(x.name) + (x.me ? t('you') : '') + (x.tie ? ' · ' + t('tieTag') : '') + '</span><div class="tr"><i style="width:' + pct + '%"></i></div></div><span class="tm">' + fd(x.min) + '</span></div>';
    });
    h += '</div><div class="bottom">' + (r > 1 ? '<button class="textbtn" data-act="prev">' + t('prevRound') + '</button>' : '') + '<button class="btn red cut" data-act="addtime">' + IC.plus + t('addTime') + '</button></div></main>';
    return h;
  }

  function vMember() {
    var g = curG(), m = g && members(g.id).filter(function (u) { return u.id === ui.memberId; })[0];
    if (!g || !m) { return vGroups(); }
    var r = curRound(g), byDay = {}, total = 0;
    (m.items || []).forEach(function (it) {
      var a = toMin(it.s), b = toMin(it.e);
      if (roundOf(g, it.d) !== r || !(b > a)) { return; }
      (byDay[it.d] = byDay[it.d] || []).push({ s: it.s, e: it.e, a: a, b: b });
    });
    var days = Object.keys(byDay).sort().reverse(), body = '';
    days.forEach(function (day) {
      var iv = byDay[day].sort(function (x, y) { return x.a - y.a; }), sum = 0, cs = iv[0].a, ce = iv[0].b, k, d = new Date(keyToMs(day));
      for (k = 1; k < iv.length; k++) { if (iv[k].a <= ce) { ce = Math.max(ce, iv[k].b); } else { sum += ce - cs; cs = iv[k].a; ce = iv[k].b; } }
      sum += ce - cs; total += sum;
      var label = lang === 'en' ? WD.en[d.getDay()] + ', ' + MON.en[d.getMonth()] + ' ' + d.getDate() : d.getDate() + ' ' + MON[lang][d.getMonth()] + ' ' + WD[lang][d.getDay()];
      body += '<div class="field"><div class="mday"><span class="label">' + esc(label) + '</span><span class="label">' + fd(sum) + '</span></div><div class="list">';
      iv.forEach(function (e) { body += '<div class="entry"><b>' + esc(e.s) + '–' + esc(e.e) + '</b><div class="r"><span>' + fd(e.b - e.a) + '</span></div></div>'; });
      body += '</div></div>';
    });
    if (!days.length) { body = '<p class="empty">' + t('memberNone') + '</p>'; }
    return '<main class="screen"><div class="top"><button class="iconbtn l" data-act="go" data-v="ranking" aria-label="' + t('back') + '">' + IC.back + '</button><h1 class="h1 m nu">' + esc(m.name || '?') + (m.id === uid ? esc(t('you')) : '') + '</h1></div>' + banner() +
      '<p class="hint">' + t('memberSub') + ' · ' + (lang === 'tr' ? 'Tur ' : lang === 'ar' ? 'الجولة ' : 'Round ') + r + ' · ' + range(g, r) + '</p>' +
      '<div class="mtot cut10"><span class="label">' + t('memberTotal') + '</span><b>' + fd(total) + '</b></div>' + body + '<div class="spacer"></div></main>';
  }

  function myItems(gid) { return (me.data.e[gid] || []); }
  function entriesHtml(g) {
    var list = myItems(g.id).filter(function (e) { return e.d === ui.day; }).sort(function (a, b) { return toMin(a.s) - toMin(b.s); });
    if (!list.length) { return '<p class="hint">' + t('none') + '</p>'; }
    var h = '<div class="list">';
    list.forEach(function (e) {
      h += '<div class="entry"><b>' + esc(e.s) + '–' + esc(e.e) + '</b><div class="r"><span>' + fd(Math.max(0, toMin(e.e) - toMin(e.s))) + '</span><button data-act="del" data-id="' + esc(e.i) + '" aria-label="' + t('delRange') + '">' + IC.trash + '</button></div></div>';
    });
    return h + '</div>';
  }
  function durText() { var d = toMin(ui.endT) - toMin(ui.startT); return (d > 0) ? fd(d) : '—'; }
  function vAdd() {
    var g = curG(); if (!g) { return vGroups(); }
    var r = curRound(g), todayMs = keyToMs(todayKey()), tk = todayKey(), chips = '';
    var first = Math.min(todayMs, Math.max(roundStartMs(g, r), addDays(todayMs, -6)));
    if (!ui.day || keyToMs(ui.day) < first || keyToMs(ui.day) > todayMs) { ui.day = tk; }
    for (var ms = first; ms <= todayMs; ms = addDays(ms, 1)) {
      var k = dayKeyOf(ms), d = new Date(ms);
      chips += '<button class="day' + (k === ui.day ? ' cut10' : '') + '" data-act="day" data-v="' + k + '" aria-pressed="' + (k === ui.day) + '"><span>' + WD[lang][d.getDay()] + '</span><b>' + d.getDate() + '</b></button>';
    }
    var td = new Date(todayMs), note = lang === 'tr'
      ? 'Bugün: ' + td.getDate() + ' ' + MON.tr[td.getMonth()] + '. Turun önceki günlerine de ekleyebilirsin.'
      : lang === 'ar'
        ? 'اليوم: ' + td.getDate() + ' ' + MON.ar[td.getMonth()] + '. يمكنك أيضًا إضافة وقت لأيام سابقة من الجولة.'
        : 'Today: ' + MON.en[td.getMonth()] + ' ' + td.getDate() + '. You can also add time to earlier days of the round.';
    return '<main class="screen"><div class="top"><h1 class="h1">' + t('addTime') + '</h1><button class="iconbtn r" data-act="go" data-v="ranking" aria-label="' + t('close') + '">' + IC.close + '</button></div>' + banner() +
      '<div class="field"><span class="label">' + t('whichDay') + '</span><div class="days">' + chips + '</div><p class="hint">' + esc(note) + '</p></div>' +
      '<div class="field"><span class="label">' + t('range') + '</span><div class="times">' +
      '<div class="field"><label class="hint" for="tS">' + t('start') + '</label><input class="inp time" id="tS" type="time" step="60" data-field="startT" value="' + esc(ui.startT) + '"></div>' +
      '<div class="field"><label class="hint" for="tE">' + t('end') + '</label><input class="inp time" id="tE" type="time" step="60" data-field="endT" value="' + esc(ui.endT) + '"></div></div>' +
      '<div class="sum cut10"><span class="label">' + t('rangeLen') + '</span><b id="dur">' + durText() + '</b></div><p class="err" id="terr" role="alert">' + (ui.err ? esc(t(ui.err)) : '') + '</p></div>' +
      '<div class="field"><span class="label" id="eh">' + (ui.day === tk ? t('addedToday') : t('addedOn')) + '</span><div id="entries">' + entriesHtml(g) + '</div></div>' +
      '<p class="hint">' + t('noLimit') + '</p><div class="spacer"></div><button class="btn red cut" data-act="savetime">' + t('save') + '</button></main>';
  }

  function vWinner() {
    var w = ui.winner, demo = !!(w && w.demo), back = demo ? 'profile' : 'ranking', g = demo ? { name: t('demoGroup'), prize: t('demoPrize') } : (w && G[w.gid]); if (!g) { return vGroups(); }
    var st = demo ? [{ id: uid, rank: 1, name: me.data.name || '?', min: 252, me: true }, { id: 'd2', rank: 2, name: 'Abi', min: 215 }, { id: 'd3', rank: 3, name: 'Can', min: 130 }] : standings(w.gid, w.round), win = st[0], tops = st.filter(function (x) { return x.rank === 1; }), tied = win && win.min > 0 && tops.length > 1;
    var wkey = (demo ? 'demo' : w.gid) + ':' + w.round, wfx = !!(win && win.min > 0 && ui.wfx !== wkey && winnerEffectsOn());
    var head = '<main class="screen win' + (wfx ? ' fx' : '') + '" data-wkey="' + esc(wkey) + '"><div class="slab"></div>' +
      '<div class="z top"><span class="label" style="color:#F4F4F5"><span class="nu">' + esc(g.name) + '</span> · ' + (lang === 'tr' ? 'Tur ' + w.round + ' ' + t('ended') : lang === 'ar' ? t('ended') + ' الجولة ' + w.round : 'Round ' + w.round + ' ' + t('ended')) + '</span><button class="iconbtn r" data-act="go" data-v="' + back + '" aria-label="' + t('close') + '">' + IC.close + '</button></div>';
    if (!win || !win.min) {
      return head + '<div class="z stack" style="padding-top:6px;align-items:flex-start">' + IC.crown + '<h1 class="big" style="font-size:44px">' + esc(t('noWinner')) + '</h1></div><div class="spacer"></div><button class="btn red cut z" data-act="go" data-v="' + back + '">' + t('close') + '</button></main>';
    }
    var h = head + '<div class="z stack" style="gap:4px;padding-top:6px;align-items:flex-start">' + '<span class="rev crownw">' + IC.crown + '</span><span class="label rev wl" style="color:#fff;margin-top:8px;letter-spacing:.14em">' + (tied ? t('tied') : t('winner')) + '</span><h1 class="big nu rev wn"' + (tied ? ' style="font-size:' + (tops.length > 2 ? 30 : 36) + 'px"' : '') + '>' + (tied ? tops.map(function (x) { return esc(x.name); }).join(' &amp; ') : esc(win.name)) + '</h1><span class="tt rev wt" data-min="' + win.min + '">' + fd(win.min) + '</span></div>' +
      '<div class="z gift cut rev wg"><span class="label">' + t('prize') + (tied ? ' · ' + t('tieNote') : '') + '</span><b>' + esc(g.prize) + '</b></div><div class="z board">';
    st.filter(function (x) { return x.rank > 1; }).forEach(function (x) {
      h += '<div class="row rev wr' + (x.me ? ' me' : '') + '"><span class="rk">' + pad(x.rank) + '</span><span class="nm" style="flex:1;font-size:15px;font-weight:600">' + esc(x.name) + (x.me ? t('you') : '') + '</span><span style="font-size:14px;font-weight:600">' + fd(x.min) + '</span></div>';
    });
    return h + '</div><div class="spacer"></div><button class="btn red cut z" data-act="go" data-v="' + back + '">' + t('close') + '</button></main>';
  }

  function vProfile() {
    var nm = me.data.name || '?';
    return '<main class="screen"><h1 class="h1">' + t('profile') + '</h1>' + banner() +
      '<div class="me-head"><span class="big cut">' + initial(nm) + '</span><div><b>' + esc(nm) + '</b><span class="hint">' + esc(t('accNote')) + '</span></div></div>' +
      '<div class="sec"><span class="label">' + t('account') + '</span><div class="list">' +
      '<button class="item" data-act="sheet" data-v="name"><span>' + t('editName') + '</span>' + IC.chev + '</button>' +
      '<div class="item"><span>' + t('lang') + '</span>' + langSeg('pf') + '</div>' +
      '<div class="item"><span>' + t('fxLbl') + '</span><div class="seg pf" role="group" aria-label="' + esc(t('fxLbl')) + '"><button data-act="fx" data-v="on" aria-pressed="' + fxOn() + '">' + t('fxOn') + '</button><button data-act="fx" data-v="off" aria-pressed="' + (!fxOn()) + '">' + t('fxOff') + '</button></div></div>' +
      '<div class="item"><span>' + t('sndLbl') + '</span><div class="seg pf" role="group" aria-label="' + esc(t('sndLbl')) + '"><button data-act="snd" data-v="on" aria-pressed="' + sndOn() + '">' + t('fxOn') + '</button><button data-act="snd" data-v="off" aria-pressed="' + (!sndOn()) + '">' + t('fxOff') + '</button></div></div>' +
      '<button class="item" data-act="demo"><span>' + t('demoBtn') + '</span>' + IC.chev + '</button>' +
      '<button class="item danger" data-act="sheet" data-v="leave"><span>' + t('leave') + '</span>' + IC.chev + '</button></div></div>' +
      '<p class="hint">' + t('terms') + '</p><div class="spacer"></div></main>' + navBar('profile');
  }

  function vSheet() {
    if (ui.sheet === 'name') {
      return '<div class="scrim" data-act="scrim"><div class="sheet" role="dialog" aria-modal="true"><h2 class="h1">' + t('editName') + '</h2>' +
        '<div class="field"><label class="label" for="nameIn">' + t('nameLbl') + '</label><input class="inp" id="nameIn" maxlength="20" autocomplete="off" value="' + esc(me.data.name) + '"></div>' +
        '<div class="stack"><button class="btn red cut" data-act="savename">' + t('save') + '</button><button class="btn ghost" data-act="sheet" data-v="">' + t('cancel') + '</button></div></div></div>';
    }
    if (ui.sheet === 'leave') {
      var h = '<div class="scrim" data-act="scrim"><div class="sheet" role="dialog" aria-modal="true"><h2 class="h1">' + t('leaveTitle') + '</h2><div class="list">';
      var gs = me.data.groups.filter(function (id) { return G[id]; });
      if (!gs.length) { h += '<p class="hint">' + t('noGroups') + '</p>'; }
      gs.forEach(function (gid) { h += '<div class="item"><span>' + esc(G[gid].name) + '</span><button class="btn dark sm cut10" data-act="leave" data-id="' + esc(gid) + '">' + t('leaveBtn') + '</button></div>'; });
      return h + '</div><p class="hint">' + t('leaveNote') + '</p><button class="btn ghost" data-act="sheet" data-v="">' + t('cancel') + '</button></div></div>';
    }
    return '';
  }

  /* ---------- render ---------- */
  var app = document.getElementById('app');
  /* ---------- winner screen effects: slam-in, count-up, confetti, fanfare ---------- */
  function playWin() {
    if (!sndOn()) { return; }
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) { return; }
      if (!actx) { actx = new AC(); }
      if (actx.state === 'suspended' && actx.resume) { actx.resume(); }
      var c = actx, t0 = c.currentTime + 0.02, master = c.createGain(); master.gain.value = 0.4; master.connect(c.destination);
      var lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; lp.connect(master);
      var note = function (f, st, dur, vol) {
        var o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain();
        o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = f; o2.frequency.value = f * 1.004;
        g.gain.setValueAtTime(0.0001, t0 + st); g.gain.exponentialRampToValueAtTime(vol, t0 + st + 0.02); g.gain.exponentialRampToValueAtTime(vol * 0.6, t0 + st + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t0 + st + dur);
        o.connect(g); o2.connect(g); g.connect(lp); o.start(t0 + st); o2.start(t0 + st); o.stop(t0 + st + dur + 0.02); o2.stop(t0 + st + dur + 0.02);
      };
      /* rising run into a held chord (C major) */
      note(392, 0, 0.14, 0.22); note(523.25, 0.12, 0.14, 0.22); note(659.25, 0.24, 0.14, 0.22); note(783.99, 0.36, 0.14, 0.24);
      note(523.25, 0.5, 1.0, 0.2); note(659.25, 0.5, 1.0, 0.2); note(783.99, 0.5, 1.0, 0.2); note(1046.5, 0.5, 1.0, 0.18); note(130.81, 0.5, 1.0, 0.3);
      /* impact + cymbal crash on the chord */
      var tk = t0 + 0.5, o = c.createOscillator(), og = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(150, tk); o.frequency.exponentialRampToValueAtTime(40, tk + 0.25);
      og.gain.setValueAtTime(0.0001, tk); og.gain.exponentialRampToValueAtTime(1, tk + 0.01); og.gain.exponentialRampToValueAtTime(0.0001, tk + 0.3);
      o.connect(og); og.connect(master); o.start(tk); o.stop(tk + 0.32);
      var len = Math.floor(c.sampleRate * 1.4), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0), i;
      for (i = 0; i < len; i++) { d[i] = Math.random() * 2 - 1; }
      var cs = c.createBufferSource(); cs.buffer = buf; var hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 5200;
      var cg = c.createGain(); cg.gain.setValueAtTime(0.0001, tk); cg.gain.exponentialRampToValueAtTime(0.45, tk + 0.01); cg.gain.exponentialRampToValueAtTime(0.0001, tk + 1.3);
      cs.connect(hp); hp.connect(cg); cg.connect(master); cs.start(tk); cs.stop(tk + 1.4);
    } catch (e) { /* sound is optional */ }
  }
  function confetti() {
    try {
      var cv = document.createElement('canvas'), W = window.innerWidth, H = window.innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = W * dpr; cv.height = H * dpr; cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:27';
      var cx = cv.getContext('2d'); if (!cx) { return; }
      document.body.appendChild(cv); cx.scale(dpr, dpr);
      var cols = ['#DC143C', '#FF4D6D', '#F4F4F5', '#7A0A22', '#FFFFFF'], ps = [], k;
      var burst = function (x, y, n, a0, a1, sp) {
        for (var q = 0; q < n; q++) {
          var a = a0 + Math.random() * (a1 - a0), v = sp * (0.55 + Math.random() * 0.6);
          ps.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 6 + Math.random() * 7, h: 3 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: cols[Math.floor(Math.random() * cols.length)] });
        }
      };
      burst(W / 2, H * 0.38, 90, -Math.PI * 0.95, -Math.PI * 0.05, H * 0.032);
      burst(0, H * 0.95, 60, -Math.PI * 0.45, -Math.PI * 0.2, H * 0.045);
      burst(W, H * 0.95, 60, -Math.PI * 0.8, -Math.PI * 0.55, H * 0.045);
      var last = Date.now(), t0 = last;
      var frame = function () {
        var now = Date.now(), dt = Math.min(0.05, (now - last) / 1000) * 60; last = now;
        cx.clearRect(0, 0, W, H);
        for (k = ps.length - 1; k >= 0; k--) {
          var p = ps[k]; p.vx *= Math.pow(0.985, dt); p.vy = p.vy * Math.pow(0.985, dt) + 0.42 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
          if (p.y > H + 30) { ps.splice(k, 1); continue; }
          cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, Math.cos(p.r * 1.7)); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
        }
        if (ps.length && now - t0 < 4500) { window.requestAnimationFrame(frame); } else if (cv.parentNode) { cv.parentNode.removeChild(cv); }
      };
      frame();
    } catch (e) { /* effects are optional */ }
  }
  function winnerFx() {
    var m = document.querySelector('main.win.fx'); if (!m) { return; }
    ui.wfx = m.getAttribute('data-wkey');
    var wait = wiping ? 560 : 80;
    setTimeout(function () {
      var m2 = document.querySelector('main.win'); if (!m2) { return; }
      m2.classList.add('on');
      var fl = document.createElement('div'); fl.className = 'wflash'; document.body.appendChild(fl); setTimeout(function () { if (fl.parentNode) { fl.parentNode.removeChild(fl); } }, 700);
      playWin();
      setTimeout(confetti, 480);
      var tt = m2.querySelector('.wt'), target = tt ? +tt.getAttribute('data-min') : 0;
      if (tt && target > 0) {
        var st = Date.now(); tt.textContent = fd(0);
        var tick = function () {
          var f = Math.min(1, (Date.now() - st - 500) / 1300); if (f < 0) { window.requestAnimationFrame(tick); return; }
          tt.textContent = fd(Math.round(target * (1 - Math.pow(1 - f, 3))));
          if (f < 1) { window.requestAnimationFrame(tick); } else { tt.textContent = fd(target); }
        };
        tick();
      }
    }, wait);
  }

  function render(keepScroll) {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var v = loggedOut ? vBye : { boot: vBoot, nodb: vNoDb, login: vLogin, groups: vGroups, create: vCreate, ranking: vRanking, add: vAdd, winner: vWinner, member: vMember, profile: vProfile }[S.screen] || vGroups;
    var y = window.pageYOffset || 0;
    app.innerHTML = v() + vSheet();
    if (ui.sheet === 'name') { var n = document.getElementById('nameIn'); if (n) { n.focus(); n.select(); } }
    if (keepScroll) { window.scrollTo(0, y); } else { window.scrollTo(0, 0); var sc = document.scrollingElement; if (sc) { sc.scrollTop = 0; } }
    if (!keepScroll && !loggedOut && S.screen === 'winner') { winnerFx(); }
  }
  /* data arrived or the clock ticked: redraw only screens without text fields, so typing is never interrupted */
  function refresh() {
    if (ui.sheet) { return; }
    if (['boot', 'nodb', 'groups', 'ranking', 'winner', 'member', 'profile'].indexOf(S.screen) < 0) { return; }
    render(true);
  }
  /* crimson slash wipe between screens; skipped for reduced motion, first screen, same screen */
  var wiping = false;
  // Transitions start on. Keep the device motion preference for winner effects.
  function osReduced() { try { return !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return true; } }
  function winnerEffectsOn() { var v = null; try { v = window.localStorage.getItem(FXKEY); } catch (e) { /* ignore */ } return v === 'on' ? !!window.matchMedia : v === 'off' ? false : !osReduced(); }
  function fxOn() {
    try { return window.localStorage.getItem(FXKEY) !== 'off'; }
    catch (e) { return true; }
  }
  function motionOK() { return fxOn(); }
  /* synthesized sound: whoosh while the stripe crosses, thunk + click when the lock closes (no audio files) */
  var actx = null;
  function sndOn() { try { return window.localStorage.getItem(SNDKEY) !== 'off'; } catch (e) { return true; } }
  function playFx() {
    if (!sndOn()) { return; }
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) { return; }
      if (!actx) { actx = new AC(); }
      if (actx.state === 'suspended' && actx.resume) { actx.resume(); }
      var c = actx, t0 = c.currentTime + 0.01, master = c.createGain(); master.gain.value = 0.5; master.connect(c.destination);
      var len = Math.floor(c.sampleRate * 0.9), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0), i;
      for (i = 0; i < len; i++) { d[i] = Math.random() * 2 - 1; }
      var n = c.createBufferSource(); n.buffer = buf;
      var bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.4;
      bp.frequency.setValueAtTime(250, t0); bp.frequency.exponentialRampToValueAtTime(2600, t0 + 0.36); bp.frequency.exponentialRampToValueAtTime(400, t0 + 0.88);
      var g = c.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.7, t0 + 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
      n.connect(bp); bp.connect(g); g.connect(master); n.start(t0); n.stop(t0 + 0.9);
      /* lock closes at about 0.45 s: low thunk + two short metal clicks */
      var tk = t0 + 0.45, o = c.createOscillator(), og = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(170, tk); o.frequency.exponentialRampToValueAtTime(45, tk + 0.16);
      og.gain.setValueAtTime(0.0001, tk); og.gain.exponentialRampToValueAtTime(0.9, tk + 0.008); og.gain.exponentialRampToValueAtTime(0.0001, tk + 0.2);
      o.connect(og); og.connect(master); o.start(tk); o.stop(tk + 0.22);
      [0, 0.055].forEach(function (off, k) {
        var cb = c.createBufferSource(); cb.buffer = buf;
        var hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = k ? 3800 : 2600;
        var cg = c.createGain(); cg.gain.setValueAtTime(0.0001, tk + off); cg.gain.exponentialRampToValueAtTime(k ? 0.5 : 0.8, tk + off + 0.003); cg.gain.exponentialRampToValueAtTime(0.0001, tk + off + 0.05);
        cb.connect(hp); hp.connect(cg); cg.connect(master); cb.start(tk + off, 0.1); cb.stop(tk + off + 0.06);
      });
    } catch (e) { /* sound is optional */ }
  }
  var MARK = '<div class="mark"><svg class="mk" width="96" height="108" viewBox="0 0 30 34" aria-hidden="true"><g class="sh"><path d="M7 15V10a8 8 0 0116 0v5" fill="none" stroke="#fff" stroke-width="3.5"/></g><path d="M2 15h26v17H2z" fill="#0A0A0B"/><path d="M13 20h4v7h-4z" fill="#fff"/></svg><b>Crimson Lock</b></div>';
  function go(screen) {
    if (wiping || screen === S.screen || S.screen === 'boot' || !motionOK()) { S.screen = screen; ui.sheet = null; render(); return; }
    wiping = true;
    var w = document.createElement('div'); w.className = 'wipe force'; w.setAttribute('aria-hidden', 'true'); w.innerHTML = '<i></i><i></i><i></i>' + MARK; document.body.appendChild(w);
    playFx();
    setTimeout(function () { S.screen = screen; ui.sheet = null; render(); }, 400);
    setTimeout(function () { if (w.parentNode) { w.parentNode.removeChild(w); } wiping = false; }, 960);
  }
  function toast(msg) {
    var d = document.createElement('div'); d.className = 'toast cut10'; d.setAttribute('role', 'status'); d.textContent = msg; document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) { d.parentNode.removeChild(d); } }, 2200);
  }
  function genCode() {
    var c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '', i;
    for (i = 0; i < 3; i++) { s += c.charAt(Math.floor(Math.random() * c.length)); }
    s += '-';
    for (i = 0; i < 3; i++) { s += c.charAt(Math.floor(Math.random() * c.length)); }
    return s;
  }

  /* ---------- shared data ---------- */
  function onErr(e) {
    var code = e && e.code;
    if (code === 'revoked' || code === 'not_granted') { S.screen = 'nodb'; ui.sheet = null; render(); }
  }
  function syncSubs() {
    var want = me.data.groups;
    want.forEach(function (gid) {
      if (subs.g[gid]) { return; }
      subs.g[gid] = db.doc('g/' + gid).onSnapshot(function (s) {
        G[gid] = s.exists ? normGroup(gid, s.data()) : null; refresh();
      }, onErr);
      subs.m[gid] = db.collection('u').where('groups', 'array-contains', gid).onSnapshot(function (s) {
        M[gid] = s.docs.map(function (d) { return normUser(gid, d.id, d.data()); }); refresh();
      }, onErr);
    });
    Object.keys(subs.g).forEach(function (gid) {
      if (want.indexOf(gid) < 0) { subs.g[gid](); subs.m[gid](); delete subs.g[gid]; delete subs.m[gid]; delete G[gid]; delete M[gid]; }
    });
  }
  var bootTimer = null;
  function onMe(snap) {
    me.data = normSelf(snap.exists ? snap.data() : null);
    if (!snap.metadata.fromCache) { me.confirmed = true; }
    if (me.confirmed && !me.seen) {
      me.seen = true; if (bootTimer) { clearTimeout(bootTimer); bootTimer = null; }
      S.screen = me.data.name ? 'groups' : 'login'; ui.slow = false;
      syncSubs(); render(); return;
    }
    syncSubs();
    if (me.seen && S.screen === 'login' && me.data.name) { S.screen = 'groups'; render(); return; }
    refresh();
  }
  /* one write at a time, built from the newest confirmed copy of my own document */
  function writeMe(mut) {
    if (!me.confirmed) { toast(t('wait')); return Promise.resolve(false); }
    if (canWrite === false) { toast(t('noWrite')); return Promise.resolve(false); }
    chain = chain.then(function () {
      var doc = clone(me.data); mut(doc);
      return db.doc('u/' + uid).set(doc).then(function () { return true; }, function (e) {
        if (e && e.code === 'invalid_argument') { canWrite = false; }
        toast(t('errWrite')); refresh(); return false;
      });
    });
    return chain;
  }
  function addGroupTo(doc, gid) { if (doc.groups.indexOf(gid) < 0) { doc.groups.push(gid); } }

  /* ---------- events ---------- */
  document.addEventListener('keydown', function (ev) {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target && ev.target.classList && ev.target.classList.contains('tap')) { ev.preventDefault(); ev.target.click(); }
  });
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]'); if (!el) { return; }
    var act = el.getAttribute('data-act'), v = el.getAttribute('data-v'), id = el.getAttribute('data-id');
    if (act === 'scrim') { if (ev.target === el) { ui.sheet = null; render(true); } return; }
    switch (act) {
      case 'lang': lang = v; try { window.localStorage.setItem(LKEY, v); } catch (e2) { /* ignore */ } render(true); break;
      case 'start': {
        var nm = cleanName(ui.nameIn);
        if (!nm) { var ne = document.getElementById('nErr'); if (ne) { ne.textContent = t('nameReq'); } break; }
        writeMe(function (d) { d.name = nm; }).then(function (ok) { if (ok) { S.screen = 'groups'; render(); } });
        break;
      }
      case 'fx': try { window.localStorage.setItem(FXKEY, v); } catch (e3) { /* ignore */ } render(true); break;
      case 'snd': try { window.localStorage.setItem(SNDKEY, v); } catch (e4) { /* ignore */ } render(true); if (v === 'on') { playFx(); } break;
      case 'logout': loggedOut = true; try { window.localStorage.setItem(OUTKEY, '1'); } catch (e7) { /* ignore */ } ui.sheet = null; render(); break;
      case 'signin': loggedOut = false; try { window.localStorage.removeItem(OUTKEY); } catch (e8) { /* ignore */ } render(); break;
      case 'demo': ui.winner = { demo: true, round: 1 }; ui.wfx = null; go('winner'); break;
      case 'member': ui.memberId = id; go('member'); break;
      case 'go': go(v); break;
      case 'open': S.gid = id; ui.day = todayKey(); go('ranking'); break;
      case 'newgroup': ui.createTab = 'create'; ui.joinErr = ''; go('create'); break;
      case 'joinfirst': ui.createTab = 'join'; ui.joinErr = ''; go('create'); break;
      case 'ctab': ui.createTab = v; ui.joinErr = ''; render(true); break;
      case 'cdays': ui.cDays = +v; render(true); break;
      case 'copy': {
        var done = function () { toast(t('copied') + ': ' + id); };
        try { navigator.clipboard.writeText(id).then(done, function () { toast(t('invite') + ': ' + id); }); } catch (e3) { toast(t('invite') + ': ' + id); }
        break;
      }
      case 'create': {
        if (ui.busy) { break; }
        if (!me.confirmed) { toast(t('wait')); break; }
        if (canWrite === false) { toast(t('noWrite')); break; }
        ui.busy = true;
        (async function () {
          try {
            var code = '', tries = 0;
            while (tries < 6) {
              var c = genCode(), s = await db.doc('g/' + c).get();
              if (!s.exists) { code = c; break; }
              tries += 1;
            }
            if (!code) { toast(t('errWrite')); return; }
            var gdoc = { name: ui.cName.trim().slice(0, 28) || t('defName'), prize: ui.cPrize.trim().slice(0, 32) || t('defPrize'), days: ui.cDays, start: todayKey(), owner: uid, created: Date.now() };
            await db.doc('g/' + code).set(gdoc);
            var ok = await writeMe(function (d) { addGroupTo(d, code); });
            if (ok) { S.gid = code; ui.cName = ''; ui.cPrize = ''; ui.day = todayKey(); G[code] = normGroup(code, gdoc); go('ranking'); toast(t('invite') + ': ' + code); }
          } catch (e4) { toast(t('errWrite')); } finally { ui.busy = false; }
        })();
        break;
      }
      case 'join': {
        if (ui.busy) { break; }
        var jc = ui.joinCode.trim().toUpperCase();
        var jerr = function (k) { ui.joinErr = k; var je = document.getElementById('jErr'); if (je) { je.textContent = t(k); } };
        if (!RE_CODE.test(jc)) { jerr('joinErr'); break; }
        if (me.data.groups.indexOf(jc) >= 0) { jerr('joinDup'); break; }
        if (!me.confirmed) { toast(t('wait')); break; }
        ui.busy = true;
        (async function () {
          try {
            var gs = await db.doc('g/' + jc).get();
            var gg = gs.exists ? normGroup(jc, gs.data()) : null;
            if (!gg) { jerr('joinErr'); return; }
            var ok2 = await writeMe(function (d) { addGroupTo(d, jc); });
            if (ok2) { G[jc] = gg; S.gid = jc; ui.joinCode = ''; ui.joinErr = ''; ui.day = todayKey(); go('ranking'); }
          } catch (e5) { toast(t('errWrite')); } finally { ui.busy = false; }
        })();
        break;
      }
      case 'addtime': ui.err = ''; ui.day = todayKey(); go('add'); break;
      case 'day': ui.day = v; ui.err = ''; render(true); break;
      case 'savetime': {
        var gg2 = curG(), dd = toMin(ui.endT) - toMin(ui.startT);
        if (!gg2) { break; }
        if (!(dd > 0)) { ui.err = 'errOrder'; var er = document.getElementById('terr'); if (er) { er.textContent = t('errOrder'); } break; }
        var s1 = toMin(ui.startT), e1 = toMin(ui.endT);
        var clash = myItems(gg2.id).some(function (x) { return x.d === ui.day && s1 < toMin(x.e) && e1 > toMin(x.s); });
        if (clash) { ui.err = 'errOverlap'; var eo = document.getElementById('terr'); if (eo) { eo.textContent = t('errOverlap'); } break; }
        var item = { i: newId(), d: ui.day, s: ui.startT, e: ui.endT }, gid2 = gg2.id, keepFrom = (curRound(gg2) - 3) * gg2.days;
        writeMe(function (d) {
          var list = (d.e[gid2] || []).filter(function (x) { return dayIdx(gg2, x.d) >= keepFrom; });
          list.push(item); d.e[gid2] = list;
        }).then(function (ok) { if (ok) { ui.err = ''; render(true); toast(t('saved') + ': ' + fd(dd)); } });
        break;
      }
      case 'del': {
        var gid3 = S.gid;
        writeMe(function (d) { d.e[gid3] = (d.e[gid3] || []).filter(function (x) { return x.i !== id; }); }).then(function (ok) { if (ok) { render(true); } });
        break;
      }
      case 'prev': { var gp = curG(); if (gp) { ui.winner = { gid: gp.id, round: curRound(gp) - 1 }; ui.wfx = null; go('winner'); } break; }
      case 'sheet': ui.sheet = v || null; render(true); break;
      case 'savename': {
        var ni = document.getElementById('nameIn'), nv = cleanName(ni ? ni.value : '');
        if (!nv) { break; }
        ui.sheet = null;
        writeMe(function (d) { d.name = nv; }).then(function () { render(true); });
        break;
      }
      case 'leave': {
        ui.sheet = null;
        writeMe(function (d) { d.groups = d.groups.filter(function (x) { return x !== id; }); delete d.e[id]; }).then(function (ok) {
          if (ok) { if (S.gid === id) { S.gid = null; } render(true); toast(t('left')); }
        });
        break;
      }
      default: break;
    }
  });
  document.addEventListener('input', function (ev) {
    var el = ev.target, f = el.getAttribute && el.getAttribute('data-field'); if (!f) { return; }
    ui[f] = f === 'joinCode' ? el.value.toUpperCase() : el.value;
    if (f === 'joinCode') { el.value = ui.joinCode; ui.joinErr = ''; var je = document.getElementById('jErr'); if (je) { je.textContent = ''; } }
    if (f === 'startT' || f === 'endT') {
      var du = document.getElementById('dur'); if (du) { du.textContent = durText(); }
      ui.err = ''; var te = document.getElementById('terr'); if (te) { te.textContent = ''; }
    }
    if (f === 'nameIn') { var ne2 = document.getElementById('nErr'); if (ne2) { ne2.textContent = ''; } }
  });

  /* ---------- start ---------- */
  render();
  bootTimer = setTimeout(function () { ui.slow = true; if (S.screen === 'boot') { render(true); } }, 10000);
  setInterval(refresh, 60000);
  (async function () {
    try {
      var cl = window.claude;
      if (!cl || !cl.use) { throw new Error('no runtime'); }
      var usr = await cl.use('user');
      db = await cl.use('db');
      if (!db || !usr) { throw new Error('no db'); }
      uid = await usr.id();
      if (!uid) { throw new Error('no id'); }
      try { canWrite = await usr.can('data.write'); } catch (e6) { canWrite = null; }
      subs.self = db.doc('u/' + uid).onSnapshot(onMe, onErr);
    } catch (e7) {
      if (bootTimer) { clearTimeout(bootTimer); bootTimer = null; }
      S.screen = 'nodb'; render();
    }
  })();
})();
