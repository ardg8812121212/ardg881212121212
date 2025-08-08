import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import FeaturedCourses from '@/components/FeaturedCourses'
import TopInstructors from '@/components/TopInstructors'
import PlatformBenefits from '@/components/PlatformBenefits'
import CourseCategories from '@/components/CourseCategories'
import TestimonialsSection from '@/components/TestimonialsSection'
import StatsSection from '@/components/StatsSection'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <StatsSection />
      <FeaturedCourses />
      <CourseCategories />
      <PlatformBenefits />
      <TopInstructors />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}