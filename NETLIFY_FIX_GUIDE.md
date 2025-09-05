# حل مشكلة خطأ 415 في Netlify 🔧

## سبب المشكلة:
خطأ 415 (Unsupported Media Type) يحدث عادة بسبب:
- رفع ملفات بصيغة غير مدعومة
- مشكلة في المتصفح أو الاتصال
- حجم الملفات كبير جداً

## الحلول البديلة السريعة:

### الحل الأول: استخدام GitHub Pages
1. **إنشاء حساب GitHub:**
   - اذهب إلى github.com
   - اضغط "Sign up" وأنشئ حساب مجاني

2. **إنشاء مستودع جديد:**
   - اضغط "New repository"
   - اسم المستودع: `akka-or-naturel-store`
   - فعل "Public"
   - اضغط "Create repository"

3. **رفع الملفات:**
   - اضغط "uploading an existing file"
   - اسحب جميع ملفات المشروع (ليس المجلد، الملفات فقط)
   - اضغط "Commit changes"

4. **تفعيل GitHub Pages:**
   - اذهب إلى Settings > Pages
   - اختر "Deploy from a branch"
   - اختر "main" branch
   - اضغط "Save"
   - ستحصل على رابط: `https://username.github.io/akka-or-naturel-store`

### الحل الثاني: Vercel
1. **اذهب إلى vercel.com**
2. **اضغط "Start Deploying"**
3. **اختر "Browse" وحدد ملفات المشروع**
4. **اضغط "Deploy"**

### الحل الثالث: Firebase Hosting
1. **اذهب إلى firebase.google.com**
2. **أنشئ مشروع جديد**
3. **اختر "Hosting"**
4. **ارفع الملفات**

### الحل الرابع: إصلاح مشكلة Netlify
1. **جرب متصفح آخر** (Chrome, Firefox, Edge)
2. **امسح cache المتصفح**
3. **تأكد من الاتصال بالإنترنت**
4. **جرب رفع ملف واحد أولاً** (index.html فقط)
5. **إذا نجح، ارفع باقي الملفات تدريجياً**

## التوصية السريعة:
**استخدم GitHub Pages** - الأسهل والأسرع:
1. github.com > Sign up
2. New repository > akka-or-naturel-store
3. Upload files (جميع ملفات المشروع)
4. Settings > Pages > Deploy from main branch
5. احصل على الرابط واستخدمه في PWA Builder

## ملاحظة مهمة:
بمجرد حصولك على رابط من أي من هذه المنصات، يمكنك استخدامه في:
- **PWA Builder** لإنشاء APK
- **ApkOnline** كبديل
- **تثبيت مباشر** على الهاتف كـ PWA
