<div dir="rtl">

# 🛠️ استكشاف الأخطاء

**🌐 اللغة:** [English](Troubleshooting) · **العربية** · [Español](Troubleshooting-es)

المشكلات الشائعة وحلولها.

---

## 🧰 مشكلات التثبيت

| المشكلة | الحل |
| --- | --- |
| فشل البناء بسبب Node قديم | استخدم **Node.js 24 أو 26**. شغّل `node -v` وتحقق من الإصدار. |
| فشل `pnpm install` في Docker | شغّل `pnpm config list && pnpm install --no-frozen-lockfile`. راجع [PNPM_STABILITY_GUIDE.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/PNPM_STABILITY_GUIDE.md). |
| فشل البناء على خادم ضعيف | اتبع [weak_servers.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/weak_servers.md). |
| جداول قاعدة البيانات مفقودة | شغّل `pnpm dlx prisma migrate deploy && pnpm dlx prisma generate`. |
| حاويات Docker لا تبدأ | تأكد من تثبيت Docker وDocker Compose وتشغيلهما. |
| المتغيرات لا تُطبَّق | تأكد من وجود ملف `.env` الصحيح واحتوائه على جميع القيم. |

---

## 💻 مشكلات سطح المكتب

| المشكلة | الحل |
| --- | --- |
| النافذة فارغة أو مفقودة على Linux | يعيد التطبيق التشغيل بـ X11 افتراضياً. تأكد أنك لا تفرض Wayland. لاستخدام Wayland، مرّر `--ozone-platform=wayland` أو اضبط `ELECTRON_OZONE_PLATFORM_HINT=wayland`. |
| أيقونة الصينية مفقودة على Linux | ثبّت `libayatana-appindicator3` أو `libappindicator3`. |
| بناء Snap تم تخطيه | ثبّت `snapcraft`. هدف snap يحتاجه مع `multipass`. |
| التطبيق يُغلق تماماً من الصينية | من قائمة الصينية، فعّل أو أوقف **Keep running in tray when window closes**. الإعداد في `settings.json` داخل مجلد بيانات المستخدم للتطبيق. |

---

## 📱 مشكلات الجوال

| المشكلة | الحل |
| --- | --- |
| التطبيق يتعطل عند البدء مع إشعارات الدفع | أضف `android/app/google-services.json`. راجع [دليل الإشعارات في Capacitor](https://capacitorjs.com/docs/apis/push-notifications). |
| التصميم غير صحيح على Android 15+ | أضف `<item name="android:windowOptOutEdgeToEdgeEnforcement">true</item>` إلى كل نمط `Theme.AppCompat.*` في `android/app/src/main/res/values/styles.xml`. |
| المشروع الأصلي يحمل إصداراً قديماً | غيّر `version` في `package.json` ثم شغّل `pnpm cap sync`. |

---

## 🔔 مشكلات شريط التحديث

| المشكلة | الحل |
| --- | --- |
| الشريط لا يظهر | تأكد أن علامة الإصدار أعلى من `version` في `package.json` وأنها ليست مسودة أو إصداراً أولياً. يحفظ التطبيق النتيجة في الذاكرة المؤقتة لمدة ساعة. |
| يظهر شريط لعلامة أُغلقت سابقاً | يتذكر التطبيق آخر علامة أُغلقت في `localStorage` بالمفتاح `portfolio:release-dismissed`. |
| فشل فحص الإصدار في fork | اضبط `GITHUB_RELEASE_REPO=owner/repo` قبل البناء. |

---

## 📚 مزيد من المساعدة

- [README بالعربية](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/README.ar.md)
- [مجلد docs](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/tree/main/docs)
- اسأل في [GitHub Discussions](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/discussions)
- افتح [issue](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/issues)

</div>
