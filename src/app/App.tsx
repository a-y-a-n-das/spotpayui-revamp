import { Navbar } from '@/app/components/Navbar';
import { Hero } from '@/app/components/Hero';
import { HowItWorks } from '@/app/components/HowItWorks';
import { Features } from '@/app/components/Features';
import { CTA } from '@/app/components/CTA';
import { Footer } from '@/app/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
}
