# التوقيع الرقمي المجاني (SignPath Foundation)

هذا المستودع عام ويحمل ترخيص MIT، وهو ما يؤهّله للتوقيع المجاني عبر
[SignPath Foundation](https://signpath.org) — وبعد التوقيع يختفي تحذير
«Windows protected your PC» عند جميع المستخدمين.

## الخطوات

### 1) إنشاء حساب وربط GitHub
1. افتح <https://signpath.io> واضغط **Sign up**.
2. اختر تسجيل الدخول عبر **GitHub** ووافق على الصلاحيات.

### 2) التقديم على برنامج Foundation
1. افتح <https://signpath.org> واضغط **Apply**.
2. املأ النموذج:
   - رابط المستودع: `https://github.com/mmoalabri01-hash/qr-reader`
   - الترخيص: MIT
   - وصف المشروع: تطبيق سطح مكتب عربي لقراءة الباركود ورموز QR يعمل دون إنترنت.
3. انتظر الموافقة (أيام إلى أسابيع).

### 3) إعداد المشروع داخل SignPath
بعد الموافقة، من لوحة SignPath:
1. **Projects** ← **Create project** ← الاسم `qr-reader`.
2. **Artifact configurations** ← أضف إعدادًا اسمه `windows-installer`:
   - النوع: **Installer / EXE**
   - الملف المتوقع: `QR-Reader-Setup-*.exe`
3. **Signing policies** ← أنشئ سياسة اسمها `release-signing` واربطها بالمشروع.
4. **API tokens** ← أنشئ توكنًا بصلاحية *submit signing request*.

### 4) إضافة الإعدادات إلى GitHub
في المستودع: **Settings ← Secrets and variables ← Actions**

| النوع | الاسم | القيمة |
|---|---|---|
| Secret | `SIGNPATH_API_TOKEN` | التوكن من SignPath |
| Variable | `SIGNPATH_ORGANIZATION_ID` | معرّف المؤسسة من SignPath |
| Variable | `SIGNPATH_PROJECT_SLUG` | `qr-reader` |
| Variable | `SIGNPATH_POLICY_SLUG` | `release-signing` |
| Variable | `SIGNPATH_ARTIFACT_CONFIG_SLUG` | `windows-installer` |

### 5) التشغيل
اذهب إلى **Actions ← Build & Sign Windows Installer ← Run workflow**.
بعد انتهاء البناء والتوقيع نزّل الملف من **Artifacts ← signed-installer**،
ثم ارفعه في صفحة الإصدار بدل الملف غير الموقّع.

## ملاحظات
- التوقيع الذاتي (self-signed) لا يزيل التحذير عند المستخدمين.
- حتى اكتمال التوقيع، استخدم النسخة المحمولة أو خطوة «More info ← Run anyway».
