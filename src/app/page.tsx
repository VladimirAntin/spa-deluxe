import Hero from '@components/home/Hero';
import Services from '@components/home/Services';
import Contact from '@/components/Contact';
import Packages from '@components/home/Packages';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'Spa Deluxe — Spa & Wellness Centar | Niš, Srbija',
  description:
    'Premium spa & wellness centar u Nišu. Masaže, facial tretmani, saune, body tretmani, manikir & pedikir. Rezervišite termin online.',
  alternates: {canonical: 'https://spadeluxe.rs'},
  openGraph: {
    title: 'Spa Deluxe — Spa & Wellness Centar | Niš',
    description:
      'Premium spa & wellness centar u Nišu. Masaže, facial tretmani, saune i body tretmani.',
    url: 'https://spadeluxe.rs',
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Packages />
      <Contact />
    </>
  );
}
