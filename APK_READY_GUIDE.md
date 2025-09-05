# دليل إنشاء APK جاهز للتثبيت 📱

## الطريقة الأسهل والأسرع (بدون برمجة) ⭐

### الخطوة 1: رفع التطبيق أونلاين
1. اذهب إلى **netlify.com**
2. اسحب مجلد `natural-products-store` بالكامل إلى الموقع
3. ستحصل على رابط مثل: `https://akka-or-naturel.netlify.app`

### الخطوة 2: تحويل إلى APK
1. اذهب إلى **pwabuilder.com**
2. أدخل الرابط من الخطوة الأولى
3. اضغط "Start" وانتظر التحليل
4. اختر "Android Package"
5. اضغط "Download Package"
6. ستحصل على ملف APK جاهز

### الخطوة 3: تثبيت على الهاتف
1. انقل ملف APK إلى هاتفك
2. فعل "مصادر غير معروفة" في الإعدادات
3. اضغط على ملف APK وثبته

## الطريقة البديلة: استخدام ApkOnline

### إذا لم تعمل الطريقة الأولى:
1. اذهب إلى **apkonline.net**
2. ارفع ملف `index.html` مع جميع الملفات
3. اختر "Convert to APK"
4. حمل APK الجاهز

## الطريقة الثالثة: Android Studio (للمطورين)

### إذا كان لديك Android Studio:
1. افتح Android Studio
2. اختر "New Project" > "Empty Activity"
3. في `MainActivity.java` أضف:
```java
WebView webView = findViewById(R.id.webview);
webView.loadUrl("file:///android_asset/index.html");
```
4. انسخ جميع ملفات المشروع إلى `assets/`
5. اضغط "Build APK"

## ملفات جاهزة للاستخدام ✅

تطبيقك يحتوي على:
- ✅ `manifest.json` - معلومات التطبيق
- ✅ `sw.js` - للعمل بدون إنترنت  
- ✅ `package.json` - معلومات المشروع
- ✅ `capacitor.config.ts` - إعدادات Capacitor
- ✅ جميع ملفات HTML/CSS/JS

## التوصية السريعة 🚀

**للحصول على APK خلال 10 دقائق:**
1. ارفع إلى Netlify (3 دقائق)
2. استخدم PWA Builder (5 دقائق)  
3. ثبت على هاتفك (2 دقيقة)

**اسم التطبيق:** AKKA OR NATUREL
**معرف التطبيق:** com.akkaornaturel.app
**الإصدار:** 1.0.0

## روابط مفيدة 🔗

- **Netlify:** https://netlify.com
- **PWA Builder:** https://pwabuilder.com
- **ApkOnline:** https://apkonline.net
- **Capacitor:** https://capacitorjs.com

## ملاحظات مهمة ⚠️

- التطبيق يعمل بدون إنترنت
- يحتوي على جميع المنتجات والصور
- روابط واتساب والتواصل تعمل
- تصميم متجاوب للهواتف
- يدعم اللغة العربية RTL
