# قهوة الشام

مجمّع ألعاب سهرات بنكهة سورية، بستايل 8-bit. موقع ثابت بلا خطوة بناء: افتح `index.html` وبس.

- الأسئلة والأمثال والحزازير كلها بـ `js/data.js` و`js/data-more.js`، سطر لكل سؤال.
- `js/home.js` صفحة «كل الألعاب» (الواجهة العادية بلا مشي)، وبتاخد ألعابها لحالها من قوائم الزوايا.
- `js/hub.js` صفحة كل زاوية وأيقوناتها، و`js/games.js` الجرس والسلّم والذاكرة وخط الزمن وكلمة السر والمصطبة والرسم والأتاري. `js/brain.js` و`js/brain2.js` ألعاب المخ بزاوية الأتاري (الأفكار من [Braincup](https://github.com/SimonSchubert/Braincup)، والكود من عنّا).
- المخبّيات (Easter eggs) معرّفة بـ `EGGS` بـ `js/core.js`، وأماكنها بـ `js/cafe.js`.
- `js/tawla-engine.js` قواعد الطاولة، و`js/tawla.js` الرسم والأونلاين.
- `js/cards.js` أنظمة حساب الشدّة.

## الرسم
- `js/sprites.js` السبرايتات (أبو صطيف، البسينة، الحجار) حرف لكل بكسل.
- `tools/scene.js` أصل رسمة القهوة، و`tools/build.js` بيحوّلها لـ`art/cafe.png` (300 بكسل ارتفاع)، وبيرسم لوح الطاولة ولوح أور، وبيبني `js/art.js` و`js/geo.js`.
- `tools/waiter.py` بيرسم أبو صطيف بلبس كل بلد لـ`js/waiters.js`، و`tools/ramadan.py` زينة رمضان والمسحّراتي.
- `js/fun.js` لعب القهوة: الراديو، الأركيلة، فنجان أم زكي، طقس الشبابيك، البحرة، وتلفون الحيط. رسماتها من `tools/props.py`.
- `js/mandal.js` المندل: بتفكّر بشخصية وهو بيعرفها. الشخصيات والأسئلة بـ`js/data-mandal.js` (`MANDAL.T` مين مثّل بشو ومين من أي عيلة، `MANDAL.G` مين الأشهر، و`node tools/mandal-truth.js` بيجرّبه بأجوبة مستقلة). `js/mandal-sm.js` شخصيات من [الذاكرة السورية](https://syrianmemory.org) بإذن منهم، كل وحدة بكودها (`tools/mandal-sm.py`)، وباقي الناس (حوالي 9000) بـ`js/mandal-wiki.js` اللي بيطلع من `tools/mandal-wiki.py` (بيانات ويكي بيانات وQRank للشهرة، رخصة CC0)، والفحص `node tools/mandal-test.js 0 90 all human`.
- أيقونة التطبيق: `tools/icons.py` بيرسم `art/icon-*.png`، و`manifest.webmanifest` بيخلّي الموقع ينزل ع التلفون متل تطبيق.
- `js/ur.js` لعبة أور الملكية.
- `GAME` بـ `js/core.js`: الألعاب اللي بيمشي فيها نظام الفرق (المفتاح بيطلع فوق القائمة، والفرق ما بتنحفظ).

## الألعاب الجديدة
- `js/more-engines.js` قوانين باصرة وكونكان وبرجيس وحرب المحافظات واللاعب الآلي، و`js/more-games.js` شاشاتها.
- `js/fisheh.js` الفيشة (فوتبول الطاولة) بزاوية الأتاري: المحرّك والرسم والتحكّم. `tools/fisheh-test.js` بيخلّي أبو صطيف يلعب ضد حاله.
- `js/dama-engine.js` قوانين الضامة (ضد الجهاز أو رفيق أو أونلاين) و`js/dama.js` شاشتها. `js/souq.js` دبّر راسك بالسوق. `js/mandal.js` فيه كمان «إنت المندل» (بالعكس).
- `js/extra.js` سؤال اليوم، مين هالصوت؟ (كل الأصوات مولّدة بالمتصفح)، ووين هالمكان؟ (`js/data-pics.js` و`art/places/`).
- `js/ramadan.js` زينة رمضان: لحالها بشهر رمضان، أو من صفحة «بلد القهوة».
- القوانين: [باصرة](https://www.pagat.com/fishing/basra.html)، [برجيس](https://blog.jawaker.com/en/barsis-rules/)، وكونكان متل [هاند](https://blog.jawaker.com/en/hand-rules-en/) بـ51.
- الصور من Wikimedia Commons، والأسامي والرخص بـ`art/places/CREDITS.md`.

## النسخ
`tools/deploy.sh` بيحط رقم نسخة ع كل ملف وبيكتب `version.txt`، والصفحة المفتوحة بتحدّث حالها لما يكون اللاعب بالقهوة مو بنص لعبة.

## الأونلاين
طاولة الزهر والسهرات بتمرق رسائلها من سيرفر الموقع نفسه ع Cloudflare: `js/net.js` بالمتصفح، `functions/net.js` الباب (`/net`)، و`server/rooms.js` الغرف (Durable Object). بيشتغل ع أي شبكة، وما بينحفظ شي من اللعب. باقي الألعاب بتشتغل بلا نت.

الرفع: `sh tools/deploy.sh` (بدو wrangler مسجّل دخول؛ بيرفع سيرفر الغرف وبعدين الموقع).
للاستضافة: ارفع المجلد كما هو على أي استضافة ملفات ثابتة (Firebase Hosting، GitHub Pages، Netlify).

## مصادر
حدود المحافظات: geoBoundaries (gbOpen، SYR ADM1)، وحدود المناطق (SYR ADM2، من OCHA، CC BY 3.0 IGO، عن طريق `tools/districts.mjs`). الخط: AhwaPixel، نسخة معدّلة من Handjet (OFL).

## الشدّة
`js/tarneeb-engine.js` قوانين الطرنيب والـ41 واللاعب الآلي، `js/trix-engine.js` التركس، `js/tarneeb.js` الطاولة للكل، `js/card-art.js` رسم الورق، و`js/cards.js` حاسبة النقاط.

## سهرة أونلاين (js/room.js)
61 لعبة، منها 57 بتنلعب بتنين: الطاولة وأور والذاكرة وباصرة وكونكان وبرجيس وحرب المحافظات (`BD`)، الأسئلة (`QZ`)، وألعاب كل واحد ع شاشته (`XT`).
غرفة بكود من 5 أرقام أو رابط `#room-12345`، لحد 12 لاعب، عبر سيرفر الموقع. المضيف هو الحكم وبيبعت لكل لاعب شاشته بس. إذا سكّر المضيف الصفحة بتخلص السهرة، وإذا عمل تحديث بترجع بنفس الكود. ما بتشتغل بمعاينة claude.ai.

- السهرة بين الألعاب قاعدة بقلب القهوة: `maj()` بـ`js/cafe.js` (قاعة مفتوحة بين الباب والتلفزيون، إطارها `majPx` بـ`tools/scene.js`)، والعزيمة والشريط بآخر `js/room.js`.
- القعدة: من القهوة باب بيبيّن منه نص القاعة، وبتكبس بتفوت لجوّا (`Views.maj` بـ`js/cafe.js`). `js/majlis.js` المكان والكراسي وبطاقة السهرة، و`js/look.js` شكل كل لاعب (كود من 16 حرف، منها 7 لملامح الوش). الأماكن العشرة `art/m-*.png` ورسمة السوق بترسمهن `node tools/majlis.js`.
- مين الحرامي؟: القوانين بـ`js/hara-engine.js` والأدوار السرية بتوصل لصاحبها بس.

## صندوق الاقتراحات
`js/box.js` ← `functions/suggest.js` ← غرفة `suggestions` بالـDurable Object. كل ربع ساعة `.github/workflows/suggestions.yml` بيشغّل `tools/suggestions.mjs`، وكل اقتراح جديد بيصير [Issue](https://github.com/ADH787/ahwet-el-sham/issues?q=label%3Asuggestion).
- السهرة الأونلاين: القعدة وحدة للكل وبتتغيّر مع بلد القهوة عند صاحب السهرة. بس هو بيطلع ع القهوة (`gate` بـ`js/room.js`)، وكل زاوية بتفرجيه ألعاب السهرة اللي فيها (`AT`).
