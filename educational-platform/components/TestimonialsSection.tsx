'use client'

import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/24/solid'
import { StarIcon as StarOutlineIcon, QuoteIcon } from '@heroicons/react/24/outline'

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: 'محمد رضایی',
      grade: 'دوازدهم برق',
      avatar: '/images/students/mohammad.jpg',
      rating: 5,
      text: 'با کمک دوره‌های آکادمی فنی، توانستم در کنکور فنی رتبه برتر کسب کنم. روش تدریس اساتید فوق‌العاده بود و ویدیوها کیفیت بالایی داشتند.',
      achievement: 'رتبه ۲۵ کنکور فنی ۱۴۰۲',
      course: 'بسته جامع کنکور برق'
    },
    {
      id: 2,
      name: 'فاطمه احمدی',
      grade: 'یازدهم کامپیوتر',
      avatar: '/images/students/fatemeh.jpg',
      rating: 5,
      text: 'کلاس‌های آنلاین و امکان رفع اشکال مستقیم با اساتید، تجربه‌ای شگفت‌انگیز بود. الان احساس می‌کنم آماده‌ام برای کنکور.',
      achievement: 'نمره ۱۹ در درس تخصصی',
      course: 'برنامه‌نویسی پایه'
    },
    {
      id: 3,
      name: 'علی کریمی',
      grade: 'دوازدهم مکانیک',
      avatar: '/images/students/ali.jpg',
      rating: 5,
      text: 'استاد نوروزی واقعاً عالی تدریس می‌کرد. تمام مفاهیم پیچیده رو به راحتی فهمیدم. حالا می‌تونم ماشین‌ها رو تعمیر کنم!',
      achievement: 'قبولی در دانشگاه صنعتی',
      course: 'مکانیک خودرو پیشرفته'
    },
    {
      id: 4,
      name: 'سارا محمدی',
      grade: 'دهم صنایع غذایی',
      avatar: '/images/students/sara.jpg',
      rating: 4,
      text: 'محتوای دوره‌ها خیلی جامع و کاربردی بود. آزمون‌های آنلاین هم کمک زیادی به تقویت یادگیری‌م کرد.',
      achievement: 'بهترین دانش‌آموز کلاس',
      course: 'مبانی صنایع غذایی'
    },
    {
      id: 5,
      name: 'حسین عباسی',
      grade: 'دوازدهم شیمی',
      avatar: '/images/students/hossein.jpg',
      rating: 5,
      text: 'مشاوره تحصیلی که دریافت کردم کمک زیادی کرد تا مسیر درستی رو انتخاب کنم. الان مطمئنم که رشته‌ای که انتخاب کردم مناسبمه.',
      achievement: 'قبولی در رشته مطلوب',
      course: 'مشاوره انتخاب رشته'
    },
    {
      id: 6,
      name: 'مریم نوری',
      grade: 'یازدهم الکترونیک',
      avatar: '/images/students/maryam.jpg',
      rating: 5,
      text: 'اپلیکیشن موبایل عالی بود. می‌تونستم تو مترو هم درس بخونم. این انعطاف‌پذیری برای من خیلی مهم بود.',
      achievement: 'پیشرفت ۹۰٪ در دروس',
      course: 'الکترونیک کاربردی'
    }
  ]

  const renderStars = (rating: number) => {
    const stars = []
    for (let i = 0; i < 5; i++) {
      if (i < rating) {
        stars.push(<StarIcon key={i} className="w-5 h-5 text-yellow-400" />)
      } else {
        stars.push(<StarOutlineIcon key={i} className="w-5 h-5 text-gray-300" />)
      }
    }
    return stars
  }

  return (
    <section className="py-20 bg-gray-50">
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
            داستان‌های <span className="text-gradient-primary">موفقیت</span> دانش‌آموزان
          </h2>
          <p className="body-large text-gray-600 max-w-3xl mx-auto">
            ببینید دانش‌آموزان ما چگونه با کمک آکادمی فنی به اهدافشان رسیده‌اند
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-hover relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                <QuoteIcon className="w-4 h-4 text-primary-600" />
              </div>

              <div className="p-6">
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Student Info */}
                <div className="flex items-center space-x-4 space-x-reverse">
                  {/* Avatar */}
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm">
                      {testimonial.name.split(' ')[0].charAt(0)}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.grade}</p>
                    <p className="text-xs text-primary-600 font-medium">{testimonial.course}</p>
                  </div>
                </div>

                {/* Achievement Badge */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                    🏆 {testimonial.achievement}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-2 persian-numbers">4.9</div>
                <div className="text-sm text-gray-600">میانگین رضایت</div>
                <div className="flex justify-center mt-2">
                  {renderStars(5)}
                </div>
              </div>
              
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-2 persian-numbers">98%</div>
                <div className="text-sm text-gray-600">نرخ موفقیت</div>
                <div className="text-xs text-green-600 mt-1">در کنکور فنی</div>
              </div>
              
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-2 persian-numbers">15,000+</div>
                <div className="text-sm text-gray-600">دانش‌آموز موفق</div>
                <div className="text-xs text-blue-600 mt-1">از سال ۱۴۰۰</div>
              </div>
              
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-2 persian-numbers">24/7</div>
                <div className="text-sm text-gray-600">پشتیبانی</div>
                <div className="text-xs text-purple-600 mt-1">رفع اشکال</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Video Testimonials CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              می‌خواهید داستان موفقیت خودتان را به اشتراک بگذارید؟
            </h3>
            <p className="text-gray-600 mb-6">
              اگر شما هم با کمک آکادمی فنی به موفقیت رسیده‌اید، داستان‌تان را برای ما بفرستید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                ارسال داستان موفقیت
              </button>
              <button className="btn-secondary">
                مشاهده ویدیوهای دانش‌آموزان
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}