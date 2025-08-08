# آکادمی فنی و حرفه‌ای - پلتفرم آموزش آنلاین

پلتفرم جامع آموزش فنی و حرفه‌ای با ویدیوهای آموزشی، آزمون‌های آنلاین، کلاس‌های زنده و مشاوره تحصیلی

## ویژگی‌های کلیدی

### 🎓 بخش‌های آموزشی
- **ویدیوهای آموزشی**: تدریس مفهومی توسط اساتید مجرب
- **حل تمرین**: نمونه سوالات امتحانی و کنکور
- **آموزش‌های مهارت‌محور**: برای رشته‌های فنی مختلف
- **جزوات دیجیتال**: خلاصه‌نویسی‌ها، فرمول‌نامه‌ها و نکات کلیدی

### 📊 سیستم آزمون
- **آزمون‌های فصل به فصل**: ارزیابی مداوم پیشرفت
- **شبیه‌ساز امتحانات نهایی**: آمادگی کامل برای کنکور
- **کارنامه تحلیلی**: شناسایی نقاط قوت و ضعف
- **آزمون‌های آزمایشی**: تست مهارت‌ها

### 🔴 کلاس‌های زنده
- **جلسات رفع اشکال هفتگی**: تعامل مستقیم با اساتید
- **وبینارهای تخصصی**: موضوعات پیشرفته
- **مشاوره تحصیلی**: برنامه‌ریزی و انتخاب رشته

### 💰 سیستم فروش
- **بسته‌های آموزشی**: دوره‌های کامل با تخفیف
- **بسته‌های طلایی کنکور**: آمادگی جامع
- **پکیج‌های مهارت‌آموزی**: رشته‌های مختلف
- **اشتراک‌های دوره‌ای**: دسترسی محدود یا نامحدود

### 🌟 ویژگی‌های منحصر به فرد
- **سیستم مشاوره هوشمند**: انتخاب مسیر تحصیلی-شغلی
- **شبکه اجتماعی آموزشی**: تعامل دانش‌آموزان
- **اپلیکیشن موبایل**: دانلود و مشاهده آفلاین
- **مسابقات آموزشی**: جوایز انگیزشی

## ساختار فنی

### تکنولوژی‌های استفاده شده
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **UI Components**: Headless UI, Heroicons
- **Forms**: React Hook Form, Zod validation
- **State Management**: Zustand
- **Database**: Prisma ORM
- **Authentication**: NextAuth.js
- **Payment**: Stripe
- **Email**: Nodemailer

### ساختار پروژه
```
educational-platform/
├── app/                    # صفحات اصلی (App Router)
├── components/            # کامپوننت‌های قابل استفاده مجدد
├── lib/                   # توابع کمکی و پیکربندی
├── types/                 # تعریف انواع TypeScript
├── utils/                 # ابزارها و توابع عمومی
├── hooks/                 # هوک‌های سفارشی React
├── store/                 # مدیریت وضعیت
├── public/               # فایل‌های استاتیک
└── prisma/               # Schema و migrations پایگاه داده
```

## راه‌اندازی پروژه

### پیش‌نیازها
- Node.js 18+ 
- npm یا yarn
- PostgreSQL (برای پایگاه داده)

### نصب و راه‌اندازی

1. **کلون کردن پروژه**
```bash
git clone <repository-url>
cd educational-platform
```

2. **نصب dependencies**
```bash
npm install
# یا
yarn install
```

3. **تنظیم متغیرهای محیط**
```bash
cp .env.example .env.local
```

متغیرهای مورد نیاز:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/education_db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER="your-email@gmail.com"
EMAIL_SERVER_PASSWORD="your-app-password"
```

4. **راه‌اندازی پایگاه داده**
```bash
npx prisma migrate dev
npx prisma db seed
```

5. **اجرای پروژه**
```bash
npm run dev
# یا
yarn dev
```

پروژه در آدرس `http://localhost:3000` در دسترس خواهد بود.

## دستورات موجود

```bash
npm run dev          # اجرای محیط توسعه
npm run build        # ساخت نسخه تولید
npm run start        # اجرای نسخه تولید
npm run lint         # بررسی کیفیت کد
npm run type-check   # بررسی انواع TypeScript
```

## ساختار صفحات

### صفحه اصلی
- Hero section جذاب
- آمار و اعداد مهم
- دوره‌های محبوب
- دسته‌بندی رشته‌ها
- مزایای پلتفرم
- معرفی اساتید
- نظرات دانش‌آموزان

### صفحات کلیدی
- `/courses` - لیست دوره‌ها
- `/instructors` - معرفی اساتید
- `/tests` - سیستم آزمون
- `/live-classes` - کلاس‌های زنده
- `/dashboard` - پنل کاربری
- `/profile` - پروفایل کاربر

## ویژگی‌های طراحی

### طراحی RTL
- پشتیبانی کامل از راست به چپ
- فونت‌های فارسی (Vazirmatn)
- اعداد فارسی
- طرح‌بندی مناسب برای متن فارسی

### طراحی واکنش‌گرا
- موبایل فرست
- تبلت و دسکتاپ
- منوی همبرگری برای موبایل
- طرح‌بندی انعطاف‌پذیر

### تجربه کاربری
- انیمیشن‌های نرم
- Loading states
- Error handling
- Accessibility (a11y)

## مشارکت در پروژه

### راهنمای مشارکت
1. Fork کردن پروژه
2. ایجاد branch جدید (`git checkout -b feature/new-feature`)
3. Commit کردن تغییرات (`git commit -m 'Add new feature'`)
4. Push کردن به branch (`git push origin feature/new-feature`)
5. ایجاد Pull Request

### استانداردهای کد
- استفاده از TypeScript
- ESLint و Prettier
- کامنت‌گذاری مناسب
- تست نوشتن

## پشتیبانی

### اطلاعات تماس
- **ایمیل**: support@techacademy.ir
- **تلفن**: ۰۲۱-۱۲۳۴۵۶۷۸
- **آدرس**: تهران، خیابان ولیعصر

### مستندات
- [راهنمای کاربر](./docs/user-guide.md)
- [مستندات API](./docs/api.md)
- [راهنمای توسعه‌دهنده](./docs/developer.md)

## لایسنس

این پروژه تحت لایسنس MIT منتشر شده است. برای جزئیات بیشتر فایل [LICENSE](./LICENSE) را مطالعه کنید.

---

**آکادمی فنی و حرفه‌ای** - بهترین پلتفرم آموزش آنلاین برای رشته‌های فنی 🎓