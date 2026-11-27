import Hero from '../components/Hero'
import DonationCounter from '../components/DonationCounter'
import AccountabilitySection from '../components/AccountabilitySection'
import DonorsList from '../components/DonorsList'
import Footer from '../components/Footer'
import RetroGrid from '../components/ui/RetroGrid'
import Header from '../components/Header'

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center overflow-hidden bg-slate-950 py-10 lg:py-0">
        <RetroGrid />
        <Header />
        <Hero />
        <DonationCounter />
        {/* Gradient Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent z-5 pointer-events-none" />
      </section>

      <AccountabilitySection />
      <DonorsList />
      <Footer />
    </div>
  )
}
