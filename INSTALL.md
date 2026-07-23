# دليل التثبيت والتهيئة لنظام أمينة لإدارة الصالونات (Installation & Setup Guide)

تطبيق **أمينة (Amina Salon Management System)** هو نظام إدارة صالونات كامل ومستقل يعمل على خادم Node.js + Express مع واجهة أصلية مدمجة برياكت React 19 وقاعدة بيانات مستقلة.

---

## 📋 المتطلبات الأساسية للنظام (Prerequisites)

- **Node.js**: الإصدار 18.0.0 أو أحدث.
- **npm** أو **pnpm** أو **yarn**.
- **PostgreSQL**: الإصدار 14.0 أو أحدث (اختياري للإنتاج المستقل، أو استخدام محرك البيانات المدمج للتطوير المباشر).

---

## 🛠️ خطوات التثبيت بالتفصيل (Step-by-Step Installation)

### 1. استنساخ/تنزيل المجلد:
قم بفك الضغط عن ملف ZIP الخاص بالمشروع أو استنسخ المجلد:
```bash
cd amina-salon-management-system
```

### 2. تثبيت الحزم والمكتبات (Dependencies):
```bash
npm install
```

### 3. إعداد المتغيرات البيئية (Environment Configuration):
انسخ الملف النموذجي لإنشاء ملف `.env`:
```bash
cp .env.example .env
```
محتوى ملف `.env`:
```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_in_production
DATABASE_URL=postgresql://salon_user:salon_pass@localhost:5432/amina_salon_db?schema=public
```

### 4. تهيئة قاعدة البيانات وPrisma ORM:
```bash
# إنشاء الجداول والمخطط في PostgreSQL:
npx prisma db push

# أو لتشغيل الميجريشنز الرسمية:
npx prisma migrate dev --name init

# بذر البيانات الأولية والحسابات الافتراضية:
npx tsx database/seed.ts
```

### 5. تشغيل التطبيق في وضع التطوير (Development):
```bash
npm run dev
```
افتح المتصفح على العنوان: `http://localhost:3000`

---

## 🏭 التشغيل في وضع الإنتاج (Production Deployment)

```bash
# 1. بناء حزمة الإنتاج للواجهة والخادم:
npm run build

# 2. تشغيل الخادم المستقل:
npm start
```

---

## 🔑 الحسابات الافتراضية للوصول (Default Test Credentials)

| الدور (Role) | اسم المستخدم (Username) | كلمة المرور (Password) |
|---|---|---|
| **المدير العام (Admin)** | `admin` | `admin123` |
| **مشرفة الاستقبال (Manager)** | `salwa` | `manager123` |
| **حساب العميلة (Client)** | `mona` | `client123` |
