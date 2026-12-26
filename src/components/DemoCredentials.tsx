import { useState } from 'react';
import { Copy, MessageCircle } from 'lucide-react';
export function DemoCredentials({ email, password }: {email:string;password:string}) {
  const [copied,setCopied]=useState('');
  async function copy(value:string,label:string){try{await navigator.clipboard.writeText(value);setCopied(label);}catch{setCopied('manual');}}
  return <section className="mt-4 rounded-xl border border-accent-cyan/25 bg-accent-cyan/[0.06] p-3 text-xs">
    <h2 className="font-semibold text-accent-cyan">Explore the client workspace</h2>
    <p className="mt-1 text-slate-300">Sign in with these demo credentials to explore the real client panel with sample data.</p>
    <dl className="mt-3 space-y-2">{[['Demo email',email],['Demo password',password]].map(([label,value])=><div key={label}><dt className="text-slate-400">{label}</dt><dd className="flex items-center justify-between gap-2"><span className="font-mono break-all text-slate-100">{value}</span><button type="button" aria-label={'Copy '+label} className="shrink-0 inline-flex items-center gap-1 rounded-md border border-white/20 px-2 py-1 hover:bg-white/10" onClick={()=>copy(value,label)}><Copy size={12}/>{copied===label?'Copied':'Copy'}</button></dd></div>)}</dl>
    {copied==='manual'&&<p role="status" className="mt-1 text-slate-300">Select and copy the credential manually.</p>}
    <p className="mt-3 text-slate-400">A private admin panel exists. Real workspace access requires administrator approval.</p>
    <a href="https://wa.me/917989335763?text=Hello%2C%20I%20would%20like%20to%20request%20access%20to%20PipelineOS." target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-2 font-semibold text-emerald-400 hover:underline"><MessageCircle size={18}/> Contact the administrator on WhatsApp to request real access.</a>
  </section>;
}
