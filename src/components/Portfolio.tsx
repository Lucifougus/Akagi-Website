import { useMemo, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { projects, type Project } from '@/data/portfolioData';

const filters = ['All', 'Featured', 'Creative', 'Personal'] as const;
type Filter = (typeof filters)[number];

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="portfolio" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="lace-divider mb-14">
          <h2 className="px-4 text-center font-display text-3xl text-silver-light md:text-4xl">
            The Red Rose Archive
          </h2>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`border px-5 py-2 font-display text-xs uppercase tracking-[0.2em] transition-colors ${
                filter === f
                  ? 'border-crimson-bright bg-crimson/20 text-blush-light'
                  : 'border-silver/25 text-silver-dim hover:border-blush/50 hover:text-blush'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelected(project)}
              className="ornate-frame group p-6 text-left transition-shadow hover:shadow-card-glow"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright">
                  {project.category}
                </span>
                <span className="h-px w-10 bg-gradient-to-r from-crimson-bright/60 to-transparent" />
              </div>
              <h3 className="font-display text-xl text-silver-light group-hover:text-blush">
                {project.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-silver-dim">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-velvet-950/80 px-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="ornate-frame max-h-[85vh] w-full max-w-lg overflow-y-auto p-8 shadow-lantern"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright">
                  {selected.category}
                </p>
                <h3 className="mt-1 font-display text-2xl text-silver-light">
                  {selected.title}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="border border-silver/25 p-2 text-silver-dim hover:border-blush/50 hover:text-blush"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <p className="font-body leading-relaxed text-silver-dim">{selected.detail}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {selected.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={selected.link}
              className="btn-primary mt-8 w-full"
              onClick={() => setSelected(null)}
            >
              <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
              View Live
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
