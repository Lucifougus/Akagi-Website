import { Flower } from 'lucide-react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Dossier from '@/components/Dossier';
import Portfolio from '@/components/Portfolio';
import Wardrobe from '@/components/Wardrobe';
import TeaRoom from '@/components/TeaRoom';
import Contact from '@/components/Contact';

function LaceFooter() {
  return (
    <footer className="border-t border-silver/15 px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
        <Flower className="h-4 w-4 text-crimson-bright" strokeWidth={1.5} />
        <p className="font-display text-xs uppercase tracking-[0.3em] text-silver-dim">
          AKAGI / RED ROSE — Silver Palace Parlour
        </p>
        <p className="font-body text-xs text-silver-dim/70">
          Roses pressed, ribbons tied, tea always fresh.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-velvet-950">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(200,208,223,0.5) 1px, transparent 0)",
          backgroundSize: '32px 32px',
        }}
      />
      <Header />
      <main className="relative">
        <Hero />
        <Dossier />
        <Portfolio />
        <Wardrobe />
        <TeaRoom />
        <Contact />
      </main>
      <LaceFooter />
    </div>
  );
}
