import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Process } from './components/Process';
import { FeaturedProjects } from './components/FeaturedProjects';
import { CTA } from './components/CTA';

export default function App() {
  return (
    <div className="min-h-screen" style={{ fontFamily: 'var(--font-family)' }}>
      <Header />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Process />
      <FeaturedProjects />
      <CTA />
    </div>
  );
}
