// ==========================================
// LANGUAGE MANAGEMENT
// Edit English, Kurdish Sorani, and Arabic translations here.
// ==========================================
// TEXT rows:    ["Kurdish", "English", "Arabic"]
// The Kurdish column is also the lookup key: it must match the text in the
// HTML / config.js exactly. If you change Kurdish there, change it here too.
const TEXT = [
  ["چەرەساتی رێ دیلان | فستق، گوێز و بەروبووی وشکی تازە", "REDILAN NUTS | Fresh pistachios, walnuts and dried fruit", "مكسرات ري ديلان | فستق وجوز وفواكه مجففة طازجة"],
  ["باشترین فستق، کاجو، بادام، گوێز و بەروبووی وشک بە کوالێتی بەرز و نرخی گونجاو — داواکاریت بنێرە ڕاستەوخۆ بۆ واتساپ.", "Top-quality pistachios, cashews, almonds, walnuts and dried fruit at fair prices. Order directly on WhatsApp.", "أجود الفستق والكاجو واللوز والجوز والفواكه المجففة بأسعار مناسبة. أرسل طلبك مباشرة عبر واتساب."],
  ["چەرەساتی رێ دیلان", "REDILAN NUTS", "مكسرات ري ديلان"],
  ["باشترین فستق، کاجو، بادام، گوێز و بەروبووی وشک بە کوالێتی بەرز و نرخی گونجاو.", "Top-quality pistachios, cashews, almonds, walnuts and dried fruit at fair prices.", "أجود الفستق والكاجو واللوز والجوز والفواكه المجففة بأسعار مناسبة."],
  ["بازدان بۆ ناوەڕۆکی سەرەکی", "Skip to main content", "انتقل إلى المحتوى الرئيسي"],
  ["لۆگۆ", "Logo", "الشعار"],
  ["ماڵەوە", "Home", "الرئيسية"],
  ["بەرهەمەکان", "Products", "المنتجات"],
  ["بۆچی ئێمە", "Why us", "لماذا نحن"],
  ["پەیوەندی", "Contact", "اتصل بنا"],
  ["گۆڕینی دۆخی تاریک/ڕووناک", "Switch dark/light mode", "تبديل الوضع الداكن/الفاتح"],
  ["سەبەتەی داواکاری", "Order list", "قائمة الطلبات"],
  ["کردنەوەی مێنیو", "Open menu", "فتح القائمة"],
  ["مێنیوی مۆبایل", "Mobile menu", "قائمة الهاتف"],
  ["🌿 تازە و سروشتی ١٠٠٪", "🌿 100% fresh and natural", "🌿 طازج وطبيعي ١٠٠٪"],
  ["باشترین", "The finest", "أفضل"],
  ["چەرەسات و میوەی وشکراو", "nuts and dried fruit", "المكسرات والفواكه المجففة"],
  ["لە دەرگای ماڵەوە", "delivered to your door", "حتى باب منزلك"],
  ["فستق، گازۆ، بادام، گوێز، کشمیش و زۆر جۆری تر — هەڵبژاردەیەکی تایبەت بە کوالێتی بەرز. داواکاریت بکە و بە یەک کلیک بینێرە بۆ واتساپ.", "Pistachios, cashews, almonds, walnuts, raisins and much more, a high-quality selection. Order and send it to WhatsApp with one click.", "فستق وكاجو ولوز وجوز وزبيب وأنواع أخرى كثيرة، تشكيلة مختارة عالية الجودة. اطلب وأرسل طلبك إلى واتساب بنقرة واحدة."],
  ["بینینی بەرهەمەکان", "View products", "عرض المنتجات"],
  ["پەیوەندیمان پێوە بکە", "Get in touch", "تواصل معنا"],
  ["لۆگۆی فرۆشگا", "Store logo", "شعار المتجر"],
  ["فستقی ئەکبەری", "Akbari pistachios", "فستق أكبري"],
  ["گازۆی ١٨٠", "Cashews 180", "كاجو ١٨٠"],
  ["مێوژی شیرین", "Sweet raisins", "زبيب حلو"],
  ["پۆلەکان", "Categories", "الفئات"],
  ["گەڕان بەپێی جۆر", "Browse by type", "تصفح حسب النوع"],
  ["هەموو بەرهەمەکان ←", "All products →", "جميع المنتجات ←"],
  ["هەڵبژاردەی ئێمە", "Our selection", "اختيارنا"],
  ["بەرهەمە تایبەتەکان", "Featured products", "منتجات مميزة"],
  ["بینینی زیاتر ←", "See more →", "عرض المزيد ←"],
  ["دڵخوازی کڕیاران", "Customer favourites", "المفضلة لدى الزبائن"],
  ["زۆرترین فرۆشراوەکان", "Best sellers", "الأكثر مبيعاً"],
  ["جیاوازی ئێمە", "What sets us apart", "ما يميزنا"],
  ["بۆچی ئێمە هەڵبژێریت؟", "Why choose us?", "لماذا تختارنا؟"],
  ["کوالێتی سروشتی", "Natural quality", "جودة طبيعية"],
  ["هەموو بەرهەمەکانمان دەستنیشانکراون بۆ تازەیی و کوالێتی بەرز.", "All our products are selected for freshness and high quality.", "جميع منتجاتنا مختارة بعناية لطزاجتها وجودتها العالية."],
  ["گەیاندنی خێرا", "Fast delivery", "توصيل سريع"],
  ["گەیاندن بۆ هەموو شوێنێک لە شارەکە بە خێرایی.", "Quick delivery anywhere in the city.", "توصيل سريع إلى أي مكان في المدينة."],
  ["نرخی گونجاو", "Fair prices", "أسعار مناسبة"],
  ["باشترین نرخ لەگەڵ پاراستنی کوالێتی.", "The best prices without compromising quality.", "أفضل الأسعار مع الحفاظ على الجودة."],
  ["داواکاری ئاسان", "Easy ordering", "طلب سهل"],
  ["داواکاریت بنێرە ڕاستەوخۆ لە ڕێگەی واتساپ، بەبێ هیچ ئاڵۆزییەک.", "Send your order straight through WhatsApp, with no hassle.", "أرسل طلبك مباشرة عبر واتساب دون أي تعقيد."],
  ["بیروڕا", "Reviews", "الآراء"],
  ["ڕای کڕیارانمان", "What our customers say", "آراء زبائننا"],
  ["\"کوالێتی فستقەکان زۆر باش بوو، گەیاندنیش خێرا بوو. سوپاس بۆ خزمەتگوزارییە باشەکە.\"", "\"The pistachios were excellent and delivery was fast. Thank you for the great service.\"", "\"جودة الفستق ممتازة والتوصيل كان سريعاً. شكراً على الخدمة الرائعة.\""],
  ["ئ", "A", "أ"],
  ["ئاراس محمد", "Aras Mohammed", "آراس محمد"],
  ["\"هەمیشە لێرەوە داواکاری دەکەم، تامەکان زۆر ڕەسەنن و نرخیش گونجاوە.\"", "\"I always order from here. The flavours are authentic and the prices are fair.\"", "\"أطلب من هنا دائماً، النكهات أصيلة والأسعار مناسبة.\""],
  ["س", "S", "س"],
  ["سارا ئەحمەد", "Sara Ahmed", "سارا أحمد"],
  ["\"داواکاری لە ڕێگەی واتساپ زۆر ئاسانە، پێشنیارتان دەکەم بۆ هەموو کەسێک.\"", "\"Ordering on WhatsApp is very easy. I recommend it to everyone.\"", "\"الطلب عبر واتساب سهل جداً، أنصح به الجميع.\""],
  ["ک", "K", "ك"],
  ["کاروان ڕەشید", "Karwan Rashid", "كاروان رشيد"],
  ["لەگەڵمان بین", "Stay with us", "ابقَ معنا"],
  ["ژمارەی تەلەفۆن", "Phone number", "رقم الهاتف"],
  ["شوێن", "Location", "الموقع"],
  ["واتساپ", "WhatsApp", "واتساب"],
  ["بۆ ناردنی داواکاری کلیک بکە لەسەر دووگمەی سەوز", "To send an order, tap the green button", "لإرسال طلب اضغط على الزر الأخضر"],
  ["فەیسبووک", "Facebook", "فيسبوك"],
  ["ئینستاگرام", "Instagram", "إنستغرام"],
  ["تیک‌تۆک", "TikTok", "تيك توك"],
  ["یارمەتیدان", "Help", "مساعدة"],
  ["پرسیارە دووبارەکان", "Frequently asked questions", "الأسئلة الشائعة"],
  ["هەواڵی نوێترین بەرهەم و داشکاندنەکان وەربگرە", "Get news about new products and discounts", "احصل على أخبار المنتجات الجديدة والخصومات"],
  ["ژمارەی واتساپت بنووسە، جارێک-جارێک هەواڵی بەرهەمی نوێ و داشکاندنی تایبەتت بۆ دەنێرین. هیچ سپامێک نییە.", "Enter your WhatsApp number and we will occasionally send you new products and special discounts. No spam.", "اكتب رقم واتساب الخاص بك وسنرسل لك من حين لآخر أخبار المنتجات الجديدة والخصومات الخاصة. بدون رسائل مزعجة."],
  ["ژمارەی واتساپ", "WhatsApp number", "رقم واتساب"],
  ["ژمارەی واتساپت بنووسە", "Enter your WhatsApp number", "اكتب رقم واتساب"],
  ["بەشداربوون", "Subscribe", "اشترك"],
  ["باشترین فستق، کاجو، بادام و بەروبووی وشک بە کوالێتی بەرز و تامی ڕەسەن.", "Top-quality pistachios, cashews, almonds and dried fruit with authentic flavour.", "أجود الفستق والكاجو واللوز والفواكه المجففة بنكهة أصيلة."],
  ["لینکەکان", "Links", "روابط"],
  ["فستق", "Pistachios", "فستق"],
  ["گوێز", "Walnuts", "جوز"],
  ["بادام", "Almonds", "لوز"],
  [". هەموو مافێک پارێزراوە.", ". All rights reserved.", ". جميع الحقوق محفوظة."],
  ["دروستکراوە لەلایەن", "Developed by", "تطوير"],
  ["🛒 لیستی داواکاری", "🛒 Order list", "🛒 قائمة الطلبات"],
  ["داخستنی سەبەتە", "Close cart", "إغلاق السلة"],
  ["لیستی داواکاریت بەتاڵە.", "Your order list is empty.", "قائمة طلباتك فارغة."],
  ["سەیری بەرهەمەکانمان بکە!", "Take a look at our products!", "تصفح منتجاتنا!"],
  ["کۆی گشتی", "Total", "المجموع"],
  ["0 دینار", "0 IQD", "0 دينار"],
  ["ناوت بنووسە", "Enter your name", "اكتب اسمك"],
  ["ناونیشانی گەیاندن", "Delivery address", "عنوان التوصيل"],
  ["ناردنی داواکاری بە واتساپ 💬", "Send order on WhatsApp 💬", "إرسال الطلب عبر واتساب 💬"],
  ["داخستن", "Close", "إغلاق"],
  ["کردنەوەی سەبەتە", "Open cart", "فتح السلة"],
  ["گەڕانەوە بۆ سەرەوە", "Back to top", "العودة إلى الأعلى"],
  ["بەرهەمەکان | چەرەساتی رێ دیلان", "Products | REDILAN NUTS", "المنتجات | مكسرات ري ديلان"],
  ["هەموو بەرهەمەکانی فرۆشگاکەمان: فستق، کاجو، بادام، گوێز، کشمیش، تۆو، سماق و زۆر جۆری تر.", "All our products: pistachios, cashews, almonds, walnuts, raisins, seeds, sumac and more.", "جميع منتجاتنا: فستق وكاجو ولوز وجوز وزبيب وبذور وسماق وغيرها."],
  ["بەرهەمەکانمان", "Our products", "منتجاتنا"],
  ["گەڕان بکە، فلتەر بکە، و ئەوەی پێویستە زیادی بکە بۆ لیستی داواکاریت.", "Search, filter and add what you need to your order list.", "ابحث وصفِّ وأضف ما تحتاجه إلى قائمة طلباتك."],
  ["گەڕان بۆ بەرهەم", "Search for a product", "البحث عن منتج"],
  ["گەڕان بۆ بەرهەم...", "Search for a product...", "ابحث عن منتج..."],
  ["هیچ بەرهەمێک نەدۆزرایەوە. تکایە وشەیەکی تر تاقی بکەرەوە.", "No products found. Please try another word.", "لم يتم العثور على منتجات. جرّب كلمة أخرى."],
  ["دروستکراوە بە ❤️ لەلایەن", "Made with ❤️ by", "صُنع بكل ❤️ من قبل"],
  ["پەیوەندی | چەرەساتی رێ دیلان", "Contact | REDILAN NUTS", "اتصل بنا | مكسرات ري ديلان"],
  ["پەیوەندیمان پێوە بکە لە ڕێگەی واتساپ، تەلەفۆن، فەیسبووک یان ئینستاگرام.", "Contact us on WhatsApp, phone, Facebook or Instagram.", "تواصل معنا عبر واتساب أو الهاتف أو فيسبوك أو إنستغرام."],
  ["هەر پرسیارێکت هەبوو یان دەتەوێت داواکاری بکەیت، ئێمە لێرەین بۆ یارمەتیدانت.", "If you have a question or want to order, we are here to help.", "إذا كان لديك سؤال أو ترغب بالطلب، نحن هنا لمساعدتك."],
  ["ناردنی پەیام لە ڕێگەی واتساپ", "Send a message on WhatsApp", "أرسل رسالة عبر واتساب"],
  ["شوێنی فرۆشگا", "Store location", "موقع المتجر"],
  ["کاتەکانی کارکردن", "Opening hours", "ساعات العمل"],
  ["هەمووڕۆژێک: ٧ی بەیانی — ٦ی ئێوارە", "Every day: 7 AM to 6 PM", "يومياً: ٧ صباحاً إلى ٦ مساءً"],
  ["کشمیش", "Raisins", "زبيب"],
  ["تۆو", "Seeds", "بذور"],
  ["سماق", "Sumac", "سماق"],
  ["چەرەسی تێکەلاو", "Mixed nuts", "مكسرات مشكلة"],
  ["گازۆ", "Cashews", "كاجو"],
  ["بادەم", "Almonds", "لوز"],
  ["نۆک", "Chickpeas", "حمص"],
  ["میوەی وشکراو", "Dried fruit", "فواكه مجففة"],
  ["قەزوان", "Terebinth", "بطم"],
  ["ناوکە کەنگر", "Gundelia seeds", "بذور الكعوب"],
  ["چۆن داواکاری دەکەم؟", "How do I order?", "كيف أطلب؟"],
  ["بەرهەمەکانی دڵخوازت هەڵبژێرە، کێشی گونجاو دیاری بکە و زیادی بکە بۆ سەبەتە. پاشان لە سەبەتەکەوە داواکاریەکەت ڕاستەوخۆ بە یەک کلیک دەنێردرێت بۆ واتساپمان.", "Choose your products and weight and add them to the cart. Then send the order from the cart straight to our WhatsApp with one click.", "اختر المنتجات والوزن المناسب وأضفها إلى السلة، ثم أرسل طلبك من السلة مباشرة إلى واتساب بنقرة واحدة."],
  ["کەمترین بڕی داواکاری چەندە؟", "What is the minimum order?", "ما هو الحد الأدنى للطلب؟"],
  ["هیچ کەمترین بڕێک نییە — دەتوانیت لە 250 گرامەوە داواکاری بکەیت.", "There is no minimum. You can order from 250 grams.", "لا يوجد حد أدنى، يمكنك الطلب ابتداءً من 250 غراماً."],
  ["گەیاندن بۆ هەموو هەولێر دەکرێت؟", "Do you deliver all over Erbil?", "هل يتوفر التوصيل إلى جميع أنحاء أربيل؟"],
  ["بەڵێ، گەیاندن بۆ هەموو ناوچەکانی هەولێر دەکرێت. نرخی گەیاندن و کاتی گەیشتن لە ڕێگەی واتساپ دڵنیا دەکرێتەوە دوای ناردنی داواکاریەکەت.", "Yes, we deliver to all areas of Erbil. The delivery fee and time are confirmed on WhatsApp after you send your order.", "نعم، نوصل إلى جميع مناطق أربيل. يتم تأكيد أجرة التوصيل ووقت الوصول عبر واتساب بعد إرسال الطلب."],
  ["دەتوانم پارە بدەم لەکاتی گەیشتنی داواکاریەکە؟", "Can I pay when the order arrives?", "هل يمكنني الدفع عند الاستلام؟"],
  ["بەڵێ، پارەدان لەکاتی وەرگرتنی داواکاریەکە (Cash on Delivery) بەردەستە.", "Yes, cash on delivery is available.", "نعم، الدفع عند الاستلام متوفر."],
  ["ئایا بەرهەمەکان تازەن؟", "Are the products fresh?", "هل المنتجات طازجة؟"],
  ["بەڵێ، هەموو بەرهەمەکانمان بەردەوام تازە دەکرێنەوە و بە کوالێتی بەرز هەڵدەبژێردرێن.", "Yes, our stock is renewed continuously and selected for high quality.", "نعم، منتجاتنا تتجدد باستمرار ويتم اختيارها بجودة عالية."],
  ["250 گرام", "250 grams", "250 غرام"],
  ["250 گ", "250 g", "250 غ"],
  ["500 گرام", "500 grams", "500 غرام"],
  ["500 گ", "500 g", "500 غ"],
  ["1 کیلۆ", "1 kg", "1 كيلو"],
  ["1 کگ", "1 kg", "1 كغ"],
  ["دینار", "IQD", "دينار"],
  ["هەولێر، کوردستان - عێراق", "Erbil, Kurdistan Region, Iraq", "أربيل، إقليم كوردستان - العراق"],
  ["بینینی وردەکاری", "View details", "عرض التفاصيل"],
  ["⭐ زۆرترین فرۆشراو", "⭐ Best seller", "⭐ الأكثر مبيعاً"],
  ["هەڵبژاردنی کێش", "Choose weight", "اختيار الوزن"],
  ["زیادکردن", "Add", "إضافة"],
  ["بەرهەمی هاوشێوە", "Similar products", "منتجات مشابهة"],
  ["کگ", "kg", "كغ"],
  ["هەموو", "All", "الكل"],
  ["کەمکردنەوە", "Decrease", "إنقاص"],
  ["سڕینەوە", "Remove", "حذف"],
  ["سڵاو،", "Hello,", "مرحباً،"],
  ["دەمەوێت داواکاری ئەم بەرهەمانە بکەم:", "I would like to order these products:", "أود طلب هذه المنتجات:"],
  ["دانە", "pcs", "قطعة"],
  ["ناو", "Name", "الاسم"],
  ["ناونیشان", "Address", "العنوان"],
  ["سوپاس بۆ کات و بایەختان.", "Thank you.", "شكراً لكم."],
  ["سڵاو، دەمەوێت بەشداری لیستی هەواڵی بەرهەمی نوێ و داشکاندنەکان بم.", "Hello, I would like to subscribe to news about new products and discounts.", "مرحباً، أود الاشتراك في أخبار المنتجات الجديدة والخصومات."],
  ["ژمارەی واتساپم:", "My WhatsApp number:", "رقم واتساب الخاص بي:"],
  ["سوپاس! تەنها پەیامەکەت بنێرە بۆ واتساپ بۆ تەواوکردنی بەشداربوون.", "Thank you! Send the message on WhatsApp to finish subscribing.", "شكراً! أرسل الرسالة عبر واتساب لإكمال الاشتراك."],
  ["بەردەستە", "IN STOCK", "متوفر"],
  ["بەردەست نییە", "OUT OF STOCK", "غير متوفر"],
  ["بەرهەمی بەردەست نەبوو لە سەبەتەکەت لابرا.", "Unavailable products were removed from your cart.", "تمت إزالة المنتجات غير المتوفرة من سلتك."]
];

// PRODUCT TRANSLATIONS  (number = product id)
//   id: ["English name", "Arabic name", "English description", "Arabic description"]
// Kurdish names and descriptions are edited in products-data.js.
const PRODUCT_TEXT = {
  1: ["Akbari pistachios", "فستق أكبري", "First-grade Akbari pistachios with Antep flavour", "فستق أكبري درجة أولى بنكهة عنتاب"],
  2: ["Roasted salted American pistachios", "فستق أمريكي محمص ومملح", "Fully roasted and lightly salted.", "تحميص كامل مع ملوحة خفيفة."],
  3: ["Sour American pistachios", "فستق أمريكي حامض", "Tasty sour-flavoured American pistachios", "فستق أمريكي محمّض لذيذ"],
  4: ["Fandoghi pistachios", "فستق بندقي", "Tasty Fandoghi pistachios with Antep flavour", "فستق بندقي لذيذ بنكهة عنتاب"],
  5: ["Pistachio kernels", "لب الفستق", "First-grade Iranian pistachio kernels", "لب فستق إيراني درجة أولى"],
  6: ["Peanuts", "فستق سوداني", "First-grade jumbo peanuts", "فستق سوداني جامبو درجة أولى"],
  7: ["Seedless raisins", "زبيب بدون بذر", "Uzbek seedless raisins, size 100", "زبيب أوزبكي بدون بذر قياس ١٠٠"],
  8: ["Local raisins, grade 1", "زبيب محلي درجة أولى", "Clean first-grade local raisins without stems", "زبيب محلي صافٍ بدون عيدان"],
  9: ["Local raisins, grade 2", "زبيب محلي درجة ثانية", "Local raisins for making sherbet", "زبيب محلي للشربت"],
  10: ["Local raisins, grade 3", "زبيب محلي درجة ثالثة", "Local raisins for a tasty sherbet", "زبيب محلي لشربت لذيذ"],
  11: ["Red raisins", "زبيب أحمر", "Sweet first-grade Uzbek red raisins", "زبيب أوزبكي أحمر حلو درجة أولى"],
  12: ["Golden sultanas", "كشمش أصفر", "First-grade golden sultanas for rice and sweets", "كشمش أصفر درجة أولى للرز والحلويات"],
  13: ["Local golden sultanas", "كشمش أصفر محلي", "Sweet first-grade local golden sultanas", "كشمش محلي حلو درجة أولى"],
  14: ["Local Pungi raisins", "زبيب بونكي محلي", "Local Pungi for sherbet", "بونكي محلي للشربت"],
  15: ["Yellow pumpkin seeds", "بذور القرع الأصفر", "Salted roasted yellow pumpkin seeds", "بذور قرع أصفر محمصة ومملحة"],
  16: ["Raw yellow pumpkin seeds", "بذور القرع الأصفر النيئة", "Natural and rich in protein, used as a home remedy", "طبيعية وغنية بالبروتين، تستخدم كعلاج منزلي"],
  17: ["White pumpkin seeds", "بذور القرع الأبيض", "Salted roasted Shabah white pumpkin seeds", "قرع أبيض شبح محمص ومملح"],
  18: ["Raw white pumpkin seeds", "بذور القرع الأبيض النيئة", "Used as a remedy for prostate complaints", "تستخدم كعلاج لمشاكل البروستات"],
  19: ["Dark-roasted pumpkin seeds", "بذور قرع محمصة جيداً", "Tasty salted dark-roasted yellow pumpkin seeds", "بذور قرع أصفر محمصة جيداً ومملحة"],
  20: ["Pumpkin seed kernels", "لب بذور القرع", "Fine green first-grade kernels", "لب أخضر ممتاز درجة أولى"],
  21: ["Egyptian seeds", "حب مصري", "Tasty Egyptian seeds with sour lemon flavour", "حب مصري لذيذ بنكهة الليمون الحامض"],
  22: ["Shifti seeds", "حب شفتي", "Large first-grade salted roasted Shifti seeds", "حب شفتي كبير محمص ومملح درجة أولى"],
  23: ["Sunflower seeds", "حب عباد الشمس", "Large, tasty sunflower seeds", "حب عباد شمس كبير ولذيذ"],
  24: ["Large white sumac", "سماق أبيض خشن", "First-grade large-grain white sumac from Akre", "سماق أبيض من عقرة حب كبير درجة أولى"],
  25: ["Akre sumac 1", "سماق عقرة ١", "Sour, tasty whole red sumac from Akre", "سماق أحمر حب من عقرة حامض ولذيذ"],
  26: ["Akre sumac 2", "سماق عقرة ٢", "Sour whole white sumac from Akre", "سماق أبيض حب من عقرة حامض"],
  27: ["Akre sumac 3", "سماق عقرة ٣", "Fresh, sour and tasty sumac", "سماق جديد حامض ولذيذ"],
  28: ["Mixed nuts, grade 1", "مكسرات مشكلة درجة أولى", "Three kinds: pistachios, cashews and almonds", "ثلاثة أصناف: فستق وكاجو ولوز"],
  29: ["Mixed nuts, grade 2", "مكسرات مشكلة درجة ثانية", "Five kinds: pistachios, cashews, almonds, peanuts and white pumpkin seeds", "خمسة أصناف: فستق وكاجو ولوز وفستق سوداني وبذور القرع الأبيض"],
  30: ["Raw cashews", "كاجو نيء", "Tasty raw cashews, size 180", "كاجو نيء لذيذ قياس ١٨٠"],
  31: ["Roasted cashews", "كاجو محمص", "Freshly roasted salted cashews, size 180", "كاجو قياس ١٨٠ محمص حديثاً ومملح"],
  32: ["Raw American almonds", "لوز أمريكي نيء", "Natural, fresh raw American almonds", "لوز أمريكي نيء طبيعي وطازج"],
  33: ["Roasted almonds", "لوز محمص", "Fully roasted, crunchy and delicious.", "تحميص كامل، مقرمش ولذيذ."],
  34: ["Blanched almonds", "لوز مقشر", "Blanched almonds for cooking", "لوز أبيض مقشر للطبخ"],
  35: ["Raw local almonds", "لوز محلي نيء", "Local almonds, used for cholesterol", "لوز محلي يستخدم لمشاكل الدهون"],
  36: ["Raw Spanish almonds", "لوز إسباني نيء", "Large, tasty Spanish almonds", "لوز إسباني كبير ولذيذ"],
  37: ["Bitter almonds", "لوز مر", "Beneficial local bitter almonds", "لوز مر محلي مفيد"],
  38: ["Almonds in shell", "لوز بقشره", "Natural local almonds in shell", "لوز محلي طبيعي بقشره"],
  39: ["Chilean walnuts 1", "جوز تشيلي ١", "Large, tasty Chilean walnuts in shell", "جوز تشيلي بقشره حب كبير ولذيذ"],
  40: ["Chilean walnuts 2", "جوز تشيلي ٢", "Fine, tasty walnuts in shell", "جوز بقشره لذيذ"],
  41: ["Red walnut kernels", "لب جوز أحمر", "Rich, tasty Chilean red walnut kernels", "لب جوز تشيلي أحمر دسم ولذيذ"],
  42: ["White walnut kernels", "لب جوز أبيض", "Market first-grade Chilean walnut kernels", "لب جوز تشيلي درجة أولى"],
  43: ["Soft roasted chickpeas", "حمص محمص طري", "Fully roasted and pleasantly soft", "تحميص كامل وطراوة لذيذة"],
  44: ["Local chickpeas", "حمص محلي", "Tasty salted roasted local chickpeas", "حمص محلي محمص ومملح"],
  45: ["Local dried figs", "تين محلي مجفف", "Natural sweetness and a soft texture.", "حلاوة طبيعية وطراوة مميزة."],
  46: ["Split dried figs", "تين مجفف مشقوق", "Tasty, sweet local split dried figs", "تين محلي مشقوق ومجفف حلو ولذيذ"],
  47: ["Turkish apricots", "مشمش تركي", "First-grade sweet Turkish dried apricots", "مشمش تركي مجفف حلو درجة أولى"],
  48: ["Iranian apricots", "مشمش إيراني", "Tangy Iranian dried apricots for stews", "مشمش إيراني مجفف مز للمرق"],
  49: ["Small terebinth", "بطم ناعم", "Delicate, tasty small terebinth berries", "بطم صغير الحب ولذيذ"],
  50: ["Large terebinth", "بطم خشن", "Fine large terebinth for coffee", "بطم كبير الحب للقهوة"],
  51: ["Gundelia seeds", "بذور الكعوب", "Tasty local salted roasted gundelia (sisi) seeds", "بذور كعوب (سيسي) محلية محمصة ومملحة"]
};

// ---------- Language engine (no need to edit below) ----------
const LANG = document.documentElement.lang === "ckb" ? "ku" : document.documentElement.lang;
const LANG_COL = { ku: 0, en: 1, ar: 2 }[LANG];
const TEXT_MAP = new Map(TEXT.map(r => [r[0], r]));
function t(ku) {
  const row = TEXT_MAP.get(ku);
  return row && row[LANG_COL] ? row[LANG_COL] : ku;
}

(function () {
  // Product data
  PRODUCTS.forEach(p => {
    const x = PRODUCT_TEXT[p.id] || [];
    p.search = [p.name, x[0], x[1]].join(" ").toLowerCase(); // search works in all languages
    if (LANG === "en") { p.name = x[0] || p.name; p.description = x[2] || p.description; }
    if (LANG === "ar") { p.name = x[1] || p.name; p.description = x[3] || p.description; }
  });

  // Store settings
  const c = STORE_CONFIG;
  ["storeName", "address", "currencyLabel"].forEach(k => c[k] = t(c[k]));
  c.categories.forEach(x => x.label = t(x.label));
  c.faq.forEach(x => { x.q = t(x.q); x.a = t(x.a); });
  c.weightOptions.forEach(x => { x.label = t(x.label); x.shortLabel = t(x.shortLabel); });
  c.phoneDisplay = "\u2066" + c.phoneDisplay + "\u2069"; // keep phone digits in order in RTL

  // Page text and attributes
  const swap = s => s.replace(s.trim(), () => t(s.trim()));
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    if (n.nodeValue.trim() && !/SCRIPT|STYLE/.test(n.parentNode.nodeName)) n.nodeValue = swap(n.nodeValue);
  }
  document.querySelectorAll("[aria-label],[placeholder],[alt],[title],meta[content]").forEach(el => {
    ["aria-label", "placeholder", "alt", "title", "content"].forEach(a => {
      if (el.hasAttribute(a)) el.setAttribute(a, swap(el.getAttribute(a)));
    });
  });

  // Language selector in the header
  const actions = document.querySelector(".nav-actions");
  if (!actions) return;
  const select = document.createElement("select");
  select.className = "lang-select";
  select.setAttribute("aria-label", "Language / زمان / اللغة");
  select.innerHTML = '<option value="en">EN</option><option value="ku">کوردی</option><option value="ar">العربية</option>';
  select.value = LANG;
  select.addEventListener("change", () => {
    try { localStorage.setItem("lang", select.value); } catch (e) {}
    const url = new URL(location.href);
    url.searchParams.set("lang", select.value);
    location.replace(url);
  });
  actions.prepend(select);
})();
