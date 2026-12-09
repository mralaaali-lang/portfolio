# بورتفوليو علاء علي

موقع شخصي عربي (RTL) — جاهز للنشر على GitHub Pages من غير أي بناء أو أوامر.

## اللي جوه الفولدر

```
index.html                  كل الكلام والصفحة
favicon.svg                 أيقونة التاب
assets/css/style.css        التصميم كله (الألوان فوق في :root)
assets/js/main.js           القائمة + حركة ظهور العناصر
assets/img/gym-shot.jpg     سكرين شوت موقع الجيم (كارت المشروع)
assets/img/og-cover.png     صورة المعاينة لما تبعته على واتساب
```

## النشر على GitHub Pages (مرة واحدة، 5 دقايق)

1. اعمل ريبو جديد اسمه `portfolio` ويكون **Public**.
2. في صفحة الريبو: **Add file ← Upload files**، واسحب الملفات الأربعة + فولدر `assets` زي ما هما
   (مش الفولدر `alaa-portfolio` نفسه، اللي جواه).
3. **Settings ← Pages ← Source: Deploy from a branch ← Branch: `main` / `(root)` ← Save**.
4. استنى دقيقة، والرابط هيبقى: `https://mralaaali-lang.github.io/portfolio/`

لو سمّيت الريبو `mralaaali-lang.github.io` الرابط يبقى `https://mralaaali-lang.github.io/` — أقصر وأنضف.

## تعديل النصوص

- كل الكلام في `index.html`. دور على الجملة وغيّرها زي ما تحب.
- الألوان في أول `assets/css/style.css` جوه `:root` (`--ink` الغامق، `--brand` الأزرق، `--grad` التدرّج).
- تبديل صورة مشروع: حطّ صورة جديدة في `assets/img/` بنفس الاسم `gym-shot.jpg` بنسبة 16:10 تقريبًا.

## بعد النشر (مهم)

- افتح `index.html` ودور على `og:image` وبدّل `assets/img/og-cover.png` برابط كامل يبدأ بـ `https://`
  (مثلًا `https://mralaaali-lang.github.io/portfolio/assets/img/og-cover.png`) — كده لما تبعت اللينك
  على واتساب يبان شكل الموقع مش لينك فاضي.
- افتح اللينك من الموبايل مرة، وابعت اللينك لنفسك على واتساب اتأكد إن الصورة ظهرت.
- حط اللينك في: السيرة الذاتية، بروفايل GitHub (Website)، وأي بيو على السوشيال.

## ملاحظات

- الخطوط من Google Fonts (Tajawal + IBM Plex Sans Arabic) — محتاجة إنترنت عند الزائر.
- رقم الواتساب `011155544288` موجود في زرار الهيرو، والقائمة في الموبايل، والكارت الأخير، والزرار العائم.
- كل الخبرة والسنين والشهادات مأخوذة من السيرة الذاتية — مفيش حاجة مخترعة. لو حصل تغيير، عدّل في قسم «عني».
