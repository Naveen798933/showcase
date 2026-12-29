const items = [
  ['Python Mama', 'Telugu-speaking students need lessons and coding practice in one place.',
   'In-browser Python editor (CodeMirror + Pyodide) and an Express API with Zod validation, rate limiting and row-level security.',
   'Live platform', 'https://python-mama.vercel.app/', 'bg-accent-violet text-white'],
  ['Synapse', 'Software work moves through planning, building and checking, which is hard to coordinate with AI agents.',
   'Role-based agent workflow with quality checks, code repair and approval-gated release preparation.',
   'Live beta', 'https://virtual-company-backend.onrender.com/', 'bg-accent-coral text-obsidian-950'],
  ['PipelineOS', 'Sales teams need leads, deals, tasks and meetings in one workspace.',
   'CRM with a Kanban deals pipeline, reports, JWT refresh-token rotation and role-based access.',
   'Live platform', 'https://pipeline-os-project-nu.vercel.app/login', 'bg-accent-cyan text-obsidian-950'],
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">Top 3 <span className="text-gradient-accent">case studies</span></h2>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {items.map(([name, problem, built, status, url, tone]) => (
          <article key={name} className={`flex flex-col rounded-3xl p-7 ${tone}`}>
            <h3 className="font-display text-2xl font-bold">{name}</h3>
            <p className="mt-5 font-mono text-xs uppercase tracking-wider">Problem</p>
            <p className="mt-1 text-sm">{problem}</p>
            <p className="mt-5 font-mono text-xs uppercase tracking-wider">What I built</p>
            <p className="mt-1 text-sm">{built}</p>
            <a href={url} className="mt-auto pt-6 text-sm font-bold underline">{status}: open ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}
