import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { NotFound } from './pages/NotFound';
import { metadataFor } from './data/seo';
import './styles.css';

function RouteEffects() {
  const location = useLocation();
  useEffect(() => {
    const page = metadataFor(location.pathname);
    document.title = page.title;

    const tags = {
      'meta[name="description"]': page.description,
      'meta[property="og:title"]': page.title,
      'meta[property="og:description"]': page.description,
      'meta[property="og:url"]': page.canonical,
      'meta[name="twitter:title"]': page.title,
      'meta[name="twitter:description"]': page.description,
      'meta[name="robots"]': page.canonical ? 'index, follow' : 'noindex',
    };
    for (const [selector, content] of Object.entries(tags)) {
      const tag = document.querySelector<HTMLMetaElement>(selector);
      if (tag) tag.content = content;
    }

    const canonical = document.querySelector<HTMLLinkElement>('link[data-portfolio-canonical]');
    if (page.canonical) canonical?.setAttribute('href', page.canonical);
    else canonical?.removeAttribute('href');

    const profile = document.querySelector<HTMLScriptElement>('#portfolio-person');
    if (profile) profile.type = location.pathname === '/' ? 'application/ld+json' : 'application/json';
  }, [location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.pathname, location.hash]);
  return null;
}

function App() {
  return <BrowserRouter><RouteEffects /><Navigation /><Routes><Route path="/" element={<Home />} /><Route path="/projects/:slug" element={<ProjectDetail />} /><Route path="*" element={<NotFound />} /></Routes></BrowserRouter>;
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
