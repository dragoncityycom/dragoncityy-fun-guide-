import { useEffect, useState } from 'react';
import { Layout, RouteKey } from './components/Layout';
import { PAGE_SEO, SITE_META } from './data/guides';
import { AboutPage } from './pages/AboutPage';
import { BestElementsPage } from './pages/BestElementsPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { ElementChartPage } from './pages/ElementChartPage';
import { HomePage } from './pages/HomePage';

function resolveRouteFromPath(pathname: string): RouteKey {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  switch (normalized) {
    case '/element-chart':
      return 'element-chart';
    case '/best-elements':
      return 'best-elements';
    case '/about':
      return 'about';
    case '/disclaimer':
      return 'disclaimer';
    default:
      return 'home';
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteKey>(() =>
    resolveRouteFromPath(window.location.pathname),
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync SEO meta tags, canonical URL, and JSON-LD structured data per route
  useEffect(() => {
    const seo = PAGE_SEO[route] ?? PAGE_SEO.home;
    document.title = seo.title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    const canonicalUrl = `${SITE_META.siteUrl}${seo.path}`;

    updateMeta('meta[name="description"]', seo.description);
    updateMeta('meta[property="og:url"]', canonicalUrl);
    updateMeta('meta[property="og:title"]', seo.title);
    updateMeta('meta[property="og:description"]', seo.description);
    updateMeta('meta[name="twitter:title"]', seo.title);
    updateMeta('meta[name="twitter:description"]', seo.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const ldScript = document.getElementById('structured-data');
    if (ldScript) {
      const isGuide = route === 'element-chart' || route === 'best-elements';
      const schema = isGuide
        ? {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: seo.title,
            description: seo.description,
            dateModified: '2026-11-28',
            author: {
              '@type': 'Person',
              name: SITE_META.author.name,
            },
            publisher: {
              '@type': 'Organization',
              name: SITE_META.name,
              url: SITE_META.siteUrl,
            },
            mainEntityOfPage: canonicalUrl,
          }
        : {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_META.name,
            url: SITE_META.siteUrl,
            description: seo.description,
          };
      ldScript.textContent = JSON.stringify(schema);
    }
  }, [route]);

  const handleNavigate = (nextRoute: RouteKey, hash?: string) => {
    const targetPath = PAGE_SEO[nextRoute]?.path ?? '/';
    const targetUrl = hash ? `${targetPath}#${hash}` : targetPath;

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(nextRoute);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <Layout currentRoute={route} onNavigate={handleNavigate}>
      {route === 'home' && <HomePage onNavigate={handleNavigate} />}
      {route === 'element-chart' && <ElementChartPage onNavigate={handleNavigate} />}
      {route === 'best-elements' && <BestElementsPage onNavigate={handleNavigate} />}
      {route === 'about' && <AboutPage onNavigate={handleNavigate} />}
      {route === 'disclaimer' && <DisclaimerPage onNavigate={handleNavigate} />}
    </Layout>
  );
}
