import { Flower } from 'lucide-react';

const links = [
  { label: 'Intel', href: '#dossier' },
  { label: 'Archive', href: '#portfolio' },
  { label: 'Wardrobe', href: '#wardrobe' },
  { label: 'Tea Room', href: '#tea-room' },
];

export default function Header() {
  return (
    <header className="glass-header fixed inset-x-0 top-0 z-50 border-b border-silver/15">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-silver/40 bg-velvet-850">
            <Flower className="h-5 w-5 text-crimson-bright" strokeWidth={1.5} />
          </span>
          <span className="font-display text-lg tracking-[0.18em] text-silver-light uppercase">
            AKAGI
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-xs uppercase tracking-[0.25em] text-silver-dim transition-colors hover:text-blush"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#calling-card"
          className="hidden border border-blush/40 px-4 py-2 font-display text-xs uppercase tracking-[0.2em] text-blush transition-colors hover:bg-blush/10 md:inline-block"
        >
          Calling Card
        </a>

        <nav className="flex items-center gap-4 md:hidden">
          {links.slice(0, 3).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] text-silver-dim hover:text-blush"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
