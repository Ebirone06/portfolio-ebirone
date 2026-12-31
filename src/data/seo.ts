import { redactAiRelease } from './projects';

export const siteOrigin = 'https://ebironemichael.vercel.app';
export const portrait = '/ebirone-michael-portrait.webp';

export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${siteOrigin}/#person`,
  name: 'Ebirone Michael',
  url: `${siteOrigin}/`,
  image: siteOrigin + portrait,
  description: 'Student developer pursuing a B.Tech in Artificial Intelligence and Data Science.',
  sameAs: [
    'https://github.com/Ebirone06',
    'https://www.linkedin.com/in/ebironemichael/',
  ],
};

type PageMetadata = { title: string; description: string };

export const pages: Record<string, PageMetadata> = {
  '/': {
    title: 'Ebirone Michael | Software Developer & Portfolio',
    description: "Explore Ebirone Michael's portfolio, software development projects, open-source RedactAI application, Materials academic resource application, technical skills and professional experience.",
  },
  '/projects/materials': {
    title: 'Materials | Ebirone Michael',
    description: 'Explore Materials, an Android app built with Kotlin and Firebase for sharing academic resources through separate staff and student workflows.',
  },
  '/projects/redactai': {
    title: 'RedactAI | Ebirone Michael',
    description: `Explore RedactAI ${redactAiRelease.version}, an open-source local PDF redaction app with human review, optional English OCR and export verification.`,
  },
};

export function metadataFor(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = pages[path];
  return {
    title: page?.title ?? 'Page not found | Ebirone Michael',
    description: page?.description ?? 'This portfolio page could not be found.',
    canonical: page ? siteOrigin + path : '',
  };
}
