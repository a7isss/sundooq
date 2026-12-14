# صندوق | Sundooq

**أدواتك العربية اليومية — تعمل 100% داخل متصفحك بخصوصية تامة.**  
**Arabic-first, privacy-first web utility suite — 22 tools running 100% locally in your browser with zero server uploads.**

## المزايا الرئيسية | Key Features

- **خصوصية مطلقة (Zero Uploads):** كل أداة تعمل بالكامل داخل المتصفح عبر JavaScript و Canvas و Web Crypto API و `pdf-lib` — لا يتم رفع أي ملف أو نص لأي خادم.
- **عربي أولاً (RTL-Native):** واجهة عربية أصيلة بخط `IBM Plex Sans Arabic` مع إمكانية التبديل للإنجليزية (`EN`) والوضع الداكن/الفاتح.
- **بحث فوري (`Ctrl+K`):** لوحة أوامر تبحث بالكلمات العربية والإنجليزية معاً، بالإضافة إلى المفضلة والأدوات المستخدمة مؤخراً.
- **22 أداة جاهزة في 5 فئات:**
  - **النص والمحتوى العربي:** منسّق منشورات لينكدإن، مزيل التشكيل، مُصلح النص العربي المعكوس، محوّل الأرقام، عدّاد الكلمات، مولّد الروابط العربية (SEO Slug).
  - **PDF والمستندات:** دمج PDF، تقسيم واستخراج صفحات PDF، تحويل الصور إلى PDF، مولّد الفواتير العربية الضريبية.
  - **الصور والتصميم:** ضغط الصور، تحويل صيغ الصور (WebP/PNG/JPG)، تغيير الأبعاد مع مقاسات السوشيال، فاحص تباين WCAG ومولّد تدرجات CSS.
  - **الحاسبات والتواريخ و QR:** محوّل الهجري والميلادي، حاسبة ضريبة القيمة المضافة (السعودية/الإمارات/مصر)، حاسبة الزكاة، مولّد رموز QR (روابط، واتساب، Wi-Fi، vCard).
  - **المطورين والأمان:** منسّق JSON، ترميز وفك Base64 و URL، مولّد كلمات مرور قوية، مولّد بصمات SHA-1/256/512.

## التقنيات المستخدمة | Tech Stack

- React 19 + TypeScript + Vite + Tailwind CSS v4
- `pdf-lib` • `browser-image-compression` • `qrcode` • `arabic-reshaper` • `hijri-converter` • `lucide-react`
- Deployed as a static SPA on **Netlify**

## التشغيل المحلي | Local Development

```bash
npm install
npm run dev
```

## البناء للإنتاج | Production Build

```bash
npm run build
```

---

تطوير وبناء **أحمد يونس (Ahmad Younis)** — [LinkedIn](https://www.linkedin.com/in/ahmad-younis-1110a5b1) • [GitHub](https://github.com/a7isss)
