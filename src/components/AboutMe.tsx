import { Briefcase, Download, GraduationCap, MapPin } from 'lucide-react';
import { resolveAssetUrl } from '../data/projects';

const skills = [
  ['Frontend', 'React · Next.js · TypeScript · Tailwind CSS · Three.js · GSAP'],
  ['Backend', 'Node.js · Express · REST APIs · JWT · RBAC · BullMQ'],
  ['Data', 'PostgreSQL · MongoDB · MySQL · Redis · Supabase · Firebase'],
  ['AI & Cloud', 'LLM APIs · Multi-agent orchestration · Docker · Vercel · Render'],
];

const interns = ['Codec Technologies', 'Slash Mark IT Solutions', 'Intern Infobyte', 'Querylyn Technologies', 'Sysslan IT Solutions', 'Cognifyz Technologies', 'BIST Technologies', 'APP Infotech'];

const box = 'rounded-3xl p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1';

export function AboutMe() {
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
            <div data-reveal className={`${box} bg-accent-violet text-white`}>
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
            </div>

            <div data-reveal className={`${box} bg-[#F6F2EA] text-obsidian-950 flex-1`}>
              <p className="font-display text-xl font-bold">Skills</p>
              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                {skills.map(([group, list]) => (
                  <div key={group}>
                    <dt className="font-mono text-xs uppercase tracking-wider text-accent-violet">{group}</dt>
                    <dd className="mt-0.5">{list}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div data-reveal className={`${box} bg-accent-coral text-obsidian-950 lg:col-span-6`}>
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
          </div>

          <div data-reveal className={`${box} bg-accent-cyan text-obsidian-950 lg:col-span-6`}>
            <Briefcase className="h-8 w-8" aria-hidden="true" />
            <p className="mt-4 font-display text-xl font-bold">Internships</p>
            <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm font-medium sm:grid-cols-2">
              {interns.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
