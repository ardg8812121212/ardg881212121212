'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  StarIcon,
  ClockIcon,
  UsersIcon,
  PlayCircleIcon,
  BookOpenIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline'
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid'

export default function FeaturedCourses() {
  const featuredCourses = [
    {
      id: 1,
      title: 'ریاضی فنی پایه دوازدهم',
      description: 'تسلط کامل بر مباحث ریاضی فنی برای موفقیت در کنکور',
      instructor: 'مهندس احمد محمدی',
      thumbnail: '/images/courses/math-technical.jpg',
      price: 299000,
      originalPrice: 399000,
      rating: 4.8,
      totalReviews: 245,
      totalStudents: 1850,
      duration: 48, // hours
      totalLessons: 65,
      level: 'متوسط',
      category: 'ریاضی',
      tags: ['کنکور', 'فنی', 'ریاضی'],
      hasFreeTrial: true,
      isPopular: true
    },
    {
      id: 2,
      title: 'برق صنعتی و الکترونیک',
      description: 'از مبانی تا پیشرفته - آمادگی کامل برای بازار کار',
      instructor: 'مهندس سارا کریمی',
      thumbnail: '/images/courses/electrical.jpg',
      price: 450000,
      originalPrice: 550000,
      rating: 4.9,
      totalReviews: 189,
      totalStudents: 920,
      duration: 72,
      totalLessons: 95,
      level: 'پیشرفته',
      category: 'برق',
      tags: ['برق', 'صنعتی', 'الکترونیک'],
      hasFreeTrial: true,
      isPopular: false
    },
    {
      id: 3,
      title: 'مکانیک خودرو کاربردی',
      description: 'تعمیر و نگهداری خودرو از صفر تا صد',
      instructor: 'استاد رضا نوروزی',
      thumbnail: '/images/courses/automotive.jpg',
      price: 380000,
      originalPrice: 480000,
      rating: 4.7,
      totalReviews: 312,
      totalStudents: 1200,
      duration: 56,
      totalLessons: 78,
      level: 'مقدماتی',
      category: 'مکانیک',
      tags: ['مکانیک', 'خودرو', 'تعمیرات'],
      hasFreeTrial: true,
      isPopular: true
    },
    {
      id: 4,
      title: 'کامپیوتر و برنامه‌نویسی',
      description: 'مهارت‌های برنامه‌نویسی برای آینده شغلی روشن',
      instructor: 'مهندس علی حسینی',
      thumbnail: '/images/courses/programming.jpg',
      price: 520000,
      originalPrice: 650000,
      rating: 4.9,
      totalReviews: 428,
      totalStudents: 2100,
      duration: 84,
      totalLessons: 120,
      level: 'متوسط',
      category: 'کامپیوتر',
      tags: ['برنامه‌نویسی', 'کامپیوتر', 'فناوری'],
      hasFreeTrial: true,
      isPopular: true
    }
  ]

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price)
  }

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
            <span className="text-gradient-primary">محبوب‌ترین</span> دوره‌های آموزشی
          </h2>
          <p className="body-large text-gray-600 max-w-3xl mx-auto">
            با بهترین اساتید کشور و محتوای به‌روز، مهارت‌های موردنیاز برای موفقیت در کنکور و آینده شغلی‌تان را کسب کنید
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {featuredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="course-card relative"
            >
              {/* Popular Badge */}
              {course.isPopular && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="badge-warning">محبوب</span>
                </div>
              )}

              {/* Course Image */}
              <div className="relative overflow-hidden">
                <div className="course-image bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center">
                  <BookOpenIcon className="w-16 h-16 text-white opacity-50" />
                </div>
                
                {/* Free Trial Badge */}
                {course.hasFreeTrial && (
                  <div className="absolute bottom-4 left-4">
                    <span className="badge-success text-xs">
                      <PlayCircleIcon className="w-3 h-3 ml-1" />
                      نمونه رایگان
                    </span>
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <PlayCircleIcon className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Course Content */}
              <div className="course-content space-y-4">
                {/* Category & Level */}
                <div className="flex items-center justify-between">
                  <span className="badge-primary text-xs">{course.category}</span>
                  <span className="text-xs text-gray-500">{course.level}</span>
                </div>

                {/* Title */}
                <h3 className="course-title">{course.title}</h3>

                {/* Description */}
                <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>

                {/* Instructor */}
                <p className="course-instructor">{course.instructor}</p>

                {/* Rating & Reviews */}
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="flex items-center">
                    {renderStars(course.rating)}
                  </div>
                  <span className="text-sm text-gray-600 persian-numbers">
                    {course.rating} ({course.totalReviews} نظر)
                  </span>
                </div>

                {/* Meta Information */}
                <div className="course-meta">
                  <div className="flex items-center space-x-1 space-x-reverse text-gray-500">
                    <UsersIcon className="w-4 h-4" />
                    <span className="text-xs persian-numbers">{new Intl.NumberFormat('fa-IR').format(course.totalStudents)}</span>
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse text-gray-500">
                    <ClockIcon className="w-4 h-4" />
                    <span className="text-xs persian-numbers">{course.duration} ساعت</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {course.tags.map((tag) => (
                    <span key={tag} className="badge-secondary text-xs">{tag}</span>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="course-price">
                    <span className="persian-numbers">{formatPrice(course.price)}</span>
                    <span className="text-sm"> تومان</span>
                    {course.originalPrice && (
                      <div className="text-sm text-gray-500 line-through persian-numbers">
                        {formatPrice(course.originalPrice)} تومان
                      </div>
                    )}
                  </div>
                  
                  <Link 
                    href={`/courses/${course.id}`}
                    className="btn-primary text-sm py-2 px-4 group"
                  >
                    مشاهده
                    <ArrowLeftIcon className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Courses CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link href="/courses" className="btn-secondary group">
            مشاهده همه دوره‌ها
            <ArrowLeftIcon className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}