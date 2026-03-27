import Contact from '@/components/Contact';
import type {Metadata} from 'next';
import AboutSection from '@components/about/AboutSection';

export const metadata: Metadata = {
  title: 'O Nama — Spa Deluxe | Niš',
  description:
    'Saznajte više o Spa Deluxe — premium spa & wellness centru u srcu Niša. Naša priča, vrednosti i tim posvećen vašoj dobrobiti.',
  alternates: {canonical: 'https://spadeluxe.rs/about'},
  openGraph: {
    title: 'O Nama — Spa Deluxe | Niš',
    description: 'Premium spa & wellness centar u Nišu — naša priča i vrednosti.',
    url: 'https://spadeluxe.rs/about',
  },
};

const About = () => {
  return (
    <main className={"min-h-screen bg-white dark:bg-gray-900"}>
      <AboutSection />
      <Contact />
    </main>
  );
};

export default About;
