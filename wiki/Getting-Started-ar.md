<div dir="rtl">

# 🚀 البدء

**🌐 اللغة:** [English](Getting-Started) · **العربية** · [Español](Getting-Started-es)

توضح هذه الصفحة كيفية تثبيت المشروع وتشغيله لأول مرة.

---

## 📋 المتطلبات

| الأداة | الإصدار | ملاحظات |
| --- | --- | --- |
| [Node.js](https://nodejs.org/) | **24 أو 26** | الإصدار 18 لا يعمل |
| [pnpm](https://pnpm.io/) | 12.x | مدير الحزم الموصى به |
| [Docker](https://docs.docker.com/get-docker/) + Compose | الأحدث | يشغّل PostgreSQL وMongoDB وRedis |
| [Git](https://git-scm.com/) | الأحدث | على Windows، استخدم Git Bash |

> [!IMPORTANT]
> إذا كانت الطرفية تستخدم Node 18، فضع Node 24 أو 26 أولاً في `PATH`. شغّل `node -v` وتأكد أنه يعرض `v24.x` أو `v26.x`.

---

## 📥 استنساخ المستودع

```bash
git clone https://github.com/Bader-Idris/nuxt4-fullstack-portfolio.git ./portfolio
cd portfolio
```

> [!NOTE]
> استخدم `portfolio` اسماً للمجلد. إعدادات Nginx في الإنتاج تتوقع هذا الاسم.

---

## 🔧 التثبيت

### 1. إنشاء ملف البيئة

```bash
cp .env.example .env
# عدّل .env بقيمك
```

### 2. تثبيت الاعتماديات

```bash
pnpm install
```

> [!TIP]
> إذا فشل البناء بسبب إصدارات الاعتماديات، شغّل:
> `pnpm config list && pnpm install --no-frozen-lockfile`

### 3. تجهيز قاعدة البيانات

الترحيل منفصل عن البناء. شغّله مرة واحدة قبل أول تشغيل:

```bash
pnpm dlx prisma migrate deploy
pnpm dlx prisma generate
```

---

## 🏃 تشغيل المشروع

### التطوير المحلي

```bash
pnpm dev
```

افتح `http://localhost:3000`.

### التطوير الكامل مع Docker

استخدم Docker لتشغيل التطبيق مع جميع خدمات الخلفية:

```bash
docker compose -f b.dev.yml up -d --build
```

| الخدمة | العنوان |
| --- | --- |
| التطبيق | `http://localhost:3000` |
| PostgreSQL وMongoDB وRedis | تُعدّه Docker Compose تلقائياً |

---

## 🏗️ البناء للإنتاج

```bash
pnpm build
pnpm preview
```

للبناء الإنتاجي عبر Docker، انتقل إلى [النشر](Deployment-ar).

---

## 📱 منصات أخرى

- **تطبيق Electron لسطح المكتب:** `pnpm build:electron` — راجع [سطح المكتب والجوال](Desktop-and-Mobile-ar).
- **تطبيق Capacitor للجوال:** `pnpm generate` ثم `pnpm cap sync` — راجع [سطح المكتب والجوال](Desktop-and-Mobile-ar).

## 🔗 الخطوات التالية

- [⚙️ التكوين](Configuration-ar) — متغيرات البيئة والخدمات.
- [📦 النشر](Deployment-ar) — إعداد خادم الإنتاج.
- [🛠️ استكشاف الأخطاء](Troubleshooting-ar) — حلول المشكلات الشائعة.

</div>
