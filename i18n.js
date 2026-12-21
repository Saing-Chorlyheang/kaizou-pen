// Kaizou Pen — language layer (Khmer default, English second).
//
// Static markup:  data-i18n="key"        → innerHTML
//                 data-i18n-ph="key"     → placeholder
//                 data-i18n-title="key"  → title + aria-label
// English for static markup is whatever is already in index.html, captured on
// first apply, so only Khmer needs to live here.
// Admin-editable text ([data-edit-key]) is handled in script.js using EDIT_KM
// below plus optional "km:<key>" overrides saved in site_content.
// Strings built in JS go through I18N.t(key, vars), which needs both languages.
(function () {
  const STORAGE_KEY = 'kz-lang';
  const LANGS = ['km', 'en'];
  const KM_MONTHS = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'];

  // ---------- Static markup (Khmer only) ----------
  const STATIC_KM = {
    'nav.track': 'តាមដាន',
    'nav.trackTitle': 'តាមដានការបញ្ជាទិញ',
    'nav.cart': 'កន្ត្រក',
    'nav.themeTitle': 'ប្តូរពន្លឺ / ងងឹត',
    'hero.title.mid': 'សម្រាប់ការ',
    'marquee.balanced': 'មានតុល្យភាព ⚡',
    'marquee.modded': 'កែច្នៃពិសេស',
    'marquee.weight': 'ថ្លឹងទម្ងន់ ⚡',
    'marquee.friction': 'កាន់មិនរអិល',
    'marquee.built': 'សម្រាប់អ្នកបង្វិលប៊ិច ⚡',
    'shop.sortLabel': 'តម្រៀបតាមតម្លៃ',
    'shop.sortDefault': 'លំនាំដើម',
    'shop.sortLow': '↑ ទាប',
    'shop.sortHigh': '↓ ខ្ពស់',
    'shop.sortDefaultTitle': 'លំដាប់លំនាំដើម',
    'shop.sortLowTitle': 'តម្លៃ៖ ពីទាបទៅខ្ពស់',
    'shop.sortHighTitle': 'តម្លៃ៖ ពីខ្ពស់ទៅទាប',
    'footer.follow': 'តាមដានយើង',
    'footer.channel': 'ឆានែល',
    'footer.group': 'ក្រុម',
    'pdp.add': 'ដាក់ក្នុងកន្ត្រក',
    'co.title': 'បញ្ចប់ការបញ្ជាទិញ',
    'co.info': 'ព័ត៌មានរបស់អ្នក',
    'co.name': 'ឈ្មោះពេញ *',
    'co.contact': 'លេខទូរស័ព្ទ ឬ Telegram *',
    'co.contactPh': '+855 12 345 678  ឬ  @username',
    'co.address': 'អាសយដ្ឋានដឹកជញ្ជូន *',
    'co.addressPh': 'ផ្ទះលេខ ផ្លូវ សង្កាត់ ខណ្ឌ ក្រុង/ខេត្ត',
    'co.shipping': 'ការដឹកជញ្ជូន',
    'co.ship.vb': 'រហ័ស · ទូទាំងប្រទេស · $2 ថេរ',
    'co.ship.jt': '2–3 ថ្ងៃ · ដល់មាត់ទ្វារ · $2 ថេរ',
    'co.ship.grab': 'ដឹកជញ្ជូនតាម Grab',
    'co.ship.local': 'តែភ្នំពេញប៉ុណ្ណោះ · តម្លៃអាស្រ័យលើទីតាំង',
    'co.ship.direct': 'អ្នកលក់ដឹកជូនផ្ទាល់',
    'co.ship.other': 'ផ្សេងទៀត',
    'co.ship.otherNote': 'បញ្ជាក់ក្រុមហ៊ុនដឹកជញ្ជូន',
    'co.carrier': 'ឈ្មោះក្រុមហ៊ុនដឹកជញ្ជូន *',
    'co.carrierPh': 'ឧ. Kerry Express, Cambodia Post…',
    'co.notes': 'កំណត់ចំណាំ (មិនចាំបាច់)',
    'co.notesPh': 'មានអ្វីដែលយើងគួរដឹងទេ?',
    'co.back': 'ត្រឡប់ទៅកន្ត្រក',
    'co.submit': 'បញ្ជាទិញ',
    'cart.title': 'កន្ត្រករបស់អ្នក',
    'cart.total': 'សរុប',
    'cart.checkout': 'ទូទាត់ប្រាក់',
    'pay.title': 'បញ្ចប់ការបង់ប្រាក់',
    'pay.via': 'តាមរយៈ ABA PayWay',
    'pay.scan': 'ស្កេនដោយកម្មវិធី <strong>ABA Mobile</strong> ដើម្បីបង់ប្រាក់',
    'pay.link': 'បើកតំណ ABA PayWay',
    'pay.after': 'បន្ទាប់ពីបង់ប្រាក់',
    'pay.uploadHint': 'សូមបង្ហោះរូបថតអេក្រង់នៃការបង់ប្រាក់ ជាភស្តុតាង',
    'pay.choose': 'ជ្រើសរើសរូបថតអេក្រង់',
    'pay.submit': 'ផ្ញើភស្តុតាងនៃការបង់ប្រាក់',
    'track.title': 'តាមដានការបញ្ជាទិញ',
    'track.sub': 'បញ្ចូលលេខទូរស័ព្ទ / Telegram ដើម្បីស្វែងរកការបញ្ជាទិញរបស់អ្នក',
    'track.ph': 'ឧ. +855 12 345 678 ឬ @username',
    'track.search': 'ស្វែងរក',
  };

  // ---------- Admin-editable text (Khmer base; DB "km:<key>" wins over this) ----------
  const EDIT_KM = {
    'nav.link.shop': 'ហាង',
    'nav.link.tricks': 'ក្បាច់',
    'nav.link.about': 'អំពីយើង',
    'hero.badge': 'ផលិតផលថ្មី — 2026',
    'hero.title.line1': 'រចនាឡើង',
    'hero.title.accent': 'បង្វិល។',
    'hero.sub': 'ប៊ិចកែច្នៃដោយដៃ ថ្លឹងទម្ងន់ និងតុល្យភាពយ៉ាងល្អិតល្អន់។ Kaizou Pen ផលិតប៊ិចដែលអ្នកបង្វិលប៊ិចពិតជាចង់បាន — មិនមែនប៊ិចសម្រាប់ការិយាល័យទេ។',
    'hero.cta.primary': 'ទិញប៊ិច',
    'hero.cta.ghost': 'របៀបបង្វិល',
    'hero.stat1.label': 'ប៊ិចបានលក់ចេញ',
    'hero.stat2.label': 'ប្រទេស',
    'hero.stat3.label': 'ការវាយតម្លៃមធ្យម',
    'shop.tag': '/ ផលិតផល',
    'shop.title': 'ប៊ិចទាំងអស់របស់យើង។',
    'shop.sub': 'ប៊ិចកែច្នៃនីមួយៗ ត្រូវបានកែសម្រួលសម្រាប់ស្ទីលបង្វិលខុសៗគ្នា។ ជ្រើសរើសមួយដែលត្រូវនឹងអ្នក។',
    'tricks.tag': '/ ក្បាច់',
    'tricks.title': 'តើអ្នកអាចធ្វើអ្វីបានខ្លះ?',
    'tricks.card1.desc': 'ក្បាច់ដំបូងដែលគ្រប់គ្នារៀន។ ជាមួយ KZ-01 អ្នកនឹងធ្វើបានក្នុងរយៈពេលប៉ុន្មានថ្ងៃ មិនមែនប៉ុន្មានសប្តាហ៍ទេ។',
    'tricks.card2.desc': 'ល្បឿនសុទ្ធសាធ។ ប៊ិចធ្ងន់ជាងគេរបស់យើង KZ-Heavy ត្រូវបានផលិតឡើងសម្រាប់ក្បាច់នេះ។',
    'tricks.card3.desc': 'ការបង្វិលដ៏ទាក់ទាញភ្នែក។ ប៊ិចដៃកាន់រលោងដូចជា KZ-Sleek ធ្វើឲ្យវាមើលទៅងាយស្រួល។',
    'tricks.card4.desc': 'បង្វិលជាប់ៗគ្នាក្នុងល្បឿនពេញ។ អ្នកត្រូវការប៊ិចដែលមានតុល្យភាព — គឺប៊ិចនេះហើយ។',
    'about.tag': '/ អំពីយើង',
    'about.title': 'ផលិតដោយអ្នកបង្វិលប៊ិច។ មិនមែនដោយម៉ាកសម្ភារៈការិយាល័យទេ។',
    'about.p1': 'Kaizou បានចាប់ផ្តើមនៅឆ្នាំ 2021 នៅកម្ពុជា។ យើងធុញទ្រាន់នឹងការកាត់កែប៊ិច Hi-Tec C និង Dr. Grip ដើម្បីតែបានប៊ិចមួយដែលបង្វិលបានល្អ។ ដូច្នេះ យើងក៏សម្រេចចិត្តផលិតដោយខ្លួនឯង។',
    'about.cta': 'ស្វែងរកប៊ិចរបស់អ្នក',
    'about.stat1.label': 'បង្កើតឡើងនៅកម្ពុជា',
    'about.stat2.label': 'សាកល្បងដោយដៃ មុនពេលដឹកជញ្ជូន',
    'about.stat3.num': '30 ថ្ងៃ',
    'about.stat3.label': 'ប្តូរយកវិញ ដោយគ្មានសំណួរ',
    'footer.tag': 'រចនាឡើងសម្រាប់ការបង្វិល។',
    'footer.col1.heading': 'ហាង',
    'footer.col1.link1': 'ប៊ិចទាំងអស់',
    'footer.col1.link2': 'លក់ដាច់ជាងគេ',
    'footer.col1.link3': 'កម្រិតខ្ពស់',
    'footer.col2.heading': 'ស្វែងយល់',
    'footer.col2.link2': 'ក្បាច់',
    'footer.col2.link3': 'អំពីយើង',
    'footer.col3.heading': 'ទំនាក់ទំនង',
    'footer.copyright': '© 2026 Kaizou Pen Co. — ផលិតនៅកម្ពុជា។',
  };

  // ---------- Strings built in JS ----------
  const STR = {
    en: {
      'doc.title': 'Kaizou Pen — Engineered for the Spin',
      'shop.loading': 'Loading pens…',
      'shop.loadError': "Couldn't load products. Check console.",
      'shop.empty': 'No pens yet. <a href="admin.html" style="color:var(--accent)">Add some in admin</a>.',
      'shop.count': n => `${n} pen${n !== 1 ? 's' : ''}`,
      'shop.add': 'Add',
      'shop.added': 'Added',
      'cart.empty': 'Your cart is empty.<br/>Pick a pen — they spin themselves.',
      'pdp.defaultDesc': 'A balanced, modded spinning pen — hand-tested before shipping.',
      'sum.shipping': 'Shipping',
      'sum.tbd': 'TBD · varies by location',
      'sum.products': 'Products',
      'sum.total': 'Total',
      'sum.plusShipping': ' + shipping',
      'ship.availOk': '✓ Available now · Weekdays from 5:30 PM, Saturday & Sunday anytime · Phnom Penh area only · Shipping fee depends on your location.',
      'ship.availWarn': '⚠ Not available right now · Available weekdays from 5:30 PM, Saturday & Sunday anytime · Phnom Penh area only · Shipping fee depends on your location.',
      'co.errName': 'Please enter your name.',
      'co.errContact': 'Phone or Telegram is required.',
      'co.errAddress': 'Delivery address is required.',
      'co.errShip': 'Pick a shipping option.',
      'co.errCarrier': 'Please specify the carrier name.',
      'co.placing': 'Placing order…',
      'co.submit': 'Place order',
      'co.failed': m => `Order failed: ${m}`,
      'pay.amount': a => `Amount: $${a} · ABA PayWay`,
      'pay.choose': 'Choose screenshot',
      'pay.errChoose': 'Please choose your payment screenshot.',
      'pay.uploading': 'Uploading…',
      'pay.submit': 'Submit payment proof',
      'pay.failed': m => `Upload failed: ${m}`,
      'status.awaiting_payment': 'Payment sent',
      'status.confirmed': 'Payment confirmed',
      'status.shipped': 'On the way',
      'status.delivered': 'Delivered',
      'status.cancelled': 'Cancelled',
      'msg.awaiting_payment': "We've received your order. Payment proof is under review.",
      'msg.confirmed': "Payment confirmed! We're preparing your pen.",
      'msg.shipped': 'Your pen is on the way! Check your contact for tracking info.',
      'msg.delivered': 'Delivered! Enjoy your pen. 🖊',
      'msg.cancelled': 'This order has been cancelled. Contact us for help.',
      'track.order': id => `Order #${id}`,
      'track.total': 'Total:',
      'track.inclShipping': f => ` (incl. $${f} shipping)`,
      'track.searching': 'Searching…',
      'track.search': 'Search',
      'track.notConfigured': 'Supabase not configured.',
      'track.fetchError': 'Could not fetch orders. Try again.',
      'track.none': 'No orders found for that phone / Telegram. Check the number and try again.',
      'track.errEmpty': 'Please enter your phone or Telegram username.',
      'date.fmt': d => d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
    },
    km: {
      'doc.title': 'Kaizou Pen — រចនាឡើងសម្រាប់ការបង្វិល',
      'shop.loading': 'កំពុងផ្ទុកប៊ិច…',
      'shop.loadError': 'មិនអាចផ្ទុកផលិតផលបានទេ។ សូមព្យាយាមម្តងទៀត។',
      'shop.empty': 'មិនទាន់មានប៊ិចនៅឡើយទេ។',
      'shop.count': n => `ប៊ិច ${n} ដើម`,
      'shop.add': 'បន្ថែម',
      'shop.added': 'បានបន្ថែម',
      'cart.empty': 'កន្ត្រករបស់អ្នកនៅទទេ។<br/>ជ្រើសរើសប៊ិចមួយដើម — វានឹងបង្វិលដោយខ្លួនឯង។',
      'pdp.defaultDesc': 'ប៊ិចបង្វិលកែច្នៃ ដែលមានតុល្យភាពល្អ — សាកល្បងដោយដៃមុនពេលដឹកជញ្ជូន។',
      'sum.shipping': 'ថ្លៃដឹកជញ្ជូន',
      'sum.tbd': 'មិនទាន់កំណត់ · អាស្រ័យលើទីតាំង',
      'sum.products': 'ផលិតផល',
      'sum.total': 'សរុប',
      'sum.plusShipping': ' + ថ្លៃដឹកជញ្ជូន',
      'ship.availOk': '✓ អាចដឹកជូនបានឥឡូវនេះ · ថ្ងៃធ្វើការចាប់ពីម៉ោង 5:30 ល្ងាច ថ្ងៃសៅរ៍ និងអាទិត្យ គ្រប់ពេល · តែតំបន់ភ្នំពេញប៉ុណ្ណោះ · ថ្លៃដឹកជញ្ជូនអាស្រ័យលើទីតាំងរបស់អ្នក។',
      'ship.availWarn': '⚠ មិនអាចដឹកជូនបាននៅពេលនេះទេ · អាចដឹកជូនបាននៅថ្ងៃធ្វើការចាប់ពីម៉ោង 5:30 ល្ងាច ថ្ងៃសៅរ៍ និងអាទិត្យ គ្រប់ពេល · តែតំបន់ភ្នំពេញប៉ុណ្ណោះ · ថ្លៃដឹកជញ្ជូនអាស្រ័យលើទីតាំងរបស់អ្នក។',
      'co.errName': 'សូមបញ្ចូលឈ្មោះរបស់អ្នក។',
      'co.errContact': 'សូមបញ្ចូលលេខទូរស័ព្ទ ឬ Telegram។',
      'co.errAddress': 'សូមបញ្ចូលអាសយដ្ឋានដឹកជញ្ជូន។',
      'co.errShip': 'សូមជ្រើសរើសវិធីដឹកជញ្ជូន។',
      'co.errCarrier': 'សូមបញ្ជាក់ឈ្មោះក្រុមហ៊ុនដឹកជញ្ជូន។',
      'co.placing': 'កំពុងបញ្ជាទិញ…',
      'co.submit': 'បញ្ជាទិញ',
      'co.failed': m => `ការបញ្ជាទិញមិនបានសម្រេច៖ ${m}`,
      'pay.amount': a => `ចំនួនទឹកប្រាក់៖ $${a} · ABA PayWay`,
      'pay.choose': 'ជ្រើសរើសរូបថតអេក្រង់',
      'pay.errChoose': 'សូមជ្រើសរើសរូបថតអេក្រង់នៃការបង់ប្រាក់។',
      'pay.uploading': 'កំពុងបង្ហោះ…',
      'pay.submit': 'ផ្ញើភស្តុតាងនៃការបង់ប្រាក់',
      'pay.failed': m => `ការបង្ហោះមិនបានសម្រេច៖ ${m}`,
      'status.awaiting_payment': 'បានផ្ញើការបង់ប្រាក់',
      'status.confirmed': 'បានបញ្ជាក់ការបង់ប្រាក់',
      'status.shipped': 'កំពុងដឹកជញ្ជូន',
      'status.delivered': 'បានទទួល',
      'status.cancelled': 'បានលុបចោល',
      'msg.awaiting_payment': 'យើងបានទទួលការបញ្ជាទិញរបស់អ្នកហើយ។ កំពុងពិនិត្យភស្តុតាងនៃការបង់ប្រាក់។',
      'msg.confirmed': 'បានបញ្ជាក់ការបង់ប្រាក់! យើងកំពុងរៀបចំប៊ិចរបស់អ្នក។',
      'msg.shipped': 'ប៊ិចរបស់អ្នកកំពុងធ្វើដំណើរ! សូមពិនិត្យទំនាក់ទំនងរបស់អ្នក សម្រាប់ព័ត៌មានតាមដាន។',
      'msg.delivered': 'បានទទួលហើយ! សូមរីករាយជាមួយប៊ិចរបស់អ្នក។ 🖊',
      'msg.cancelled': 'ការបញ្ជាទិញនេះត្រូវបានលុបចោល។ សូមទាក់ទងយើងសម្រាប់ជំនួយ។',
      'track.order': id => `ការបញ្ជាទិញ #${id}`,
      'track.total': 'សរុប៖',
      'track.inclShipping': f => ` (រួមទាំងថ្លៃដឹក $${f})`,
      'track.searching': 'កំពុងស្វែងរក…',
      'track.search': 'ស្វែងរក',
      'track.notConfigured': 'Supabase មិនទាន់បានកំណត់។',
      'track.fetchError': 'មិនអាចទាញយកការបញ្ជាទិញបានទេ។ សូមព្យាយាមម្តងទៀត។',
      'track.none': 'រកមិនឃើញការបញ្ជាទិញសម្រាប់លេខទូរស័ព្ទ / Telegram នេះទេ។ សូមពិនិត្យលេខ ហើយព្យាយាមម្តងទៀត។',
      'track.errEmpty': 'សូមបញ្ចូលលេខទូរស័ព្ទ ឬឈ្មោះ Telegram របស់អ្នក។',
      'date.fmt': d => `${d.getDate()} ${KM_MONTHS[d.getMonth()]} ${d.getFullYear()}`,
    },
  };

  function readLang() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return LANGS.includes(v) ? v : 'km';
    } catch (_) { return 'km'; }
  }

  let lang = readLang();
  document.documentElement.lang = lang;

  function t(key, ...args) {
    let v = STR[lang][key];
    if (v === undefined) v = STR.en[key];
    if (v === undefined) return key;
    return typeof v === 'function' ? v(...args) : v;
  }

  // Original English is captured the first time an element is touched.
  const ORIG = new WeakMap();
  function orig(el, attr) {
    let o = ORIG.get(el);
    if (!o) { o = {}; ORIG.set(el, o); }
    if (!(attr in o)) o[attr] = attr === 'html' ? el.innerHTML : el.getAttribute(attr);
    return o[attr];
  }

  function applyStatic(root = document) {
    const km = lang === 'km';
    root.querySelectorAll('[data-i18n]').forEach(el => {
      const en = orig(el, 'html');
      el.innerHTML = km && STATIC_KM[el.dataset.i18n] !== undefined ? STATIC_KM[el.dataset.i18n] : en;
    });
    root.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const en = orig(el, 'placeholder');
      el.setAttribute('placeholder', km && STATIC_KM[el.dataset.i18nPh] !== undefined ? STATIC_KM[el.dataset.i18nPh] : en);
    });
    root.querySelectorAll('[data-i18n-title]').forEach(el => {
      const en = orig(el, 'title');
      const v = km && STATIC_KM[el.dataset.i18nTitle] !== undefined ? STATIC_KM[el.dataset.i18nTitle] : en;
      el.setAttribute('title', v);
      el.setAttribute('aria-label', v);
    });
    document.title = t('doc.title');
    document.querySelectorAll('.lang-btn').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    document.documentElement.lang = lang;
    applyStatic();
    document.dispatchEvent(new CustomEvent('kz:langchange', { detail: { lang } }));
  }

  window.I18N = {
    get lang() { return lang; },
    t,
    setLang,
    applyStatic,
    editKm: EDIT_KM,
  };

  function init() {
    applyStatic();
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.addEventListener('click', () => setLang(b.dataset.lang));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
