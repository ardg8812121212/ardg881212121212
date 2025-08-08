'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  PlayCircleIcon,
  StarIcon,
  UsersIcon,
  BookOpenIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'

export default function HeroSection() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  const heroStats = [
    { label: 'دانش‌آموز فعال', value: '15,000+', icon: UsersIcon },
    { label: 'دوره آموزشی', value: '200+', icon: BookOpenIcon },
    { label: 'استاد مجرب', value: '50+', icon: StarIcon },
  ]

  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-72 h-72 bg-primary-300 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-300 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container-custom section-padding relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
              <StarIcon className="w-4 h-4 ml-2" />
              رتبه ۱ در آموزش فنی و حرفه‌ای
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="heading-1">
                آینده‌ای <span className="text-gradient-primary">درخشان</span> با 
                <br />
                آموزش <span className="text-gradient-secondary">فنی و حرفه‌ای</span>
              </h1>
              <p className="body-large text-gray-600 max-w-lg">
                در آکادمی فنی ما، با بهترین اساتید کشور و محتوای به‌روز، 
                مهارت‌های لازم برای موفقیت در کنکور و آینده شغلی‌تان را کسب کنید.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/courses" className="btn-primary group">
                شروع یادگیری
                <ArrowLeftIcon className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
              </Link>
              
              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="btn-ghost group"
              >
                <PlayCircleIcon className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
                مشاهده معرفی ویدیویی
              </button>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {heroStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-2">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-primary-600" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 persian-numbers">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Hero Image/Video */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Hero Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary-400 to-secondary-400">
                {/* Placeholder for hero image/video */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-white">
                    <PlayCircleIcon className="w-24 h-24 mx-auto mb-4 opacity-80" />
                    <p className="text-lg font-medium">ویدیو معرفی آکادمی</p>
                    <p className="text-sm opacity-90">مشاهده امکانات و خدمات ما</p>
                  </div>
                </div>
              </div>
              
              {/* Play Button Overlay */}
              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 hover:bg-opacity-30 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <PlayCircleIcon className="w-8 h-8 text-primary-600" />
                </div>
              </button>
            </div>

            {/* Floating Achievement Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4 border border-gray-100"
            >
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <StarIcon className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">رضایت ۹۸٪</div>
                  <div className="text-xs text-gray-600">از دانش‌آموزان</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-gray-100"
            >
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <BookOpenIcon className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">۱۲۰+ ساعت</div>
                  <div className="text-xs text-gray-600">محتوای آموزشی</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center space-y-2">
            <div className="text-sm text-gray-500">بیشتر بخوانید</div>
            <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute -top-10 left-0 text-white hover:text-gray-300 transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="video-container">
              {/* Replace with actual video component */}
              <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                <div className="text-white text-center">
                  <PlayCircleIcon className="w-24 h-24 mx-auto mb-4" />
                  <p>ویدیو معرفی آکادمی فنی و حرفه‌ای</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}