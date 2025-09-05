# دليل استخراج APK بالتفصيل الممل 📱

## الطريقة الأولى: استخدام ApkEasy (الأبسط على الإطلاق)

### الخطوة 1: تحضير الملفات
1. **اذهب إلى المسار:** `C:\Users\lenovo\Documents\natural-products-store`
2. **اضغط داخل المجلد** كليك يمين في مكان فارغ
3. **اختر "تحديد الكل"** أو اضغط `Ctrl + A`
4. **اضغط كليك يمين على الملفات المحددة**
5. **اختر "إرسال إلى" > "مجلد مضغوط (zip)"**
6. **سمي الملف:** `akka-store.zip`
7. **انتظر حتى ينتهي الضغط** (سيظهر ملف zip جديد)

### الخطوة 2: رفع إلى ApkEasy
1. **افتح متصفح الإنترنت** (Chrome, Firefox, Edge أي واحد)
2. **اكتب في شريط العنوان:** `apkeasy.com`
3. **اضغط Enter**
4. **ابحث عن زر "Upload Files"** أو **"رفع الملفات"**
5. **اضغط على الزر**
6. **ستفتح نافذة اختيار الملفات**
7. **انتقل إلى:** `C:\Users\lenovo\Documents\natural-products-store`
8. **اختر ملف** `akka-store.zip` **الذي أنشأته**
9. **اضغط "فتح" أو "Open"**
10. **انتظر رفع الملف** (قد يستغرق دقائق حسب سرعة الإنترنت)

### الخطوة 3: تكوين التطبيق
1. **بعد رفع الملف، ستظهر صفحة إعدادات**
2. **في خانة "App Name" اكتب:** `AKKA OR NATUREL`
3. **في خانة "Package Name" اكتب:** `com.akkaornaturel.app`
4. **في خانة "Version" اكتب:** `1.0`
5. **اختر أيقونة التطبيق:** ارفع صورة الشعار من مجلد `images`
6. **اضغط "Generate APK"** أو **"إنشاء APK"**

### الخطوة 4: تحميل APK
1. **انتظر عملية الإنشاء** (قد تستغرق 5-10 دقائق)
2. **ستظهر رسالة "APK Ready"** أو **"APK جاهز"**
3. **اضغط زر "Download APK"** أو **"تحميل APK"**
4. **اختر مكان الحفظ** (مثلاً سطح المكتب)
5. **انتظر انتهاء التحميل**

---

## الطريقة الثانية: استخدام Website 2 APK Builder

### الخطوة 1: إنشاء رابط محلي
1. **اضغط** `Windows + R`
2. **اكتب:** `cmd`
3. **اضغط Enter**
4. **في النافذة السوداء اكتب:**
   ```
   cd C:\Users\lenovo\Documents\natural-products-store
   ```
5. **اضغط Enter**
6. **اكتب:**
   ```
   python -m http.server 8000
   ```
7. **إذا لم يعمل، جرب:**
   ```
   py -m http.server 8000
   ```
8. **إذا لم يعمل أيضاً، حمل XAMPP من:** `apachefriends.org`

### الخطوة 2: استخدام Website 2 APK
1. **اذهب إلى:** `website2apk.com`
2. **في خانة "Website URL" اكتب:** `http://localhost:8000`
3. **في خانة "App Name" اكتب:** `AKKA OR NATUREL`
4. **اختر أيقونة التطبيق**
5. **اضغط "Create APK"**
6. **انتظر الإنشاء وحمل الملف**

---

## الطريقة الثالثة: استخدام Cordova (للمتقدمين)

### الخطوة 1: تثبيت Node.js
1. **اذهب إلى:** `nodejs.org`
2. **حمل النسخة LTS** (الموصى بها)
3. **شغل الملف المحمل**
4. **اتبع خطوات التثبيت** (Next, Next, Install)
5. **انتظر انتهاء التثبيت**
6. **أعد تشغيل الكمبيوتر**

### الخطوة 2: تثبيت Cordova
1. **اضغط** `Windows + R`
2. **اكتب:** `cmd`
3. **اضغط Enter**
4. **اكتب:**
   ```
   npm install -g cordova
   ```
5. **اضغط Enter وانتظر التثبيت**

### الخطوة 3: إنشاء مشروع Cordova
1. **في نافذة الأوامر اكتب:**
   ```
   cd C:\Users\lenovo\Documents
   ```
2. **اضغط Enter**
3. **اكتب:**
   ```
   cordova create AkkaApp com.akkaornaturel.app "AKKA OR NATUREL"
   ```
4. **اضغط Enter**
5. **اكتب:**
   ```
   cd AkkaApp
   ```
6. **اضغط Enter**

### الخطوة 4: نسخ ملفات المشروع
1. **افتح مجلد:** `C:\Users\lenovo\Documents\AkkaApp\www`
2. **احذف جميع الملفات الموجودة**
3. **انسخ جميع ملفات من:** `C:\Users\lenovo\Documents\natural-products-store`
4. **الصقها في مجلد** `www`

### الخطوة 5: إضافة منصة Android
1. **في نافذة الأوامر اكتب:**
   ```
   cordova platform add android
   ```
2. **اضغط Enter وانتظر**

### الخطوة 6: بناء APK
1. **اكتب:**
   ```
   cordova build android
   ```
2. **اضغط Enter وانتظر**
3. **ستجد ملف APK في:**
   `C:\Users\lenovo\Documents\AkkaApp\platforms\android\app\build\outputs\apk\debug\app-debug.apk`

---

## الطريقة الرابعة: استخدام Android Studio (الأكثر احترافية)

### الخطوة 1: تحميل وتثبيت Android Studio
1. **اذهب إلى:** `developer.android.com/studio`
2. **اضغط "Download Android Studio"**
3. **حمل الملف** (حجمه كبير، قد يستغرق وقت)
4. **شغل الملف المحمل**
5. **اتبع خطوات التثبيت:**
   - اضغط "Next"
   - اختر "Standard Installation"
   - اضغط "Next" حتى "Finish"
6. **انتظر تحميل المكونات الإضافية** (قد يستغرق ساعة)

### الخطوة 2: إنشاء مشروع جديد
1. **افتح Android Studio**
2. **اضغط "Create New Project"**
3. **اختر "Empty Activity"**
4. **اضغط "Next"**
5. **في "Name" اكتب:** `AKKA OR NATUREL`
6. **في "Package name" اكتب:** `com.akkaornaturel.app`
7. **اضغط "Finish"**

### الخطوة 3: إضافة WebView
1. **افتح ملف:** `app/src/main/res/layout/activity_main.xml`
2. **احذف المحتوى واكتب:**
   ```xml
   <?xml version="1.0" encoding="utf-8"?>
   <WebView xmlns:android="http://schemas.android.com/apk/res/android"
       android:id="@+id/webview"
       android:layout_width="match_parent"
       android:layout_height="match_parent" />
   ```

### الخطوة 4: تعديل MainActivity
1. **افتح:** `app/src/main/java/.../MainActivity.java`
2. **استبدل المحتوى بـ:**
   ```java
   package com.akkaornaturel.app;
   
   import android.app.Activity;
   import android.os.Bundle;
   import android.webkit.WebView;
   import android.webkit.WebViewClient;
   
   public class MainActivity extends Activity {
       @Override
       protected void onCreate(Bundle savedInstanceState) {
           super.onCreate(savedInstanceState);
           setContentView(R.layout.activity_main);
           
           WebView webView = findViewById(R.id.webview);
           webView.setWebViewClient(new WebViewClient());
           webView.getSettings().setJavaScriptEnabled(true);
           webView.loadUrl("file:///android_asset/index.html");
       }
   }
   ```

### الخطوة 5: إضافة ملفات المشروع
1. **انتقل إلى:** `app/src/main/assets`
2. **إذا لم يوجد مجلد assets، أنشئه**
3. **انسخ جميع ملفات من:** `C:\Users\lenovo\Documents\natural-products-store`
4. **الصقها في مجلد** `assets`

### الخطوة 6: بناء APK
1. **في Android Studio اضغط:** `Build > Build Bundle(s)/APK(s) > Build APK(s)`
2. **انتظر البناء**
3. **ستظهر رسالة "APK generated successfully"**
4. **اضغط "locate" للعثور على ملف APK**

---

## تثبيت APK على الهاتف

### الخطوة 1: تحضير الهاتف
1. **اذهب إلى إعدادات الهاتف**
2. **ابحث عن "الأمان" أو "Security"**
3. **ابحث عن "مصادر غير معروفة" أو "Unknown Sources"**
4. **فعل الخيار**

### الخطوة 2: نقل APK
1. **وصل الهاتف بالكمبيوتر بكابل USB**
2. **انسخ ملف APK إلى ذاكرة الهاتف**
3. **أو أرسله عبر البلوتوث**
4. **أو ارفعه على Google Drive وحمله على الهاتف**

### الخطوة 3: التثبيت
1. **افتح مدير الملفات على الهاتف**
2. **ابحث عن ملف APK**
3. **اضغط عليه**
4. **اضغط "تثبيت" أو "Install"**
5. **انتظر انتهاء التثبيت**
6. **اضغط "فتح" أو "Open"**

---

## استكشاف الأخطاء

### إذا لم تعمل الطريقة الأولى:
- تأكد من اتصال الإنترنت
- جرب متصفح آخر
- امسح cache المتصفح

### إذا لم تعمل الطريقة الثانية:
- تأكد من تثبيت Python
- جرب منفذ آخر (8080 بدلاً من 8000)
- تأكد من إغلاق برامج مكافحة الفيروسات مؤقتاً

### إذا لم تعمل الطريقة الثالثة:
- تأكد من تثبيت Node.js بشكل صحيح
- شغل Command Prompt كمدير
- تأكد من اتصال الإنترنت

### إذا لم تعمل الطريقة الرابعة:
- تأكد من مساحة كافية على القرص الصلب (10 جيجا على الأقل)
- تأكد من تحديث Windows
- أعد تشغيل الكمبيوتر بعد التثبيت

---

## التوصية النهائية

**للمبتدئين:** استخدم الطريقة الأولى (ApkEasy)
**للمتوسطين:** استخدم الطريقة الثانية (Website 2 APK)
**للمتقدمين:** استخدم الطريقة الثالثة (Cordova)
**للمحترفين:** استخدم الطريقة الرابعة (Android Studio)

**الأسرع:** الطريقة الأولى (30 دقيقة)
**الأبسط:** الطريقة الثانية (45 دقيقة)
**الأكثر تحكماً:** الطريقة الرابعة (3 ساعات)
