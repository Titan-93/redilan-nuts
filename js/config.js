/* =========================================================================
   CONFIG.JS  —  ڕێکخستنی گشتی فرۆشگا (Store Settings)
   =========================================================================
   ئەم فایلە هەموو زانیاریە گشتییەکانی فرۆشگاکەت لەخۆ دەگرێت.
   This file holds all the general information about your store.
   You only need to edit the values inside quotes " " below.
   ========================================================================= */

// ==========================================
// WEBSITE CONTACT INFORMATION
// Update WhatsApp number and contact details here.
// ==========================================
const STORE_CONFIG = {

  // ---- ناوی فرۆشگا / Store name (shown in the header & footer) ----------
  storeName: "چەرەساتی رێ دیلان",

  // ----ووەسفی کورت / Short tagline shown under the store name in hero ----
  tagline: "تامی ڕەسەن، کوالێتی بەرز",

  /* -----------------------------------------------------------------------
     ژمارەی واتساپ  —  WhatsApp Number
     -----------------------------------------------------------------------
     بۆ گۆڕینی ژمارە: تەنها ژمارەکە بگۆڕە. کۆدی وڵات لەگەڵ بنووسە بەبێ (+) و
     بەبێ سفر لە سەرەتا.  نموونە: عێراق = 964  و دواتر ژمارەکەت بەبێ سفری
     یەکەم. ئەگەر ژمارەکەت 0750 123 4567 بێت، دەبێت بنووسیت: 9647501234567

     To change the number: keep the country code (no + and no leading 0),
     then the rest of the phone number.
     Example: if your number is 0750 123 4567 in Iraq, write: 9647501234567
     ----------------------------------------------------------------------- */
  whatsappNumber: "9647505268166",

  // ---- ژمارەی تەلەفۆن کە لەسەر پەیجی پەیوەندی نیشان دەدرێت ---------------
  phoneDisplay: "0750 526 8166",

  // ---- ناونیشانی فرۆشگا / Store address -----------------------------------
  address: "هەولێر، کوردستان - عێراق",

  // ---- بەستەری نەخشە (Google Maps embed link, optional) -------------------
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1564.218017730276!2d44.01351558625979!3d36.188299290040256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x400723cd7f7848e5%3A0x8bac6b3768604db2!2zUmVkaWxhbiBudXRzINqG25XYsduV2LPYp9iq24wg2LHbjiDYr9uM2YTYp9mG!5e0!3m2!1sen!2siq!4v1783586807414!5m2!1sen!2siq",

  // ---- بەستەری فەیسبووک، ئینستاگرام و تیک‌تۆک / Social links ---------------
  facebookUrl: "https://www.facebook.com/share/1QxvyiN1ip/",
  instagramUrl: "https://www.instagram.com/redilan.nuts?igsh=MWN5YTZtZGRjZzJ4aA==",
  tiktokUrl: "https://vt.tiktok.com/ZSCETNQpB/",

  /* -----------------------------------------------------------------------
     TODO: SITE_URL — بەستەری تەواوی ماڵپەڕ دوای بڵاوکردنەوە (بۆ SEO/OG tags)
     TODO: SITE_URL — the site's live URL once deployed (used for canonical
     links and Open Graph tags). Update this the moment the domain is live.
     ----------------------------------------------------------------------- */
  siteUrl: "https://titan-93.github.io/redilan-nuts",

  /* -----------------------------------------------------------------------
     PORTFOLIO_URL — لینکی پۆرتفۆلیۆی گەشەپێدەر (Titan-93Dev)، لە فووتەری
     هەر سێ پەڕەکە بەکاردێت.
     PORTFOLIO_URL — the developer's (Titan-93Dev) portfolio link, used in
     the footer credit on all three pages.
     ----------------------------------------------------------------------- */
  portfolioUrl: "https://titan-93.github.io/portfolios/",

  /* -----------------------------------------------------------------------
     کێشەکان / WEIGHT OPTIONS
     -----------------------------------------------------------------------
     ئەم لیستە هەڵبژاردنەکانی کێش دیاری دەکات کە لەسەر هەر کارتێکی بەرهەم
     دەردەکەون. نرخی هەر بەرهەمێک لە products-data.js هەمیشە نرخی "1 کیلۆ"یە،
     نرخی 250 گرام و 500 گرام خۆکارانە لەسەری ئەژمار دەکرێن.

     بۆ زیادکردنی هەڵبژاردنێکی نوێ (بۆ نموونە 100 گرام): هێڵێکی نوێ زیاد بکە.
     "grams" دەبێت ژمارە بێت، "label" دەقی تەواو (بۆ سەبەتە و واتساپ)،
     "shortLabel" دەقی کورت (بۆ دوگمەکە خۆی).

     This list controls the weight options shown on every product card.
     Every product's "price" in products-data.js is always the 1kg price;
     250g/500g prices are calculated from it automatically.

     To add a new option (e.g. 100g): add a new line below.
     "grams" must be a number, "label" is the full text (used in the cart
     and WhatsApp message), "shortLabel" is the compact text on the button.
     ----------------------------------------------------------------------- */
  weightOptions: [
    { grams: 250,  label: "250 گرام", shortLabel: "250 گ" },
    { grams: 500,  label: "500 گرام", shortLabel: "500 گ" },
    { grams: 1000, label: "1 کیلۆ",   shortLabel: "1 کگ" }
  ],

  // ---- کێشی بنەڕەت کە خۆکارانە هەڵبژێردراوە / Default pre-selected weight --
  defaultWeightGrams: 1000,

  /* -----------------------------------------------------------------------
     پارە / Currency label shown after every price
     ----------------------------------------------------------------------- */
  currencyLabel: "دینار",

  /* -----------------------------------------------------------------------
     پۆلەکان / CATEGORIES
     -----------------------------------------------------------------------
     بۆ گۆڕینی ناوی پۆلێک: تەنها نرخی "label" بگۆڕە.
     بۆ زیادکردنی پۆلی نوێ: هێڵێکی نوێ لە شێوەی خوارەوە زیاد بکە و "key"ـی
     نوێ و ناوی تایبەت پێی بدە، پاشان لە فایلی products-data.js بەرهەمی ئەو
     پۆلە زیاد بکە.
     بۆ سڕینەوەی پۆلێک: هێڵەکەی بسڕەوە (دڵنیابەرەوە هیچ بەرهەمێک ئەو
     پۆلەی بەکارنەهێناوە).

     To rename a category: change only the "label" value.
     To add a category: copy a line below, give it a new unique "key" and a
     "label", then add products with that same key in products-data.js.
     To delete a category: remove its line (make sure no product still
     uses that key).
     بۆ گۆڕینی وێنەی پۆلێک: تەنها ڕێچکەی "image" بگۆڕە بۆ وێنەیەکی تر لە
     بوخچەی images/products. "icon" وەک هەڵگری جێگرەوە دەمێنێتەوە ئەگەر
     وێنەکە بار نەبوو.

     To change a category's picture: just change the "image" path to
     another photo inside images/products. "icon" stays as a fallback
     emoji in case the image fails to load.
     ----------------------------------------------------------------------- */
  categories: [
    { key: "pistachio",  label: "فستق",           icon: "🥜", image: "images/products/pistachios/فستقی-ئەکبەری.png" },
    { key: "raisins",    label: "کشمیش",           icon: "🍇", image: "images/products/raisins/کشمیشی-زەرد.png" },
    { key: "seeds",      label: "تۆو",             icon: "🌻", image: "images/products/seeds/تۆی-گوڵەبەرۆژە.png" },
    { key: "sumac",      label: "سماق",            icon: "🌿", image: "images/products/sumacs/سماقی-وردکراو.png" },
    { key: "mixed",      label: "چەرەسی تێکەلاو",   icon: "🥣", image: "images/products/mixeds/چەرەساتی-دەرەجە-یەک.png" },
    { key: "cashew",     label: "گازۆ",            icon: "🌰", image: "images/products/cashews/گازۆی-خاو.png" },
    { key: "almond",     label: "بادەم",           icon: "🫘", image: "images/products/almonds/باوی-خۆمالی-خاو.png" },
    { key: "walnut",     label: "گوێز",            icon: "🥥", image: "images/products/walnuts/گوێزی-شیلی-دەرەجە-١.jpg" },
    { key: "chickpeas",  label: "نۆک",             icon: "🫛", image: "images/products/chickpeas/نۆکی-خۆمالی.png" },
    { key: "dryfruit",        label: "میوەی وشکراو",     icon: "🍑", image: "images/products/dryfruit/قەیسی-ئێرانی.png" },
    { key: "qazwan",        label: "قەزوان",     icon: "🌾", image: "images/products/qazwan/قەزوانی-درشت.png" },
    { key: "sisi",        label: "ناوکە کەنگر",     icon: "🫛", image: "images/products/sisi/سیسی.png" }
  ],

  /* -----------------------------------------------------------------------
     پرسیارە دووبارەکان / FAQ
     -----------------------------------------------------------------------
     بۆ زیادکردنی پرسیارێکی نوێ: بلۆکێکی { q, a } زیاد بکە.
     To add a new question: add a new { q, a } block below.
     ----------------------------------------------------------------------- */
  faq: [
    { q: "چۆن داواکاری دەکەم؟", a: "بەرهەمەکانی دڵخوازت هەڵبژێرە، کێشی گونجاو دیاری بکە و زیادی بکە بۆ سەبەتە. پاشان لە سەبەتەکەوە داواکاریەکەت ڕاستەوخۆ بە یەک کلیک دەنێردرێت بۆ واتساپمان." },
    { q: "کەمترین بڕی داواکاری چەندە؟", a: "هیچ کەمترین بڕێک نییە — دەتوانیت لە 250 گرامەوە داواکاری بکەیت." },
    { q: "گەیاندن بۆ هەموو هەولێر دەکرێت؟", a: "بەڵێ، گەیاندن بۆ هەموو ناوچەکانی هەولێر دەکرێت. نرخی گەیاندن و کاتی گەیشتن لە ڕێگەی واتساپ دڵنیا دەکرێتەوە دوای ناردنی داواکاریەکەت." },
    { q: "دەتوانم پارە بدەم لەکاتی گەیشتنی داواکاریەکە؟", a: "بەڵێ، پارەدان لەکاتی وەرگرتنی داواکاریەکە (Cash on Delivery) بەردەستە." },
    { q: "ئایا بەرهەمەکان تازەن؟", a: "بەڵێ، هەموو بەرهەمەکانمان بەردەوام تازە دەکرێنەوە و بە کوالێتی بەرز هەڵدەبژێردرێن." }
  ]
};
