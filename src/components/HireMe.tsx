import { useState } from 'react';
import { resolveAssetUrl } from '../data/projects';

export function HireMe() {
  const [open, setOpen] = useState(false);
  const item = 'rounded-full bg-white px-5 py-3 text-sm font-semibold text-obsidian-950 shadow-xl';
  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-2">
      {open && (
        <>
          <a className={item} href={resolveAssetUrl('Kota-Naveen-Resume.pdf')} download>Download resume</a>
          <a className={item} href="mailto:naveenwebdeveloper30@gmail.com">Email me</a>
          <a className={item} href="https://wa.me/917989335763">WhatsApp</a>
        </>
      )}
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="rounded-full bg-accent-cyan px-6 py-4 font-bold text-obsidian-950 shadow-2xl">
        {open ? 'Close ✕' : 'Hire me 👋'}
      </button>
    </div>
  );
}
