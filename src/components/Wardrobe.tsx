import { useState } from 'react';
import { wardrobeItems } from '@/data/portfolioData';

const moods = ['All', 'Soft', 'Ballroom', 'Black Echelon'] as const;
type Mood = (typeof moods)[number];

export default function Wardrobe() {
  const [mood, setMood] = useState<Mood>('All');
  const visibleItems =
    mood === 'All' ? wardrobeItems : wardrobeItems.filter((item) => item.mood === mood);

  return (
    <section id="wardrobe" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center text-[10px] uppercase tracking-[0.3em] text-crimson-bright">
          Soft tailoring for a very pretty entrance
        </p>
        <div className="lace-divider mb-8">
          <h2 className="px-4 text-center font-display text-3xl text-silver-light md:text-4xl">
            The Ballroom Wardrobe
          </h2>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {moods.map((itemMood) => (
            <button
              key={itemMood}
              onClick={() => setMood(itemMood)}
              className={`border px-4 py-2 font-display text-xs uppercase tracking-[0.18em] transition-colors ${
                mood === itemMood
                  ? 'border-blush bg-blush/15 text-blush-light'
                  : 'border-silver/25 text-silver-dim hover:border-blush/50 hover:text-blush'
              }`}
            >
              {itemMood}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <figure key={item.title} className="ornate-frame group relative overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="h-80 w-full object-cover"
              />
              <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-velvet-950/90 via-velvet-950/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <h3 className="font-display text-lg text-blush-light">{item.title}</h3>
                <p className="mt-1 font-body text-xs leading-relaxed text-silver">
                  {item.caption}
                </p>
              </figcaption>
              <span className="absolute inset-0 bg-crimson/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="border-t border-silver/15 p-4 group-hover:hidden">
                <h3 className="font-display text-sm uppercase tracking-[0.2em] text-silver">
                  {item.title}
                </h3>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
