<div align="center" dir="rtl">

# 🚀 تطبيق المحفظة المتكامل (Full-Stack)

**منصة كاملة للمحفظة الشخصية والمدونة والتواصل في الوقت الفعلي، مبنية بـ Nuxt 4.**

[![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white)](https://nuxt.com)
[![Vue](https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com)
[![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?logo=electron&logoColor=white)](https://www.electronjs.org)
[![Capacitor](https://img.shields.io/badge/Capacitor-Mobile-119EFF?logo=capacitor&logoColor=white)](https://capacitorjs.com)

[🌐 الموقع](https://baderidris.com) · [💬 النقاشات](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/discussions) · [🐛 المشكلات](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/issues)

**🌐 اللغة:** [English](Home) · **العربية** · [Español](Home-es)

</div>

---

## ✨ ما يحتويه المشروع

| الميزة | التفاصيل |
| --- | --- |
| 🎨 **المحفظة** | المشاريع والمهارات وعروض ثلاثية الأبعاد باستخدام Three.js |
| ✍️ **المدونة** | محرر نصوص غني (TipTap) مع دعم كامل للمحتوى |
| 💬 **الدردشة الفورية** | دردشة عبر Socket.IO مع غرف |
| 📹 **مكالمات الصوت والفيديو** | مكالمات WebRTC بين المستخدمين |
| 🔐 **المصادقة** | جلسات آمنة وأدوار وتسجيل الدخول عبر Google وFacebook |
| 🔔 **الإشعارات** | إشعارات دفع للويب |
| 🌍 **اللغات** | الإنجليزية والإسبانية والعربية مع دعم الكتابة من اليمين إلى اليسار |
| 📱 **PWA** | تطبيق ويب قابل للتثبيت |
| 💻 **تطبيق سطح المكتب** | Electron لأنظمة Linux وWindows وmacOS، بالإضافة إلى Electrobun |
| 📲 **تطبيق الجوال** | Capacitor لنظامي Android وiOS |
| 🐳 **Docker** | حزمة كاملة مع PostgreSQL وMongoDB وRedis |
| 🛡️ **جاهز للإنتاج** | Nginx وSSL (Certbot) وFail2Ban ونسخ احتياطي يومي |

## 🧭 خريطة الويكي

| الصفحة | ما تجده فيها |
| --- | --- |
| [🚀 البدء](Getting-Started-ar) | المتطلبات والتثبيت وأول تشغيل |
| [⚙️ التكوين](Configuration-ar) | ملفات البيئة والمتغيرات والخدمات |
| [📦 النشر](Deployment-ar) | Docker في الإنتاج وSSL والنسخ الاحتياطي وخادم البريد |
| [💻 سطح المكتب والجوال](Desktop-and-Mobile-ar) | Electron وCapacitor وElectrobun وتحديثات التطبيق |
| [🛠️ استكشاف الأخطاء](Troubleshooting-ar) | المشكلات الشائعة وحلولها |

## ⚡ بدء سريع

```bash
git clone https://github.com/Bader-Idris/nuxt4-fullstack-portfolio.git ./portfolio
cd portfolio
cp .env.example .env
pnpm install
pnpm dlx prisma migrate deploy && pnpm dlx prisma generate
pnpm dev
```

> [!IMPORTANT]
> استخدم **Node.js 24 أو 26** و**pnpm**. الإصدار Node 18 لا يعمل.

للتهيئة الكاملة مع جميع خدمات الخلفية، شغّل Docker:

```bash
docker compose -f b.dev.yml up -d --build
```

ثم افتح `http://localhost:3000`.

## 🧱 التقنيات المستخدمة

| الطبقة | الأدوات |
| --- | --- |
| **الواجهة** | Nuxt 4 وVue 3 وTypeScript وPinia وVue I18n وThree.js وGSAP |
| **الخلفية** | Nitro وSocket.IO وPrisma وDrizzle ORM وMongoose |
| **البيانات** | PostgreSQL 18 وMongoDB 8 وRedis |
| **التطبيقات** | Electron وElectrobun وCapacitor 8 |
| **البنية التحتية** | Docker Compose وNginx وCertbot وFail2Ban وDocker Mailserver |

## 🤝 المجتمع

- اطرح الأسئلة وشارك الأفكار في [GitHub Discussions](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/discussions).
- أبلغ عن الأخطاء في [GitHub Issues](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/issues).
- اقرأ الدليل الكامل في [README بالعربية](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/README.ar.md).
