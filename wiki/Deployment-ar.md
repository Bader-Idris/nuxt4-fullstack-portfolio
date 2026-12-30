<div dir="rtl">

# 📦 النشر

**🌐 اللغة:** [English](Deployment) · **العربية** · [Español](Deployment-es)

توضح هذه الصفحة كيفية تشغيل المشروع على خادم إنتاج مع Docker وSSL والنسخ الاحتياطي والبريد.

---

## 🐳 خيارات النشر

### الخيار أ: صورة Docker جاهزة (موصى به)

اسحب الصورة الجاهزة من [Docker Hub](https://hub.docker.com/r/baderidris/nuxt-portfolio) بدلاً من البناء على الخادم.

> [!CAUTION]
> لا تبنِ على خادم بذاكرة محدودة. للخوادم الضعيفة، اقرأ [weak_servers.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/weak_servers.md).

### الخيار ب: Docker في الإنتاج مع SSL

```bash
docker compose -f ./a.prod-certbot.yml up -d --build
```

### الخيار ج: قالب SSL آمن (موصى به للخوادم الجديدة)

يستخدم `compose.ssl.yaml` متغيرات بيئة لكل الأسرار.

```bash
cp .env.ssl.example .env.production
# املأ جميع القيم في .env.production
docker compose -f compose.ssl.yaml --env-file .env.production up -d
```

| المتغير | الوصف |
| --- | --- |
| `DOMAIN` | النطاق الجذر، مثلاً `baderidris.com` |
| `MAIL_HOSTNAME` | اسم خادم البريد، مثلاً `mail.baderidris.com` |
| `CERTBOT_EMAIL` | بريد لإشعارات Let's Encrypt |
| `MONGO_INITDB_ROOT_USERNAME` و`MONGO_INITDB_ROOT_PASSWORD` | حساب مسؤول MongoDB |
| `REDIS_PASSWORD` | كلمة مرور Redis |
| `POSTGRES_USER` و`POSTGRES_PASSWORD` و`POSTGRES_DB` | حساب PostgreSQL |
| `SESSION_SECRET` و`JWT_SECRET` | أسرار التوقيع |
| `NUXT_APP_SECRET` | سر توقيع روابط صور OG (32 حرفاً على الأقل). بدونه تعيد صور OG الخطأ 500. أنشئه بالأمر `npx nuxt-og-image generate-secret` |
| `GOOGLE_CLIENT_ID` و`GOOGLE_CLIENT_SECRET` | تسجيل الدخول عبر Google |
| `FACEBOOK_APP_ID` و`FACEBOOK_APP_SECRET` | تسجيل الدخول عبر Facebook |
| `SENDGRID_API_KEY` | مفتاح SendGrid |
| `MAIL_USER` و`MAIL_PASS` | حساب SMTP |

> [!IMPORTANT]
> يجب أن يكون اسم مجلد المشروع `portfolio`. إعدادات Nginx تبحث عن الحاويات في هذا المجلد.

---

## 🔒 شهادات SSL

- بعد أول نشر، أجبر Certbot على تجديد الشهادات بدون خيار `--staging`.
- سكربت التجديد هو `server/config/nginx/ssl_renew.sh`. عدّل المسارات فيه، ثم أضف مهمة cron:

```bash
crontab -e
# أضف هذا السطر:
0 12 * * * /home/bader/portfolio/server/config/nginx/ssl_renew.sh >> /var/log/cron.log 2>&1
```

---

## 💾 النسخ الاحتياطي

خدمة مخصصة (`db-backup`) تنسخ PostgreSQL وMongoDB كل 24 ساعة.

| العنصر | التفاصيل |
| --- | --- |
| **الجدول** | كل 24 ساعة |
| **الاحتفاظ** | 7 أيام (`DEFAULT_CLEANUP_TIME`) |
| **التخزين** | وحدة التخزين `backup-data` |
| **خارج الخادم** | S3 (اضبط متغيرات S3 في ملف compose) |

```bash
docker logs db-backup        # حالة النسخ الاحتياطي
docker exec db-backup ls -lh /backup   # عرض النسخ
```

اقرأ الخطة الكاملة في [docs/BACKUPS.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/BACKUPS.md).

---

## 📧 خادم البريد

يتضمن المشروع Docker Mailserver على `mail.baderidris.com`.

- سجلات DNS: MX وSPF وDKIM وDMARC وMTA-STS.
- الحماية: Fail2Ban والحصص.
- أدِر الحسابات بسكربت `setup` داخل حاوية `mail`.

الدليل الكامل: [docs/README.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/README.md).

---

## 🛡️ الأمان

يتضمن المشروع Fail2Ban لحظر هجمات التخمين وتقليل خطر DDoS. الإعدادات في `server/config/fail2ban/`.

اقرأ المزيد في [docs/SECURITY_HARDENING.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/SECURITY_HARDENING.md).

---

## ✅ بعد النشر

1. راجع السجلات: `docker compose ps` و`docker compose logs -f`.
2. افتح نطاقك واختبر تسجيل الدخول والدردشة والمدونة.
3. تأكد أن تجديد الشهادات يعمل.
4. تأكد أن حاوية النسخ الاحتياطي تنشئ نسخة.

## 🔗 صفحات ذات صلة

- [⚙️ التكوين](Configuration-ar)
- [💻 سطح المكتب والجوال](Desktop-and-Mobile-ar)
- [🛠️ استكشاف الأخطاء](Troubleshooting-ar)

</div>
