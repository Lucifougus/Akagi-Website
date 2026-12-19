import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';

const socials = [
  { label: 'Discord', href: '#' },
  { label: 'X / Twitter', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'TikTok', href: '#' },
];

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setMessage('');
  };

  return (
    <section id="calling-card" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="lace-divider mb-14">
          <h2 className="px-4 text-center font-display text-3xl text-silver-light md:text-4xl">
            Send a Calling Card to Akagi
          </h2>
        </div>

        <div className="grid items-start gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="font-body text-sm leading-relaxed text-silver-dim">
              For cases, correspondence, or a properly brewed pot of something.
              Choose your preferred haunt and I shall answer with all due
              ceremony.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="border border-silver/25 px-4 py-2 font-display text-xs uppercase tracking-[0.2em] text-silver transition-colors hover:border-blush/60 hover:bg-blush/10 hover:text-blush-light"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="ornate-frame p-8">
            {sent ? (
              <div className="py-10 text-center">
                <p className="font-display text-xl text-blush-light">
                  Your card has been received.
                </p>
                <p className="mt-3 font-body text-sm text-silver-dim">
                  Expect a reply by post — or tea, whichever arrives first.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="btn-outline mt-8"
                >
                  Write Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <label className="block">
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-silver-dim">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="A. Gentleperson"
                    className="w-full border border-silver/25 bg-velvet-900 px-4 py-3 font-body text-sm text-silver-light placeholder:text-silver-dim/50 focus:border-blush/60 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-silver-dim">
                    Your Message
                  </span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Regarding a small mystery&hellip;"
                    rows={4}
                    className="w-full resize-none border border-silver/25 bg-velvet-900 px-4 py-3 font-body text-sm text-silver-light placeholder:text-silver-dim/50 focus:border-blush/60 focus:outline-none"
                  />
                </label>
                <button type="submit" className="btn-primary w-full">
                  <Send className="h-4 w-4" strokeWidth={1.5} />
                  Present Card
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
