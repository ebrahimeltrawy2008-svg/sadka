# صدقة جارية عن روح المرحومة هبة عادل بسيوني

موقع ثابت (HTML وCSS وJavaScript فقط) بلا بناء ولا إعلانات ولا تتبّع:
المصحف الكامل، وأذكار، وعدّاد تسبيح، وأدعية لها. يعمل على Cloudflare Pages مجانًا.

## شكل الملفات

```
sadaqah-heba/
├── index.html          الصفحة الوحيدة
├── css/style.css       التصميم
├── js/app.js           المصحف والتسبيح والأذكار
├── data/
│   ├── quran.json      المصحف كاملًا (٦٢٣٦ آية)
│   └── adhkar.json     الأذكار
├── fonts/              خطوط Amiri وReem Kufi (محلية)
├── favicon.svg
├── _headers            رؤوس أمان وتخزين مؤقت لـ Cloudflare
├── docs/LICENSES.md    مصادر النصوص والخطوط
└── README.md
```

## الخطوات

### ١. رفع المشروع إلى GitHub

1. فك ضغط الملف. ستجد مجلدًا فيه الملفات أعلاه مباشرة.
2. ادخل إلى https://github.com/new وأنشئ مستودعًا جديدًا، مثلًا باسم `sadaqah-heba`. اختر Public أو Private (كلاهما يعمل مع Cloudflare). لا تضف README ولا .gitignore من الموقع.
3. الطريقة الأسهل بدون أوامر: في صفحة المستودع الفارغ اضغط **uploading an existing file**، ثم اسحب **محتويات** المجلد (لا المجلد نفسه، حتى يكون `index.html` في الجذر)، واضغط **Commit changes**. تنبيه: رفع الملفات بالمتصفح قد لا يقبل مجلدات كثيرة دفعة واحدة. إن حصل ذلك استخدم الطريقة التالية.
4. الطريقة بالأوامر من داخل المجلد:

```
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/sadaqah-heba.git
git push -u origin main
```

(بدّل USERNAME باسم حسابك.)

### ٢. ربطه بـ Cloudflare Pages

1. ادخل إلى https://dash.cloudflare.com وأنشئ حسابًا مجانيًا أو سجّل الدخول.
2. من القائمة اختر **Workers & Pages**.
3. اضغط **Create application**، ثم في أسفل الصفحة اضغط رابط **Pages** (قد يكون اسمه Get started أو Continue to Pages).
4. اختر **Import an existing Git repository**، ثم **GitHub**، ووافق على ربط حسابك، واسمح لـ Cloudflare بالوصول إلى المستودع `sadaqah-heba`.
5. اختر المستودع واضغط **Begin setup**.
6. الإعدادات:
   - Project name: اسم الموقع، وهو الذي سيظهر في الرابط (مثلًا `heba-adel`). يصبح الرابط `heba-adel.pages.dev`.
   - Production branch: `main`
   - Framework preset: None
   - Build command: `exit 0` (أو اتركه فارغًا)
   - Build output directory: `/` (جذر المستودع). إن رفض الحقل هذه القيمة جرّب `.`
7. اضغط **Save and Deploy** وانتظر دقيقة تقريبًا. ثم افتح الرابط الذي يظهر.

بعد ذلك، كل تعديل ترفعه إلى GitHub على فرع `main` يُنشر تلقائيًا.

### ٣. اختياري

- **نطاق خاص**: من مشروع Pages افتح **Custom domains**. يحتاج نطاقًا مدفوعًا، والموقع يعمل بدونه.
- **تعديل الاسم أو الإهداء**: عدّل `index.html` (العنوان، وقسم hero، والتذييل، ووسوم og:title وdescription).
- **تعديل أذكار التسبيح**: في أول `js/app.js` المصفوفة `PHR`.

## ملاحظات

- المصحف والأذكار محمّلة من ملفات المشروع نفسها، فلا يعتمد الموقع على خدمة خارجية بعد النشر.
- يحفظ الموقع آخر آية علّمتها وعدّاد التسبيح وحجم الخط في متصفح كل زائر فقط (localStorage). لا يُرسل شيء إلى أي خادم.
- النص القرآني مأخوذ من نسخة إلكترونية. إن كان الموقع للنشر العام فالأفضل أن يراجعه أهل العلم قبل ذلك.
