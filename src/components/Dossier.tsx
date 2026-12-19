import { Flower, Stamp } from 'lucide-react';

const traits = [
  { label: 'Ballroom Grace', value: 99 },
  { label: 'British Tea Tolerance', value: 100 },
  { label: 'Femboy Finesse', value: 97 },
  { label: 'House Flora Secrets', value: 88 },
];

const aestheticTags = [
  'Ribboned Waistcoats',
  'Red Roses',
  'Earl Grey',
  'Thigh-Highs & Softness',
  'Rainy London Nights & Roses',
];

export default function Dossier() {
  return (
    <section id="dossier" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="lace-divider mb-14">
          <h2 className="px-4 text-center font-display text-3xl text-silver-light md:text-4xl">
            Red Rose / Acquaintance Intel
          </h2>
        </div>

        <div className="ornate-frame grid gap-10 p-8 md:grid-cols-[1.4fr_1fr] md:p-12">
          <div>
            <div className="mb-8 flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-crimson-bright/70 bg-crimson-deep shadow-lantern">
                <Flower className="h-7 w-7 text-crimson-bright" strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-display text-lg text-silver-light">RED ROSE / 5★ IGNIS</p>
                <p className="text-xs uppercase tracking-[0.25em] text-silver-dim">
                  Dancer · Saviour · Combat Support
                </p>
              </div>
            </div>

            <p className="font-body leading-relaxed text-silver-dim">
              A most mysterious noble of the Midsummer Night&rsquo;s Ballroom. Under the
              spotlight, Red Rose is a star dancer; behind the curtain, she is a
              hunter and an assassin with close ties to House Flora.
            </p>
            <p className="mt-4 font-body leading-relaxed text-silver-dim">
              This page keeps the canon crimson and the presentation distinctly
              British femboy: silver buttons, soft ribbons, lace at the cuff,
              and enough dramatic flair to make a proper entrance.
            </p>
            <blockquote className="mt-6 border-l border-crimson-bright/60 pl-4 font-display text-lg italic text-blush-light">
              “The curtain falls; thus have I come to thee.”
            </blockquote>

            <div className="mt-8 flex flex-wrap gap-2">
              {aestheticTags.map((tag) => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-silver/15 bg-velvet-900/60 p-8">
            <div className="mb-8 flex items-center gap-2">
              <Stamp className="h-4 w-4 text-crimson-bright" strokeWidth={1.5} />
              <h3 className="font-display text-sm uppercase tracking-[0.25em] text-silver-light">
                Stats &amp; Traits
              </h3>
            </div>

            <div className="space-y-7">
              {traits.map((trait) => (
                <div key={trait.label}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-body text-sm text-silver">{trait.label}</span>
                    <span className="font-display text-xs text-blush">{trait.value}%</span>
                  </div>
                  <div className="h-2 w-full border border-silver/20 bg-velvet-850">
                    <div
                      className="h-full bg-gradient-to-r from-crimson-dark to-crimson-bright"
                      style={{ width: `${trait.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
