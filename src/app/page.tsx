import Hero from '@/components/sections/Hero'
import CourseShowcase from '@/components/sections/CourseShowcase'
import MembershipTeaser from '@/components/sections/MembershipTeaser'
import ProShop from '@/components/sections/ProShop'
import Testimonials from '@/components/sections/Testimonials'
import ContactMap from '@/components/sections/ContactMap'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <CourseShowcase />
      <MembershipTeaser />
      <ProShop />
      <Testimonials />
      <ContactMap />
    </main>
  )
}
