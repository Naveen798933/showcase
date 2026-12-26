import { useEffect } from 'react';

interface SEOOptions {
  title: string;
  description?: string;
}

const DEFAULT_TITLE = 'Vanguard — Software Engineering Project Showcase';
const DEFAULT_DESC =
  'A curated, recruiter-focused portfolio and project showcase featuring production web applications, interactive 3D experiences, developer tooling, and systems engineering work.';

export function useDocumentTitle({ title, description }: SEOOptions) {
  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) {
      ogDesc.setAttribute('content', description);
    }

    return () => {
      document.title = DEFAULT_TITLE;
      if (metaDesc) metaDesc.setAttribute('content', DEFAULT_DESC);
      if (ogTitle) ogTitle.setAttribute('content', DEFAULT_TITLE);
      if (ogDesc) ogDesc.setAttribute('content', DEFAULT_DESC);
    };
  }, [title, description]);
}
