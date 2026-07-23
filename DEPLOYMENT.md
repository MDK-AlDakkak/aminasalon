# دليل نشر وتشغيل نظام أمينة لإدارة الصالونات (Amina Salon Management System)

هذا المستند يتضمن جميع خطوات الدليل التقني الشامل لنشر ونقل وتشغيل تطبيق صالون أمينة كـ **تطبيق كامل ومستقل (Full-Stack Independent Application)** يعمل بقواعد بيانات PostgreSQL/Prisma أو قاعدة بيانات مدمجة دون الاعتماد على خدمات خارجية.

---

## 🏗️ البنية التحتية وهيكلية المشروع

المشروع مبني كـ **Monorepo / Full-Stack App** يحتوي على:

1. **الواجهة الأمامية (Frontend)**:
   - React 19 + TypeScript + Vite
   - دعم كامل للغة العربية والديكور اليمين إلى اليسار (RTL)
   - تصميم متجاوب لجميع الشاشات وتدعم الوضع الداكن (Dark Mode)

2. **الخلفية والخدمات (Backend)**:
   - Node.js + Express.js + REST API
   - حماية بواسطة مصادقة JWT المشفرة وحفظ كلمات المرور بـ Bcrypt

3. **قواعد البيانات (Database)**:
   - مخطط Prisma ORM جاهز (`prisma/schema.prisma`)
   - ملفات الميجريشن والتحديثات تلقائياً (`database/migrations/0001_initial_schema.sql`)
   - دعم كامل للربط مع PostgreSQL أو MySQL أو SQLite

---

## 🚀 خيارات الاستضافة والتوصيات (Hosting Options)

| خيار الاستضافة | المزايا والقيود | الاستخدام الموصى به |
|---|---|---|
| **VPS (DigitalOcean, Hetzner, Linode, Vultr)** | خيار ممتاز لراحة كاملة وسرعة استجابة عالية تحكم كامل بـ Node.js و PostgreSQL | **الموصى به للإنتاج (Production)** |
| **Cloud Hosting (Render, Railway, Fly.io, Heroku)** | نشر تلقائي بمجرد رفع الكود إلى GitHub مع دعم PostgreSQL مدمج | **رائع للمشاريع الصغيرة والمتوسطة** |
| **Shared Hosting (cPanel)** | قيود على تشغيل Node.js وبناء الأصول مباشرة. يفضّل رفع النسخة المجمعة `dist/` | **غير موصى به إلا مع دعم Node App Manager** |

---

## 🔑 المتغيرات البيئية (Environment Variables)

قم بإنشاء ملف `.env` في المجلد الرئيسي واستخدم النواة التالية:

```env
# مفتاح تشفير JWT الحساس
JWT_SECRET="your_custom_jwt_secret_key_change_in_production"

# رابط الاتصال بقاعدة بيانات PostgreSQL
DATABASE_URL="postgresql://salon_user:salon_pass@localhost:5432/amina_salon_db?schema=public"

# منفذ الخادم البيئي
PORT=3000
NODE_ENV="production"
```

---

## 🛠️ خطوات التثبيت والتشغيل المحلي (Local Setup & Installation)

1. **فك الضغط وتثبيت الاعتمادات**:
   ```bash
   npm install
   ```

2. **تهيئتها مع قاعدة البيانات**:
   ```bash
   # تشغيل التهيئة الابتدائية أو الميجريشن لـ Prisma:
   npx prisma db push
   # أو تشغيل سكربت البذر الأولي:
   npx tsx database/seed.ts
   ```

3. **تشغيل خادم التطوير (Development Mode)**:
   ```bash
   npm run dev
   ```

4. **بناء وتجمِيع النسخة المستقلة للإنتاج (Production Build)**:
   ```bash
   npm run build
   ```

5. **تشغيل التطبيق في الإنتاج (Production Start)**:
   ```bash
   npm start
   ```

---

## 💾 كيفية أخذ نسخة احتياطية واسترجاع البيانات (Backups & Restore)

### 1. في حالة استخدام PostgreSQL:
```bash
# أخذ نسخة احتياطية
pg_dump -U salon_user -d amina_salon_db > backup_salon_$(date +%F).sql

# استرجاع البيانات
psql -U salon_user -d amina_salon_db < backup_salon_2026-07-22.sql
```

### 2. في حالة استخدام الملف المدمج (`database/data.json`):
قم بمسح أو حفظ نسخة من ملف `database/data.json` الموجود بمجلد المشروع.

---

## 🔒 حسابات الدخول الافتراضية النظامية

- **المدير العام (Admin)**: `admin` | كلمة المرور: `admin123`
- **مشرفة الاستقبال (Manager)**: `manager` | كلمة المرور: `manager123`
- **حساب العميلة (Client)**: `mona` | كلمة المرور: `client123`
