<div dir="rtl">

# ⚙️ التكوين

**🌐 اللغة:** [English](Configuration) · **العربية** · [Español](Configuration-es)

تشرح هذه الصفحة ملفات البيئة والمتغيرات الرئيسية.

---

## 📁 ملفات البيئة

| الملف | الاستخدام |
| --- | --- |
| `.env` | تطبيق الويب الرئيسي |
| `.env.electron` | تطبيق Electron لسطح المكتب |
| `.env.capacitor` | تطبيق Capacitor للجوال |
| `.env.production` | Docker في الإنتاج مع SSL |

ابدأ من ملفات المثال:

```bash
cp .env.example .env
cp .env.electron.example .env.electron
cp .env.capacitor.example .env.capacitor
```

> [!CAUTION]
> لا ترفع الأسرار الحقيقية إلى Git. أبقِ ملفات `.env` خارج Git.

---

## 🔑 المتغيرات الرئيسية

### التطبيق

| المتغير | الوصف |
| --- | --- |
| `DOMAIN_NAME` | عنوان الموقع العام، مثلاً `https://baderidris.com` |
| `NUXT_SITE_URL` | العنوان المستخدم لتحسين محركات البحث (SEO) وخريطة الموقع |
| `NUXT_SITE_NAME` | اسم الموقع |
| `SOCKET_URL` | عنوان WebSocket الخاص بـ Socket.IO |
| `SESSION_SECRET` | سر توقيع الجلسات |
| `JWT_SECRET` | سر توقيع رموز JWT |
| `NUXT_APP_SECRET` | سر توقيع روابط صور OG (32 حرفاً على الأقل). أنشئه بالأمر `npx nuxt-og-image generate-secret` |

### قواعد البيانات والتخزين المؤقت

| المتغير | الوصف |
| --- | --- |
| `POSTGRES_USER` و`POSTGRES_PASSWORD` و`POSTGRES_DB` | اتصال PostgreSQL |
| `MONGO_INITDB_ROOT_USERNAME` و`MONGO_INITDB_ROOT_PASSWORD` | حساب مسؤول MongoDB |
| `REDIS_URL` | عنوان اتصال Redis |

### البريد والإشعارات

| المتغير | الوصف |
| --- | --- |
| `MAIL_HOST` و`MAIL_USER` و`MAIL_PASS` و`MAIL_FROM` | حساب SMTP للبريد الصادر |
| `VAPID_PUBLIC_KEY` و`VAPID_PRIVATE_KEY` | مفاتيح إشعارات الدفع للويب. أنشئها بالأمر `pnpm vapid-generate` |
| `SENDGRID_API_KEY` | مفتاح SendGrid للبريد المعاملاتي (اختياري) |

### تسجيل الدخول

| المتغير | الوصف |
| --- | --- |
| `GOOGLE_CLIENT_ID` و`GOOGLE_CLIENT_SECRET` | تسجيل الدخول عبر Google |
| `FACEBOOK_CLIENT_ID` و`FACEBOOK_CLIENT_SECRET` | تسجيل الدخول عبر Facebook |

### التحليلات (اختياري)

| المتغير | الوصف |
| --- | --- |
| `GOOGLE_TAG_MANAGER_ID` | Google Tag Manager |
| `GOOGLE_ANALYTICS_MEASUREMENT_ID` | Google Analytics |
| `CLARITY_ID` | Microsoft Clarity |

### إشعار تحديث التطبيق

| المتغير | القيمة الافتراضية | الوصف |
| --- | --- | --- |
| `GITHUB_RELEASE_REPO` | `Bader-Idris/nuxt4-fullstack-portfolio` | مستودع GitHub (`owner/repo`) الذي تتحقق منه تطبيقات سطح المكتب والجوال للإصدارات الجديدة |

> [!NOTE]
> اضبط `GITHUB_RELEASE_REPO` في `.env.electron` أو `.env.capacitor` أو `.env` **قبل البناء**. راجع [سطح المكتب والجوال](Desktop-and-Mobile-ar#-إشعار-تحديث-التطبيق).

---

## 🛠️ مؤشرات المنصة

يقرأ Nuxt هذه المؤشرات وقت البناء:

| المتغير | التأثير |
| --- | --- |
| `IS_ELECTRON=true` | بناء تطبيق Electron لسطح المكتب |
| `IS_CAPACITOR=true` | بناء تطبيق Capacitor للجوال |
| `IS_ELECTROBUN=true` | البناء عبر Electrobun |
| `NUXT_SSR=false` | تعطيل العرض على الخادم |
| `NUXT_GZIP=false` | تعطيل ضغط gzip وbrotli للملفات |

سكربتات البناء في `package.json` تضبط هذه المؤشرات عنك. لا تحتاج إلى ضبطها يدوياً.

---

## 🗄️ مستخدم مسؤول

لجعل مستخدم مسؤولاً، حدّث الدور في MongoDB:

```js
db.users.updateOne(
  { "email": "contact@baderidris.com" },
  { $set: { "role": "admin" } }
)
```

---

## 📚 وثائق إضافية

- [إعداد خادم البريد](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/README.md)
- [النسخ الاحتياطي](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/BACKUPS.md)
- [تقوية الأمان](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/SECURITY_HARDENING.md)
- [إعداد Capacitor](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/capacitorjs/setup.md)

</div>
