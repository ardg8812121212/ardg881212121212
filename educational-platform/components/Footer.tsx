import Link from 'next/link'
import {
  AcademicCapIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'دوره‌های آموزشی',
      links: [
        { name: 'برق و الکترونیک', href: '/courses/electrical' },
        { name: 'مکانیک و ساخت', href: '/courses/mechanical' },
        { name: 'کامپیوتر و IT', href: '/courses/computer' },
        { name: 'خودرو و حمل‌ونقل', href: '/courses/automotive' },
        { name: 'مشاهده همه دوره‌ها', href: '/courses' }
      ]
    },
    {
      title: 'خدمات آموزشی',
      links: [
        { name: 'کلاس‌های آنلاین زنده', href: '/live-classes' },
        { name: 'آزمون‌های آنلاین', href: '/tests' },
        { name: 'مشاوره تحصیلی', href: '/consultation' },
        { name: 'جزوات دیجیتال', href: '/materials' },
        { name: 'اپلیکیشن موبایل', href: '/mobile-app' }
      ]
    },
    {
      title: 'پشتیبانی و راهنمایی',
      links: [
        { name: 'مرکز راهنمایی', href: '/help' },
        { name: 'سوالات متداول', href: '/faq' },
        { name: 'تماس با ما', href: '/contact' },
        { name: 'گزارش مشکل', href: '/report' },
        { name: 'راهنمای استفاده', href: '/guide' }
      ]
    },
    {
      title: 'آکادمی فنی',
      links: [
        { name: 'درباره ما', href: '/about' },
        { name: 'اساتید', href: '/instructors' },
        { name: 'اخبار و مقالات', href: '/blog' },
        { name: 'فرصت‌های شغلی', href: '/careers' },
        { name: 'همکاری با ما', href: '/partnership' }
      ]
    }
  ]

  const socialLinks = [
    { name: 'اینستاگرام', href: '#', icon: '📷' },
    { name: 'تلگرام', href: '#', icon: '📱' },
    { name: 'یوتیوب', href: '#', icon: '📺' },
    { name: 'لینکدین', href: '#', icon: '💼' }
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center space-x-2 space-x-reverse mb-6">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <AcademicCapIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">آکادمی فنی</h3>
                <p className="text-sm text-gray-400">پلتفرم آموزش آنلاین</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-400 mb-6 leading-relaxed">
              آکادمی فنی و حرفه‌ای، بهترین پلتفرم آموزش آنلاین برای دانش‌آموزان رشته‌های فنی با بیش از ۱۵ هزار دانش‌آموز موفق و اساتید مجرب.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 space-x-reverse">
                <PhoneIcon className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <span className="persian-numbers">۰۲۱-۱۲۳۴۵۶۷۸</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <EnvelopeIcon className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <span>info@techacademy.ir</span>
              </div>
              <div className="flex items-start space-x-3 space-x-reverse">
                <MapPinIcon className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <span>تهران، خیابان ولیعصر، پلاک ۱۲۳۴</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <ClockIcon className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <span>پشتیبانی ۲۴ ساعته، ۷ روز هفته</span>
              </div>
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-lg font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-xl font-semibold text-white mb-2">
                عضویت در خبرنامه
              </h4>
              <p className="text-gray-400">
                برای دریافت آخرین اخبار، دوره‌های جدید و تخفیف‌های ویژه عضو شوید
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="آدرس ایمیل شما"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              />
              <button className="btn-primary">
                عضویت
              </button>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 space-x-reverse mb-4 md:mb-0">
              <span className="text-gray-400">ما را دنبال کنید:</span>
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200"
                  title={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </Link>
              ))}
            </div>
            
            {/* App Download */}
            <div className="flex items-center space-x-3 space-x-reverse">
              <span className="text-gray-400">دانلود اپلیکیشن:</span>
              <Link href="#" className="hover:opacity-80 transition-opacity">
                <div className="bg-gray-800 rounded-lg px-3 py-2 text-sm">
                  <div className="text-white font-semibold">Google Play</div>
                </div>
              </Link>
              <Link href="#" className="hover:opacity-80 transition-opacity">
                <div className="bg-gray-800 rounded-lg px-3 py-2 text-sm">
                  <div className="text-white font-semibold">بازار</div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 bg-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-400 mb-4 md:mb-0">
              © {currentYear} آکادمی فنی و حرفه‌ای. تمامی حقوق محفوظ است.
            </div>
            
            <div className="flex items-center space-x-6 space-x-reverse text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-primary-400 transition-colors">
                حریم خصوصی
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-primary-400 transition-colors">
                شرایط استفاده
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-primary-400 transition-colors">
                کوکی‌ها
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-primary-400 transition-colors">
                نقشه سایت
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-gray-800 border-t border-gray-700">
        <div className="container-custom py-4">
          <div className="flex flex-wrap justify-center items-center gap-6">
            <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-400">
              <span>🔒</span>
              <span>پرداخت امن</span>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-400">
              <span>✅</span>
              <span>گواهینامه معتبر</span>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-400">
              <span>🏆</span>
              <span>برند مورد اعتماد</span>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-400">
              <span>📞</span>
              <span>پشتیبانی ۲۴/۷</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}