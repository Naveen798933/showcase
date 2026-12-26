import { useEffect } from 'react';

interface SEOOptions {
  title: string;
  description?: string;
}

const DEFAULT_TITLE = 'Kota Naveen — Selected Engineering Projects';
const DEFAULT_DESC =
  "Kota Naveen's recruiter-focused engineering portfolio showcasing 10 selected full-stack, AI, systems engineering, and interactive frontend projects with live links, source code, and honest scope notes.";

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
