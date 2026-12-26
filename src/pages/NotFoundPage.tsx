import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  title?: string;
  message?: string;
}

export function NotFoundPage({
  title = 'Page Not Found',
  message = "The page you're looking for doesn't exist or has moved.",
}: NotFoundPageProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[75vh] items-center justify-center px-5 pt-28 pb-20"
    >
      <div className="glass-card max-w-lg rounded-3xl p-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-white">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{message}</p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent-cyan px-6 py-3 text-sm font-semibold text-obsidian-950 transition hover:brightness-110"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Showcase
        </Link>
      </div>
    </motion.section>
  );
}
