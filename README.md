# موقع يوسف سلامة — Portfolio

موقع ثابت (HTML + CSS + JS) بدون أي سيرفر أو بناء. كل الملفات جاهزة للرفع كما هي.

```
Portfolio-Website/
├─ index.html              الصفحة
├─ assets/css/style.css    التصميم والهوية
├─ assets/js/content.js    ← كل النصوص والروابط وأرقام التواصل (عدّل من هون)
├─ assets/js/main.js       الحركة والتفاعل
├─ assets/vendor/          GSAP + ScrollTrigger + Lenis (نسخ محلية)
├─ assets/logos/           لوغوهات الأدوات (SVG)
├─ assets/og.png           صورة المعاينة لما ينبعت الرابط
└─ assets/favicon.svg      أيقونة التبويب
```

## التعديل السريع
- **النصوص (عربي + إنجليزي)، البريد، واتساب، إنستغرام، لينكدإن:** `assets/js/content.js` — أول قسم `contact` فيه البيانات. اترك أي حقل `""` ليختفي من الموقع.
- **لوغو أداة ناقص:** حط ملف SVG باسمه بمجلد `assets/logos/` وبيظهر لحاله (بدل الشارة النصية):
  `apify.svg` · `capcut.svg` · `manychat.svg` · `chaticmedia.svg` · `kling.svg` · `veo.svg`
  (يفضّل لوغو بلون واحد وخلفية شفافة — الموقع بيلوّنه تلقائياً بلون الهوية.)
- **أداة جديدة:** أضف سطر بقائمة `tools` بـ `content.js` (الاسم، اسم ملف اللوغو، والمجموعة).

## التجربة على جهازك
افتح Terminal بمجلد القناة وشغّل:
```
.venv\Scripts\python.exe -m http.server 5173 --directory Portfolio-Website
```
وافتح `http://localhost:5173` — أو `?lang=en` للنسخة الإنجليزية.

---

## خطوات الرفع على الإنترنت

### الطريقة 1 — Netlify Drop (الأسهل، 2 دقيقة، مجانية)
1. ادخل على **https://app.netlify.com/drop** وسجّل دخول (بحساب Google أو GitHub).
2. اسحب **مجلد `Portfolio-Website` كاملاً** وأفلته بالصفحة.
3. خلال ثواني بيعطيك رابط مثل `https://random-name.netlify.app` — الموقع صار أونلاين.
4. من **Site configuration → Change site name** غيّر الاسم لـ `yousefsalameh` ليصير الرابط `yousefsalameh.netlify.app`.
5. لأي تحديث لاحقاً: **Deploys → اسحب المجلد من جديد**.

### الطريقة 2 — Vercel (مجانية، تحديث تلقائي من GitHub)
1. ارفع المجلد على مستودع GitHub جديد (من موقع GitHub: **New repository → uploading an existing file** واسحب الملفات).
2. ادخل **https://vercel.com/new** → **Import** المستودع → **Framework Preset: Other** → **Deploy**.
3. أي تعديل ترفعه على GitHub بينشر لحاله.

### الطريقة 3 — GitHub Pages (مجانية)
1. أنشئ مستودع باسم `yousefsalameh.github.io` وارفع محتويات المجلد (index.html بالجذر).
2. **Settings → Pages → Source: Deploy from a branch → main / root → Save**.
3. بعد دقيقة: `https://yousefsalameh.github.io`.

### ربط دومين خاص (اختياري، مثل `yousefsalameh.com`)
1. اشترِ الدومين (Namecheap / Cloudflare Registrar / Porkbun — حوالي 10$ بالسنة).
2. بـ Netlify: **Domain management → Add a domain** واتبع التعليمات (يعطيك سجلات DNS تضيفها عند مزوّد الدومين). بـ Vercel: **Settings → Domains**.
3. شهادة HTTPS بتتفعّل تلقائياً ومجاناً.

### بعد الرفع — خطوتين مهمّات
1. **صورة المعاينة:** بـ `index.html` غيّر `content="assets/og.png"` إلى الرابط الكامل، مثلاً
   `https://yousefsalameh.netlify.app/assets/og.png` — هيك بتظهر الصورة صح بواتساب ولينكدإن.
2. **جرّب الرابط** على الموبايل، وابعته لنفسك على واتساب لتشوف المعاينة.

> ملاحظة خصوصية: رقم الواتساب والبريد ظاهرين بالموقع للعامة. إذا بتفضّل تخفي الرقم، خلّي `whatsapp: ""` بـ `content.js`.
