import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import SelectedWorks from '@/components/SelectedWorks';
import Process from '@/components/Process';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <SelectedWorks />
        <Process />
        <About />
        <Contact />
      </main>
    </>
  );
}
