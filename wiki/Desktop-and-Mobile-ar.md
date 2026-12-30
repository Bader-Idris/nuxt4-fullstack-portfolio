<div dir="rtl">

# 💻 سطح المكتب والجوال

**🌐 اللغة:** [English](Desktop-and-Mobile) · **العربية** · [Español](Desktop-and-Mobile-es)

توضح هذه الصفحة كيفية بناء تطبيق Electron لسطح المكتب وتطبيق Capacitor للجوال وElectrobun.

---

## 🖥️ تطبيق Electron لسطح المكتب

أنشئ ملف البيئة:

```bash
cp .env.electron.example .env.electron
```

أوامر البناء:

| الأمر | الهدف |
| --- | --- |
| `pnpm build:electron` | المنصة الحالية |
| `pnpm build:electron:all` | Windows وmacOS وLinux |
| `pnpm build:electron:win` | Windows |
| `pnpm build:electron:mac` | macOS |
| `pnpm build:electron:linux` | Linux |
| `pnpm build:electron:dir` | مجلد غير مضغوط للاختبار |

> [!IMPORTANT]
> استخدم **Node.js 24 أو 26**.

### البناء على Linux

```bash
clear; pnpm config list && pnpm install --no-frozen-lockfile; pnpm run build:electron
```

تذهب الملفات إلى `release/<الإصدار>/<الإصدار>_<التاريخ>_<الوقت>_linux_*`:

| الصيغة | التثبيت |
| --- | --- |
| **DEB** | `sudo apt install ./<file>.deb` |
| **AppImage** | `chmod +x <file>.AppImage && ./<file>.AppImage` |
| **Snap** | `sudo snap install --dangerous <file>.snap` |
| **RPM** | `sudo rpm -i <file>.rpm` |

### السلوك على Linux

- يستخدم التطبيق X11 افتراضياً. في جلسة Wayland يعيد تشغيل نفسه بالمعامل `--ozone-platform=x11`.
  لاستخدام Wayland، مرّر `--ozone-platform=wayland` أو اضبط `ELECTRON_OZONE_PLATFORM_HINT=wayland`.
- أيقونة الصينية (tray) مفعّلة افتراضياً. تحتاج `libayatana-appindicator3` (أو `libappindicator3`).
- عند إغلاق النافذة يبقى التطبيق في الصينية. تحتوي قائمة الصينية على خيار لإيقاف ذلك.
  يُحفظ الاختيار في `settings.json` داخل مجلد بيانات المستخدم للتطبيق.

---

## 📱 تطبيق Capacitor للجوال

### الإعداد

```bash
pnpm dlx cap add android ios
cp .env.capacitor.example .env.capacitor
```

لنظام Android، ثبّت [Android Studio](https://developer.android.com/studio/install) واضبط:

- `ANDROID_HOME`
- `CAPACITOR_ANDROID_STUDIO_PATH`

> [!WARNING]
> تحتاج إشعارات الدفع إلى الملف `android/app/google-services.json`. بدونه قد يتعطل التطبيق.
> راجع [دليل الإشعارات في Capacitor](https://capacitorjs.com/docs/apis/push-notifications).

### البناء

```bash
pnpm generate
pnpm cap sync
pnpm cap open android   # أو: pnpm cap open ios
```

### الأيقونات

```bash
bunx capacitor-assets generate --assetPath "./app/assets" --ios --android
```

### إصلاح Android 15+

أضف هذا السطر إلى كل نمط `Theme.AppCompat.*` في `android/app/src/main/res/values/styles.xml`:

```xml
<item name="android:windowOptOutEdgeToEdgeEnforcement">true</item>
```

تفاصيل أكثر: [docs/capacitorjs/setup.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/capacitorjs/setup.md).

---

## ⚡ تطبيق Electrobun لسطح المكتب

Electrobun بديل خفيف لـ Electron يستخدم Bun وعارض الويب الخاص بالنظام.

```bash
bun run dev:electrobun       # تطوير مع HMR
bun run build:electrobun     # المنصة الحالية
bun run build:electrobun:all # Windows وmacOS وLinux
```

تذهب الملفات إلى `./release/electrobun/${version}_${timestamp}/`.

---

## 🔔 إشعار تحديث التطبيق

تتحقق تطبيقات Electron وCapacitor من GitHub Releases لمعرفة وجود إصدار أحدث.
تتخطى نسخ الويب هذا الفحص.

- يقرأ التطبيق أحدث إصدار من
  `https://api.github.com/repos/<owner>/<repo>/releases/latest` عند البدء ومرة واحدة كحد أقصى كل ساعة.
- يظهر الشريط عندما تكون علامة الإصدار أعلى من إصدار التطبيق المثبت
  (مثلاً العلامة `v3.5.3` مقابل التطبيق `3.5.2`).
- زر **عرض الإصدار** يفتح صفحة الإصدار في المتصفح الافتراضي. زر الإغلاق يخفي الشريط لهذه العلامة.
- يتم تجاهل الإصدارات المسودة والإصدارات الأولية والعلامات غير المتوافقة مع semver.
- يحتاج التطبيق إلى اتصال بالإنترنت بـ `api.github.com`. لا حاجة إلى رمز (token).
  حد GitHub هو 60 طلباً في الساعة لكل عنوان IP. الذاكرة المؤقتة لمدة ساعة تُبقي التطبيق تحت هذا الحد.

### التكوين

| الإعداد | القيمة |
| --- | --- |
| **علامة الإصدار** | `v<رئيسي>.<ثانوي>.<تصحيحي>`، مثلاً `v3.5.3`. انشره كإصدار عادي، لا مسودة ولا إصداراً أولياً. |
| **إصدار التطبيق** | `version` في `package.json`. يقرأه Electron عبر `msgRequestGetVersion`. يقرأه Capacitor من `appVersion` في `capacitor.config.js`، والذي يستخدم `package.json` أيضاً. |
| **مستودع الإصدارات** | `GITHUB_RELEASE_REPO=owner/repo` قبل البناء. الافتراضي: `Bader-Idris/nuxt4-fullstack-portfolio`. |

خطوات نشر إصدار جديد:

1. ارفع `version` في `package.json`.
2. أعد بناء التطبيق.
3. في Capacitor، شغّل `pnpm cap sync` لتحصل مشاريع Android وiOS على الإصدار الجديد.
4. انشر إصدار GitHub بالعلامة `v<الإصدار الجديد>`.

> [!NOTE]
> لا حاجة إلى صلاحية إضافية أو تغيير في سياسة أمان المحتوى (CSP).
> يستخدم Electron معالجي IPC الحاليين `msgRequestGetVersion` و`msgOpenExternalLink`.
> يستخدم Capacitor إضافتي `@capacitor/app` و`@capacitor/browser`.

## 🔗 صفحات ذات صلة

- [⚙️ التكوين](Configuration-ar)
- [🛠️ استكشاف الأخطاء](Troubleshooting-ar)

</div>
