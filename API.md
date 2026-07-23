# توثيق واجهات برمجة التطبيقات (Amina Salon REST API Reference)

توثيق كامل لكافة نقاط النهاية (API Endpoints) الخاصة بخادم Express.js لنظام أمينة.

---

## 🔐 1. المصادقة والدخول (`/api/auth`)

### `POST /api/auth/login`
تسجيل دخول الإداريين والموظفات.
- **Request**: `{ "username": "admin", "password": "..." }`
- **Response**: `{ "token": "JWT_TOKEN", "user": { ... } }`

### `POST /api/auth/client-login`
تسجيل دخول العميلات إلى البوابة الخارجيّة.
- **Request**: `{ "username": "mona123", "password": "..." }`
- **Response**: `{ "token": "JWT_TOKEN", "user": { ... } }`

### `GET /api/auth/me`
التحقق من صحة رمز JWT واسترجاع بيانات المستخدم الحالي.
- **Header**: `Authorization: Bearer <TOKEN>`

---

## 👥 2. إدارة العميلات (`/api/customers`)

- `GET /api/customers`: استرجاع قائمة العميلات.
- `POST /api/customers`: إضافة عميلة جديدة وإنشاء حساب للبوابة تلقائياً.
- `PUT /api/customers/:id`: تحديث بيانات عميلة.
- `DELETE /api/customers/:id`: حذف عميلة.

---

## 🔑 3. حسابات البوابة (`/api/client-accounts`)

- `GET /api/client-accounts`: استرجاع حسابات الدخول للعميلات.
- `POST /api/client-accounts`: إنشاء حساب يدوي لعميلة.
- `POST /api/client-accounts/auto-create`: إنشاء آلي لحساب عميلة بكلمة مرور مؤقتة.
- `PUT /api/client-accounts/:id/status`: تفعيل أو إيقاف حساب عميلة.
- `GET /api/client-accounts/portal`: استرجاع المواعيد والفواتير والتنبيهات الخاصة بالعميلة المسجلة.
- `POST /api/client-accounts/reset-password`: تعيين كلمة مرور جديدة لعميلة.

---

## ✂️ 4. الأخصائيات والخدمات (`/api/employees` & `/api/services`)

- `GET /api/employees` | `POST` | `PUT` | `DELETE`: إدارة خبيرات التجميل.
- `GET /api/services` | `POST` | `PUT` | `DELETE`: إدارة قائمة الخدمات والأسعار.

---

## 📅 5. المواعيد والحجوزات (`/api/appointments`)

- `GET /api/appointments`: استرجاع جدول المواعيد النشطة والملغاة.
- `POST /api/appointments`: إضافة موعد جديد مع الفحص التلقائي لتعارض جدول الأخصائية.
- `PUT /api/appointments/:id`: تحديث الموعد أو الوقت أو الحالة.
- `DELETE /api/appointments/:id?action=cancel`: إلغاء موعد (يظل ظاهراً بلون باهت).
- `DELETE /api/appointments/:id?action=delete`: نقل الموعد إلى السلة.

---

## 💳 6. المبيعات والفواتير (`/api/sales`)

- `GET /api/sales`: استرجاع حركة المبيعات والفواتير.
- `POST /api/sales`: إصدار فاتورة جديدة ودعم تعديل الأسعار يدوياً والخصومات وطرق الدفع.
- `GET /api/sales/:id/invoice`: استرجاع فاتورة ضريبية منسقة للطباعة.

---

## 📊 7. التقارير والإعدادات والتصدير (`/api/reports`, `/api/settings`, `/api/export`)

- `GET /api/reports?period=daily|weekly|monthly`: استرجاع إحصائيات الإيرادات والمبيعات والمواعيد.
- `GET /api/settings` | `PUT /api/settings`: استرجاع وتحديث بيانات الصالون وشعار النظام.
- `GET /api/export/project-zip`: تنزيل ملف المشروع كاملاً بجميع ملفات المكونات والواجهة والخلفية بصيغة ZIP.
