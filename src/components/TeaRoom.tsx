import { useState } from 'react';
import { Coffee } from 'lucide-react';
import { teaBlends } from '@/data/portfolioData';

export default function TeaRoom() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = teaBlends[activeIndex];

  return (
    <section id="tea-room" className="px-5 py-20 md:px-8 md:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 h-full opacity-60"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${active.glow} 0%, transparent 60%)`,
        }}
      />
      <div className="relative mx-auto max-w-3xl">
        <div className="lace-divider mb-14">
          <h2 className="px-4 text-center font-display text-3xl text-silver-light md:text-4xl">
            Afternoon Tea at House Flora
          </h2>
        </div>

        <div className="ornate-frame p-8 text-center shadow-lantern md:p-12">
          <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-silver/30 bg-velvet-850">
            <Coffee className="h-7 w-7 text-blush" strokeWidth={1.5} />
          </span>

          <h3 className="font-display text-2xl text-blush-light">{active.name}</h3>
          <p className="mx-auto mt-3 max-w-sm font-body text-sm leading-relaxed text-silver-dim">
            {active.description}
          </p>

          <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-silver-dim">
            The parlour glows accordingly
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {teaBlends.map((blend, index) => (
              <button
                key={blend.name}
                onClick={() => setActiveIndex(index)}
                className={`border px-5 py-2.5 font-display text-xs uppercase tracking-[0.15em] transition-colors ${
                  index === activeIndex
                    ? 'border-blush bg-blush/15 text-blush-light'
                    : 'border-silver/25 text-silver-dim hover:border-blush/50 hover:text-blush'
                }`}
              >
                {blend.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
