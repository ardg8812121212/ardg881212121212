'use client'

import { motion } from 'framer-motion'
import {
  PlayCircleIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  DevicePhoneMobileIcon,
  TrophyIcon,
  AcademicCapIcon,
  UserGroupIcon,
  CheckCircleIcon,
  LightBulbIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'

export default function PlatformBenefits() {
  const benefits = [
    {
      id: 1,
      title: 'ویدیوهای آموزشی کیفیت بالا',
      description: 'تدریس مفهومی توسط بهترین اساتید کشور با کیفیت تصویر HD',
      icon: PlayCircleIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      id: 2,
      title: 'کلاس‌های آنلاین زنده',
      description: 'تعامل مستقیم با اساتید در جلسات رفع اشکال هفتگی',
      icon: ChatBubbleLeftRightIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      id: 3,
      title: 'دسترسی ۲۴/۷',
      description: 'یادگیری در هر زمان و مکان با امکان دانلود محتوا',
      icon: ClockIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      id: 4,
      title: 'اپلیکیشن موبایل',
      description: 'یادگیری در حین رفت و آمد با اپ اختصاصی',
      icon: DevicePhoneMobileIcon,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    },
    {
      id: 5,
      title: 'آزمون‌های جامع',
      description: 'شبیه‌ساز کنکور و آزمون‌های فصل به فصل با کارنامه تحلیلی',
      icon: TrophyIcon,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      id: 6,
      title: 'مشاوره تحصیلی',
      description: 'راهنمایی انتخاب رشته و برنامه‌ریزی تحصیلی',
      icon: LightBulbIcon,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100'
    },
    {
      id: 7,
      title: 'گواهینامه معتبر',
      description: 'دریافت گواهینامه پس از اتمام موفقیت‌آمیز دوره‌ها',
      icon: AcademicCapIcon,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      id: 8,
      title: 'شبکه اجتماعی یادگیری',
      description: 'ارتباط با سایر دانش‌آموزان و تشکیل گروه‌های مطالعه',
      icon: UserGroupIcon,
      color: 'text-teal-600',
      bgColor: 'bg-teal-100'
    }
  ]

  const guarantees = [
    {
      id: 1,
      title: 'ضمانت بازگشت وجه',
      description: 'تا ۳۰ روز بعد از خرید',
      icon: ShieldCheckIcon
    },
    {
      id: 2,
      title: 'پشتیبانی ۲۴ ساعته',
      description: 'پاسخگویی سریع به سوالات',
      icon: ChatBubbleLeftRightIcon
    },
    {
      id: 3,
      title: 'به‌روزرسانی مجانی',
      description: 'دسترسی به آخرین محتوا',
      icon: CheckCircleIcon
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-primary-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-2 mb-4">
            چرا <span className="text-gradient-primary">آکادمی فنی</span> را انتخاب کنید؟
          </h2>
          <p className="body-large text-gray-600 max-w-3xl mx-auto">
            ما بهترین تجربه یادگیری را با ترکیب تکنولوژی مدرن و روش‌های آموزشی نوین ارائه می‌دهیم
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group text-center"
            >
              {/* Icon */}
              <div className={`w-16 h-16 ${benefit.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <benefit.icon className={`w-8 h-8 ${benefit.color}`} />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
        >
          {/* Left Content */}
          <div className="space-y-6">
            <h3 className="heading-3">
              یادگیری <span className="text-gradient-primary">هوشمند</span> و 
              <span className="text-gradient-secondary"> شخصی‌سازی شده</span>
            </h3>
            <p className="body-regular text-gray-600">
              سیستم هوشمند ما مسیر یادگیری شما را بر اساس نقاط قوت و ضعف‌تان شخصی‌سازی می‌کند
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3 space-x-reverse">
                <CheckCircleIcon className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">تحلیل پیشرفت شخصی</h4>
                  <p className="text-gray-600 text-sm">ردیابی دقیق عملکرد و شناسایی نقاط قابل بهبود</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 space-x-reverse">
                <CheckCircleIcon className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">برنامه مطالعه اختصاصی</h4>
                  <p className="text-gray-600 text-sm">تنظیم برنامه مطالعه بر اساس هدف و زمان در دسترس</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 space-x-reverse">
                <CheckCircleIcon className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">پیشنهادات هوشمند</h4>
                  <p className="text-gray-600 text-sm">معرفی دوره‌ها و تمرین‌های مناسب براساس علایق</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">پیشرفت کلی</span>
                  <span className="text-sm font-semibold text-primary-600 persian-numbers">75%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '75%' }}></div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 persian-numbers">12</div>
                    <div className="text-xs text-gray-600">دوره تکمیل شده</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 persian-numbers">89</div>
                    <div className="text-xs text-gray-600">میانگین نمرات</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary-400 rounded-lg opacity-20"></div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-secondary-400 rounded-lg opacity-20"></div>
          </div>
        </motion.div>

        {/* Guarantees */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            تضمین‌های ما به شما
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {guarantees.map((guarantee, index) => (
              <motion.div
                key={guarantee.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <guarantee.icon className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{guarantee.title}</h4>
                <p className="text-gray-600 text-sm">{guarantee.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}