import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';

const EMAIL = 'naveenwebdeveloper30@gmail.com';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-panel className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-accent-violet via-[#9a3ddc] to-[#d8467a] p-8 sm:p-14">
          {/* Subtle ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-cyan/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-coral/40 blur-3xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white">
                Let&apos;s Connect
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Looking for a junior developer who builds and ships?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white">
                I&apos;m a final-year B.Tech CSE student (2027) seeking Software Engineer, Full Stack Developer
                and Junior Software Developer roles.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-cyan px-6 py-3.5 text-sm font-semibold text-obsidian-950 transition hover:brightness-110"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    Copied {EMAIL}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Email Address
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2.5">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
                <a
                  href="https://github.com/Naveen798933"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href="https://www.linkedin.com/in/naveen-kota-595924378"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
