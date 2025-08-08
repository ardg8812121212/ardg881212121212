'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  MagnifyingGlassIcon, 
  Bars3Icon, 
  XMarkIcon,
  UserCircleIcon,
  ShoppingCartIcon,
  BellIcon,
  BookOpenIcon,
  PlayCircleIcon,
  AcademicCapIcon,
  ChatBubbleLeftRightIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const navigationItems = [
    {
      name: 'دوره‌ها',
      href: '/courses',
      icon: BookOpenIcon,
      submenu: [
        { name: 'پایه دهم', href: '/courses/grade-10' },
        { name: 'پایه یازدهم', href: '/courses/grade-11' },
        { name: 'پایه دوازدهم', href: '/courses/grade-12' },
        { name: 'کنکور فنی', href: '/courses/technical-exam' },
      ]
    },
    {
      name: 'ویدیوهای آموزشی',
      href: '/videos',
      icon: PlayCircleIcon,
    },
    {
      name: 'آزمون‌ها',
      href: '/tests',
      icon: AcademicCapIcon,
      submenu: [
        { name: 'آزمون‌های فصل به فصل', href: '/tests/chapter' },
        { name: 'شبیه‌ساز کنکور', href: '/tests/final' },
        { name: 'آزمون‌های آزمایشی', href: '/tests/practice' },
      ]
    },
    {
      name: 'کلاس‌های زنده',
      href: '/live-classes',
      icon: ChatBubbleLeftRightIcon,
    },
    {
      name: 'مشاوره',
      href: '/consultation',
      icon: UserCircleIcon,
    },
  ]

  const userMenuItems = [
    { name: 'پروفایل من', href: '/profile' },
    { name: 'دوره‌های من', href: '/my-courses' },
    { name: 'پیشرفت تحصیلی', href: '/progress' },
    { name: 'تنظیمات', href: '/settings' },
    { name: 'خروج', href: '/logout' },
  ]

  return (
    <header className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2 space-x-reverse">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <AcademicCapIcon className="w-6 h-6 text-white" />
              </div>
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-gray-900">آکادمی فنی</h1>
                <p className="text-xs text-gray-600">پلتفرم آموزش آنلاین</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 space-x-reverse">
            {navigationItems.map((item) => (
              <div key={item.name} className="relative group">
                <Link
                  href={item.href}
                  className="nav-link flex items-center space-x-1 space-x-reverse py-2"
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                  {item.submenu && (
                    <ChevronDownIcon className="w-4 h-4 transition-transform group-hover:rotate-180" />
                  )}
                </Link>
                
                {/* Submenu */}
                {item.submenu && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="py-2">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors duration-200"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="جستجوی دوره‌ها، اساتید، موضوعات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pr-10 pl-4"
              />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4 space-x-reverse">
            {/* Notifications */}
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
              <BellIcon className="w-6 h-6" />
              <span className="absolute top-0 left-0 block h-3 w-3 rounded-full bg-red-400 ring-2 ring-white"></span>
            </button>

            {/* Shopping Cart */}
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
              <ShoppingCartIcon className="w-6 h-6" />
              <span className="absolute -top-1 -left-1 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                2
              </span>
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-2 space-x-reverse p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <UserCircleIcon className="w-5 h-5 text-gray-600" />
                </div>
                <ChevronDownIcon className="w-4 h-4 text-gray-600" />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100">
                  <div className="py-2">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">علی احمدی</p>
                      <p className="text-xs text-gray-600">ali@example.com</p>
                    </div>
                    {userMenuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors duration-200"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              {isMenuOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-100">
            <div className="py-4 space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="جستجو..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pr-10 pl-4"
                />
              </div>

              {/* Mobile Navigation */}
              <nav className="space-y-2">
                {navigationItems.map((item) => (
                  <div key={item.name}>
                    <Link
                      href={item.href}
                      className="flex items-center space-x-2 space-x-reverse p-3 text-gray-700 hover:bg-gray-50 hover:text-primary-600 rounded-lg transition-colors duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                    {item.submenu && (
                      <div className="mr-7 mt-2 space-y-1">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block p-2 text-sm text-gray-600 hover:text-primary-600 transition-colors duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}