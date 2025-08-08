'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  CpuChipIcon,
  WrenchScrewdriverIcon,
  BoltIcon,
  ComputerDesktopIcon,
  CogIcon,
  BeakerIcon,
  TruckIcon,
  HomeModernIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline'

export default function CourseCategories() {
  const categories = [
    {
      id: 1,
      name: 'برق و الکترونیک',
      slug: 'electrical-electronics',
      description: 'مدارات، سیستم‌های قدرت و کنترل',
      icon: BoltIcon,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      gradient: 'from-yellow-400 to-orange-400',
      coursesCount: 24,
      studentsCount: 1850
    },
    {
      id: 2,
      name: 'مکانیک و ساخت',
      slug: 'mechanical-manufacturing',
      description: 'طراحی، تولید و تعمیرات مکانیکی',
      icon: CogIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      gradient: 'from-blue-400 to-cyan-400',
      coursesCount: 32,
      studentsCount: 2100
    },
    {
      id: 3,
      name: 'کامپیوتر و IT',
      slug: 'computer-it',
      description: 'برنامه‌نویسی، شبکه و امنیت سایبری',
      icon: ComputerDesktopIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      gradient: 'from-purple-400 to-indigo-400',
      coursesCount: 28,
      studentsCount: 3200
    },
    {
      id: 4,
      name: 'خودرو و حمل‌ونقل',
      slug: 'automotive-transport',
      description: 'تعمیرات، نگهداری و سیستم‌های خودرو',
      icon: TruckIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      gradient: 'from-green-400 to-emerald-400',
      coursesCount: 18,
      studentsCount: 1420
    },
    {
      id: 5,
      name: 'شیمی و مواد',
      slug: 'chemistry-materials',
      description: 'فرآیندهای شیمیایی و مهندسی مواد',
      icon: BeakerIcon,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
      gradient: 'from-pink-400 to-rose-400',
      coursesCount: 15,
      studentsCount: 890
    },
    {
      id: 6,
      name: 'ساختمان و معماری',
      slug: 'construction-architecture',
      description: 'طراحی، ساخت و مدیریت پروژه',
      icon: HomeModernIcon,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
      gradient: 'from-indigo-400 to-blue-400',
      coursesCount: 21,
      studentsCount: 1680
    }
  ]

  const grades = [
    {
      id: 1,
      name: 'پایه دهم',
      description: 'مبانی و اصول اولیه',
      coursesCount: 45,
      studentsCount: 2800,
      color: 'bg-gradient-to-r from-blue-500 to-blue-600'
    },
    {
      id: 2,
      name: 'پایه یازدهم',
      description: 'تخصصی و کاربردی',
      coursesCount: 52,
      studentsCount: 3200,
      color: 'bg-gradient-to-r from-green-500 to-green-600'
    },
    {
      id: 3,
      name: 'پایه دوازدهم',
      description: 'آماده‌سازی کنکور',
      coursesCount: 48,
      studentsCount: 4100,
      color: 'bg-gradient-to-r from-purple-500 to-purple-600'
    },
    {
      id: 4,
      name: 'کنکور فنی',
      description: 'مروری جامع و تست‌زنی',
      coursesCount: 24,
      studentsCount: 2900,
      color: 'bg-gradient-to-r from-red-500 to-red-600'
    }
  ]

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
            دسته‌بندی <span className="text-gradient-primary">دروس و پایه‌ها</span>
          </h2>
          <p className="body-large text-gray-600 max-w-3xl mx-auto">
            رشته و پایه تحصیلی خود را انتخاب کنید و با بهترین منابع آموزشی، مسیر موفقیت‌تان را آغاز کنید
          </p>
        </motion.div>

        {/* Grade Levels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">پایه‌های تحصیلی</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {grades.map((grade, index) => (
              <motion.div
                key={grade.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Link href={`/courses/grade-${grade.id + 9}`}>
                  <div className={`${grade.color} rounded-2xl p-6 text-white text-center hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1`}>
                    <h4 className="text-xl font-bold mb-2">{grade.name}</h4>
                    <p className="text-sm opacity-90 mb-4">{grade.description}</p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="persian-numbers">{grade.coursesCount} دوره</span>
                      <span className="persian-numbers">{new Intl.NumberFormat('fa-IR').format(grade.studentsCount)} دانش‌آموز</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technical Fields */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">رشته‌های فنی و حرفه‌ای</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Link href={`/courses/category/${category.slug}`}>
                  <div className="card-hover p-6 text-center relative overflow-hidden">
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                    
                    {/* Icon */}
                    <div className={`w-16 h-16 ${category.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon className={`w-8 h-8 ${category.color}`} />
                    </div>

                    {/* Content */}
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                      {category.name}
                    </h4>
                    <p className="text-gray-600 mb-4">
                      {category.description}
                    </p>

                    {/* Stats */}
                    <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                      <span className="persian-numbers">{category.coursesCount} دوره</span>
                      <span className="persian-numbers">{new Intl.NumberFormat('fa-IR').format(category.studentsCount)} دانش‌آموز</span>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-center text-primary-600 group-hover:text-primary-700 font-medium">
                      <span>مشاهده دوره‌ها</span>
                      <ArrowLeftIcon className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              رشته‌ای که دنبال می‌کنید را پیدا نکردید؟
            </h3>
            <p className="text-gray-600 mb-6">
              ما مداوم در حال اضافه کردن رشته‌ها و دوره‌های جدید هستیم
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/request-course" className="btn-primary">
                درخواست دوره جدید
              </Link>
              <Link href="/contact" className="btn-secondary">
                تماس با ما
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}