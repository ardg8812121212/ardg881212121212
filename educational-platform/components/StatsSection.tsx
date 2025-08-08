'use client'

import { motion } from 'framer-motion'
import { 
  UsersIcon,
  BookOpenIcon,
  StarIcon,
  TrophyIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

export default function StatsSection() {
  const stats = [
    {
      id: 1,
      name: 'دانش‌آموز موفق',
      value: '15,000+',
      icon: UsersIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      description: 'در سراسر کشور'
    },
    {
      id: 2,
      name: 'دوره آموزشی',
      value: '200+',
      icon: BookOpenIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      description: 'تخصصی و کاربردی'
    },
    {
      id: 3,
      name: 'ساعت ویدیو',
      value: '5,000+',
      icon: ClockIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      description: 'محتوای آموزشی'
    },
    {
      id: 4,
      name: 'استاد مجرب',
      value: '50+',
      icon: StarIcon,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      description: 'با تجربه بالا'
    },
    {
      id: 5,
      name: 'نرخ موفقیت',
      value: '98%',
      icon: TrophyIcon,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      description: 'در کنکور فنی'
    },
    {
      id: 6,
      name: 'رضایت دانش‌آموزان',
      value: '99%',
      icon: CheckCircleIcon,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
      description: 'نظرسنجی ۲۰۲۴'
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-3 mb-4">
            اعداد و ارقامی که <span className="text-gradient-primary">صحبت می‌کنند</span>
          </h2>
          <p className="body-regular text-gray-600 max-w-2xl mx-auto">
            آکادمی فنی و حرفه‌ای ما با افتخار، بهترین نتایج را برای دانش‌آموزان به ارمغان آورده است
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative">
                {/* Icon Container */}
                <div className={`w-16 h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>

                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 w-16 h-16 mx-auto"></div>
              </div>

              {/* Stat Value */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 persian-numbers"
              >
                {stat.value}
              </motion.div>

              {/* Stat Name */}
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {stat.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-4 space-x-reverse bg-gradient-to-r from-primary-50 to-secondary-50 rounded-full px-8 py-4">
            <div className="flex -space-x-2 space-x-reverse">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center"
                >
                  <UsersIcon className="w-5 h-5 text-gray-600" />
                </div>
              ))}
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">
                ۱۰۰+ دانش‌آموز امروز عضو شدند
              </p>
              <p className="text-xs text-gray-600">
                شما هم جزو موفق‌ترین‌ها باشید
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}