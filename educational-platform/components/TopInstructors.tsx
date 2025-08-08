'use client'

import { motion } from 'framer-motion'
import { 
  StarIcon,
  AcademicCapIcon,
  UsersIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline'
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid'
import Link from 'next/link'

export default function TopInstructors() {
  const instructors = [
    {
      id: 1,
      name: 'دکتر احمد محمدی',
      title: 'متخصص ریاضی فنی',
      bio: 'دکترای مهندسی برق از دانشگاه شریف با ۱۵ سال تجربه تدریس',
      avatar: '/images/instructors/ahmad.jpg',
      expertise: ['ریاضی فنی', 'فیزیک', 'مدارات الکتریکی'],
      rating: 4.9,
      totalStudents: 2850,
      totalCourses: 12,
      experience: 15,
      education: ['دکترای مهندسی برق - شریف', 'فوق‌لیسانس ریاضی کاربردی'],
      achievements: ['برترین استاد سال ۱۴۰۲', 'نویسنده ۳ کتاب تخصصی']
    },
    {
      id: 2,
      name: 'مهندس سارا کریمی',
      title: 'استاد برق صنعتی',
      bio: 'مهندس برق صنعتی با تجربه کار در پروژه‌های بزرگ ملی',
      avatar: '/images/instructors/sara.jpg',
      expertise: ['برق صنعتی', 'کنترل صنعتی', 'PLC'],
      rating: 4.8,
      totalStudents: 1920,
      totalCourses: 8,
      experience: 12,
      education: ['کارشناسی ارشد برق - تهران', 'مدرک‌های تخصصی بین‌المللی'],
      achievements: ['مدرس برگزیده صنعت', 'سابقه کار در شرکت‌های معتبر']
    },
    {
      id: 3,
      name: 'استاد رضا نوروزی',
      title: 'متخصص مکانیک خودرو',
      bio: 'کارشناس ارشد مکانیک با ۲۰ سال تجربه در صنعت خودرو',
      avatar: '/images/instructors/reza.jpg',
      expertise: ['مکانیک خودرو', 'تعمیرات', 'دیاگ خودرو'],
      rating: 4.7,
      totalStudents: 1580,
      totalCourses: 10,
      experience: 20,
      education: ['کارشناسی ارشد مکانیک', 'دوره‌های تخصصی خودروسازان'],
      achievements: ['مدرس رسمی ایران‌خودرو', 'کارشناس رسمی قوه قضائیه']
    },
    {
      id: 4,
      name: 'مهندس علی حسینی',
      title: 'برنامه‌نویس ارشد',
      bio: 'مهندس کامپیوتر و توسعه‌دهنده نرم‌افزار با ۱۰ سال تجربه',
      avatar: '/images/instructors/ali.jpg',
      expertise: ['برنامه‌نویسی', 'وب', 'موبایل'],
      rating: 4.9,
      totalStudents: 3200,
      totalCourses: 15,
      experience: 10,
      education: ['کارشناسی ارشد کامپیوتر', 'دوره‌های پیشرفته برنامه‌نویسی'],
      achievements: ['توسعه‌دهنده اپلیکیشن‌های موفق', 'مدرس در شرکت‌های فناوری']
    }
  ]

  const renderStars = (rating: number) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarSolidIcon key={i} className="w-4 h-4 text-yellow-400" />)
    }

    if (hasHalfStar) {
      stars.push(<StarSolidIcon key="half" className="w-4 h-4 text-yellow-400 opacity-50" />)
    }

    const remainingStars = 5 - Math.ceil(rating)
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<StarIcon key={`empty-${i}`} className="w-4 h-4 text-gray-300" />)
    }

    return stars
  }

  return (
    <section className="py-20 bg-white">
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
            <span className="text-gradient-primary">بهترین اساتید</span> کشور
          </h2>
          <p className="body-large text-gray-600 max-w-3xl mx-auto">
            از اساتید مجرب و متخصص که سال‌ها تجربه تدریس و کار در صنعت دارند، بیاموزید
          </p>
        </motion.div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {instructors.map((instructor, index) => (
            <motion.div
              key={instructor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-hover group text-center"
            >
              {/* Avatar */}
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full mx-auto flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  <AcademicCapIcon className="w-12 h-12 text-white" />
                </div>
                
                {/* Online indicator */}
                <div className="absolute bottom-2 right-1/2 transform translate-x-1/2 translate-y-1/2">
                  <div className="w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Name & Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors duration-300">
                {instructor.name}
              </h3>
              <p className="text-primary-600 font-medium mb-3">{instructor.title}</p>

              {/* Bio */}
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{instructor.bio}</p>

              {/* Rating */}
              <div className="flex items-center justify-center space-x-1 space-x-reverse mb-4">
                <div className="flex items-center">
                  {renderStars(instructor.rating)}
                </div>
                <span className="text-sm text-gray-600 persian-numbers mr-2">
                  {instructor.rating}
                </span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6 text-center">
                <div>
                  <div className="text-lg font-bold text-gray-900 persian-numbers">
                    {new Intl.NumberFormat('fa-IR').format(instructor.totalStudents)}
                  </div>
                  <div className="text-xs text-gray-600">دانش‌آموز</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900 persian-numbers">
                    {instructor.experience}
                  </div>
                  <div className="text-xs text-gray-600">سال تجربه</div>
                </div>
              </div>

              {/* Expertise Tags */}
              <div className="flex flex-wrap gap-1 justify-center mb-6">
                {instructor.expertise.slice(0, 2).map((skill) => (
                  <span key={skill} className="badge-primary text-xs">
                    {skill}
                  </span>
                ))}
                {instructor.expertise.length > 2 && (
                  <span className="badge-secondary text-xs">
                    +{instructor.expertise.length - 2}
                  </span>
                )}
              </div>

              {/* View Profile Button */}
              <Link 
                href={`/instructors/${instructor.id}`}
                className="btn-ghost text-sm py-2 px-4 w-full group"
              >
                مشاهده پروفایل
                <ArrowLeftIcon className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              می‌خواهید استاد ما باشید؟
            </h3>
            <p className="text-gray-600 mb-6">
              در آکادمی فنی ما، به تیم اساتید برجسته بپیوندید و تجربه‌تان را با دیگران به اشتراک بگذارید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/instructor-application" className="btn-primary">
                درخواست همکاری
              </Link>
              <Link href="/instructors" className="btn-secondary">
                مشاهده همه اساتید
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <AcademicCapIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 persian-numbers">50+</div>
              <div className="text-sm text-gray-600">استاد مجرب</div>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <StarIcon className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 persian-numbers">4.8</div>
              <div className="text-sm text-gray-600">میانگین رضایت</div>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <UsersIcon className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 persian-numbers">15000+</div>
              <div className="text-sm text-gray-600">دانش‌آموز موفق</div>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <StarSolidIcon className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 persian-numbers">98%</div>
              <div className="text-sm text-gray-600">نرخ موفقیت</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}