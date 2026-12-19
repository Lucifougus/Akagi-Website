import { Feather, FolderOpen } from 'lucide-react';

const RED_ROSE_ART =
  'https://static.wikia.nocookie.net/silverpalace/images/5/57/Red_Rose%27s_Splash_Art.jpg/revision/latest/scale-to-width-down/1200?cb=20261210133929';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pt-32 pb-24 md:px-8 md:pt-40 md:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(184,29,58,0.35) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[30rem] w-[30rem] rounded-full opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(200,208,223,0.3) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div>
          <p className="section-label mb-5">AKAGI / RED ROSE</p>
          <h1 className="font-display text-4xl leading-[1.15] text-silver-light sm:text-5xl lg:text-6xl">
            <span className="block bg-gradient-to-r from-silver-light via-blush to-crimson-bright bg-clip-text text-transparent">AKAGI</span>
            <span className="block text-crimson-bright italic">The Red Rose</span>
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-silver-dim">
            A British femboy parlor inspired by Red Rose of Silver Palace —
            velvet waistcoats, ribboned sleeves, thigh-highs, roses, and the
            sort of mystery best discussed over Earl Grey. Soft in the parlour;
            dramatic in the ballroom.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#portfolio" className="btn-primary">
              <FolderOpen className="h-4 w-4" strokeWidth={1.5} />
              Enter the Ballroom
            </a>
            <a href="#dossier" className="btn-outline">
              <Feather className="h-4 w-4" strokeWidth={1.5} />
              Open Intel
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="ornate-frame p-4 shadow-lantern sm:p-5">
            <div className="border border-crimson/40 bg-velvet-900 p-3">
              <img
                src={RED_ROSE_ART}
                alt="Red Rose from Silver Palace in a gilded ballroom"
                className="h-[26rem] w-72 object-cover object-top sm:h-[30rem] sm:w-80"
              />
            </div>
            <p className="mt-4 text-center font-display text-xs uppercase tracking-[0.3em] text-silver-dim">
              AKAGI / RED ROSE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
