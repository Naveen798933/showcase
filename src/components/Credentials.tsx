import { useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { Award, ArrowUpRight, Briefcase } from 'lucide-react';
import { CountUp } from './CountUp';
import { useReducedMotion } from '../hooks/useReducedMotion';

const internships = [
  { org: 'Codec Technologies', role: 'Full Stack Developer Intern', when: 'Jun 23 – Jul 23, 2026' },
  { org: 'Slash Mark IT Solutions', role: 'Full Stack Web Development Intern', when: 'Apr 15 – Jun 07, 2026' },
  { org: 'Intern Infobyte', role: 'Full-Stack Web Developer Intern', when: 'Apr 10 – May 25, 2026' },
  { org: 'Querylyn Technologies', role: 'Full Stack Web Development · React.js, Firebase', when: '6 weeks · 2026' },
  { org: 'Sysslan IT Solutions', role: 'Web Development Intern', when: 'Mar 27 – Apr 27, 2026' },
  { org: 'Cognifyz Technologies', role: 'Web Development Intern', when: 'Sep – Oct 2025' },
  { org: 'BIST Technologies · APSCHE', role: 'Web Development Intern', when: '120 hours · 2025' },
  { org: 'APP Infotech', role: 'Artificial Intelligence Intern', when: 'Sep – Oct 2024' },
];
const certificates = [
  { title: 'Front-end Web Development', by: 'Reliance Foundation · Skill India', note: '240 hours', tone: 'bg-accent-cyan text-obsidian-950' },
  { title: 'Make Agentic AI Work for You', by: 'IBM SkillsBuild', note: 'Jun 2026', url: 'https://www.credly.com/go/WXwLxw9I', tone: 'bg-accent-violet text-white' },
  { title: 'Introducing Joule Studio', by: 'SAP Learning', note: 'Dec 2026', url: 'https://badger.learning.sap.com/verify/xenav-pohyt-figem-dinin-notoc', tone: 'bg-accent-coral text-obsidian-950' },
  { title: 'Introduction to Cybersecurity', by: 'Cisco Networking Academy', note: 'Jun 2026', tone: 'bg-[#F6F2EA] text-obsidian-950' },
  { title: 'Data Analytics Job Simulation', by: 'Deloitte · Forage', note: 'Jun 2026', tone: 'bg-accent-cyan text-obsidian-950' },
];
const moreCertificates = [
  'LLM for Young Developers — AICTE, IndiaAI, Meta',
  'Introduction to Generative AI with Snowflake — GeeksforGeeks',
  'Introduction to Generative AI Studio (course) — Simplilearn, Google Cloud',
  'AWS Developer Associate preparation course — Infosys Springboard',
  'Introduction to Data Science — Infosys Springboard',
  'Basics of Microsoft Power BI — UniAthena',
  'Green Skills & Applied AI Bootcamp — 1M1B, Microsoft',
  'ChatGPT Generative AI Primer — Udemy',
  'Prompt Engineering Workshop — VXL IT Solutions, MVR College',
  'Cyber Security Workshop — Academy of Tech Masters, MVR College',
];

const issuers = ['IBM', 'SAP', 'Cisco', 'Deloitte', 'Skill India', 'Reliance Foundation', 'Infosys Springboard', 'GeeksforGeeks', 'Microsoft · 1M1B'];

/** Card that flies in, then tilts toward the pointer with a moving shine. */
function CertCard({ cert, index, still }: { cert: (typeof certificates)[number]; index: number; still: boolean }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (still) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    rx.set((0.5 - (e.clientY - r.top) / r.height) * 18);
  };
  const reset = () => { rx.set(0); ry.set(0); };

  return (
    <motion.li
      initial={still ? false : { opacity: 0, y: 90, rotateX: -55, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 90, damping: 14, delay: (index % 3) * 0.12 }}
      style={{ transformPerspective: 900 }}
    >
      <motion.div
        onPointerMove={move}
        onPointerLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        className={`cred-shine relative flex h-full min-h-[190px] flex-col overflow-hidden rounded-3xl p-6 ${cert.tone}`}
      >
        <Award className="h-8 w-8" aria-hidden="true" />
        <h3 className="mt-4 font-display text-xl font-bold leading-snug">{cert.title}</h3>
        <p className="mt-1 text-sm font-medium">{cert.by}</p>
        <p className="mt-auto flex items-center justify-between gap-3 pt-5 font-mono text-xs uppercase tracking-wider">
          {cert.note}
          {cert.url && (
            <a href={cert.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-current px-3 py-1.5 font-semibold">
              Verify <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </p>
      </motion.div>
    </motion.li>
  );
}

export function Credentials() {
  const still = useReducedMotion();
  const [all, setAll] = useState(false);
  const line = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: line, offset: ['start 80%', 'end 55%'] });
  const grow = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const dotTop = useTransform(grow, [0, 1], ['0%', '100%']);
  const words = ['Proof,', 'not', 'just', 'promises.'];

  return (
    <section id="certificates" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="cred-orb pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-accent-violet/30 blur-3xl" />
      <div aria-hidden="true" className="cred-orb pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-accent-coral/20 blur-3xl [animation-delay:-6s]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan">Internships &amp; certificates</p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
          {words.map((w, i) => (
            <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
              <motion.span
                className={`inline-block ${i === 3 ? 'text-gradient-accent' : ''}`}
                initial={still ? false : { y: '110%', rotate: 8 }}
                whileInView={{ y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h2>

        <dl className="mt-8 flex gap-8">
          {[[internships.length, 'internships'], [certificates.length + moreCertificates.length, 'certificates']].map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-slate-400">{label}</dt>
              <dd className="font-display text-5xl font-bold text-accent-cyan sm:text-6xl"><CountUp value={n as number} /></dd>
            </div>
          ))}
        </dl>

        <div ref={line} className="relative mt-14 pl-10 sm:pl-14">
          <div aria-hidden="true" className="absolute bottom-0 left-3 top-0 w-px bg-white/10 sm:left-5">
            <motion.div className="h-full w-full origin-top bg-gradient-to-b from-accent-cyan via-accent-violet to-accent-coral" style={{ scaleY: still ? 1 : grow }} />
            {!still && <motion.span className="cred-dot absolute left-1/2 h-4 w-4 rounded-full bg-accent-cyan" style={{ top: dotTop, x: '-50%', y: '-50%' }} />}
          </div>
          <ol className="space-y-5">
            {internships.map((job, i) => (
              <motion.li
                key={job.org}
                initial={still ? false : { opacity: 0, x: 120, skewX: -8, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, x: 0, skewX: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-7"
              >
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-cyan">
                  <Briefcase className="h-4 w-4" aria-hidden="true" /> {String(i + 1).padStart(2, '0')} · {job.when}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">{job.org}</h3>
                <p className="mt-1 text-sm text-slate-300">{job.role}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>

      <div aria-hidden="true" className="relative my-14 -rotate-2 overflow-hidden bg-accent-cyan py-4 text-obsidian-950">
        <div className="cred-ticker flex w-max font-display text-xl font-bold uppercase">
          {[...issuers, ...issuers].map((name, i) => (
            <span key={i} className="whitespace-nowrap px-5">{name} ✦</span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => <CertCard key={cert.title} cert={cert} index={i} still={still} />)}
        </ul>

        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll((v) => !v)}
          className="mt-8 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          {all ? 'Show less' : 'View all certificates'}
        </button>

        <AnimatePresence initial={false}>
          {all && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-4 grid gap-x-8 overflow-hidden sm:grid-cols-2"
            >
              {moreCertificates.map((t, i) => (
                <motion.li
                  key={t}
                  initial={still ? false : { opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b border-white/10 py-3 text-sm text-slate-300"
                >
                  {t}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
