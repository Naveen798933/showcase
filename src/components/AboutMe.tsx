import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Briefcase, Download, GraduationCap, MapPin } from 'lucide-react';
import { resolveAssetUrl } from '../data/projects';

const skills = [
  ['Frontend', 'React · Next.js · TypeScript · Tailwind CSS · Three.js · GSAP'],
  ['Backend', 'Node.js · Express · REST APIs · JWT · RBAC · BullMQ'],
  ['Data', 'PostgreSQL · MongoDB · MySQL · Redis · Supabase · Firebase'],
  ['AI & Cloud', 'LLM APIs · Multi-agent orchestration · Docker · Vercel · Render'],
];

const interns = ['Codec Technologies', 'Slash Mark IT Solutions', 'Intern Infobyte', 'Querylyn Technologies', 'Sysslan IT Solutions', 'Cognifyz Technologies', 'BIST Technologies', 'APP Infotech'];

const box = 'rounded-3xl p-6 sm:p-8 ';

function Flip({ i, className, children }: { i: number; className: string; children: ReactNode }) {
  const still = useReducedMotion();
  return (
    <motion.div className={className} initial={still ? false : { opacity: 0, rotateY: -75, y: 80, scale: 0.85 }}
      whileInView={{ opacity: 1, rotateY: 0, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay: i * 0.22, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1000 }}>
      {children}
    </motion.div>
  );
}

export function AboutMe() {
  const still = useReducedMotion();
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 data-reveal className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          About <span className="text-gradient-accent">me</span>
        </h2>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <div data-reveal className="relative aspect-[720/985] w-full max-w-sm justify-self-center overflow-hidden rounded-3xl lg:col-span-4 lg:aspect-auto lg:max-w-none">
            <img
              src={resolveAssetUrl('assets/naveen-kota.jpg')}
              alt="Kota Naveen"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col gap-4 lg:col-span-8">
            <Flip i={0} className={`${box} bg-accent-violet text-white`}>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">Software Engineer · Full Stack Developer</h3>
              <p className="mt-4 leading-relaxed">
                Final-year B.Tech Computer Science student (2027) building full-stack web applications with
                React, Next.js, TypeScript, Node.js and Python.
              </p>
              <a
                href={resolveAssetUrl('Kota-Naveen-Resume.pdf')}
                download
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent-cyan px-6 py-3 text-sm font-semibold text-obsidian-950 transition hover:brightness-110"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download resume
              </a>
            </Flip>

            <Flip i={1} className={`${box} bg-[#F6F2EA] text-obsidian-950 flex-1`}>
              <p className="font-display text-xl font-bold">Skills</p>
              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                {skills.map(([group, list]) => (
                  <div key={group}>
                    <dt className="font-mono text-xs uppercase tracking-wider text-accent-violet">{group}</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                    {list.split(' · ').map((s, i) => (
                      <motion.span key={s} initial={still ? false : { opacity: 0, scale: 0, y: 30 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }}
                        whileHover={still ? undefined : { y: -4, scale: 1.1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 15, delay: i * 0.12 }}
                        className="rounded-full border border-obsidian-950/15 bg-white px-3 py-1">{s}</motion.span>
                    ))}
                  </dd>
                  </div>
                ))}
              </dl>
            </Flip>
          </div>

          <Flip i={2} className={`${box} bg-accent-coral text-obsidian-950 lg:col-span-6`}>
            <GraduationCap className="h-8 w-8" aria-hidden="true" />
            <p className="mt-4 font-display text-xl font-bold">B.Tech CSE, 2023–2027</p>
            <p className="mt-2 text-sm">MVR College of Engineering and Technology, Paritala</p>
            <ul className="mt-4 space-y-3 border-t border-obsidian-950/20 pt-4 text-sm">
              <li>
                <strong className="block">Intermediate (MPC) · 62.8%</strong>
                Sri Srinivasa Gravity Junior College, 2023
              </li>
              <li>
                <strong className="block">SSC (10th) · 85.7%</strong>
                Sri Prathibha High School, Prasadampadu, 2021
              </li>
            </ul>
            <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold">
              <MapPin className="h-4 w-4" aria-hidden="true" /> Vijayawada, Andhra Pradesh
            </p>
          </Flip>

          <Flip i={3} className={`${box} bg-accent-cyan text-obsidian-950 lg:col-span-6`}>
            <Briefcase className="h-8 w-8" aria-hidden="true" />
            <p className="mt-4 font-display text-xl font-bold">Internships</p>
            <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm font-medium sm:grid-cols-2">
              {interns.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </Flip>
        </div>
      </div>
    </section>
  );
}
