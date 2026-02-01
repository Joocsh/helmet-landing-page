import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { HelmetCategories } from '@/components/helmet-categories'
import { ModelsCarousel } from '@/components/models-carousel'
import { Features } from '@/components/features'
import { FeaturedProduct } from '@/components/featured-product'
import { FollowUs } from '@/components/follow-us'
import { LeadForm } from '@/components/lead-form'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <Header />
      <Hero />
      <HelmetCategories />
      <ModelsCarousel />
      <Features />
      <FeaturedProduct />
      <FollowUs />
      <LeadForm />
      <Footer />
    </main>
  )
}
