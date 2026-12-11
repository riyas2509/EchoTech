import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export interface FAQItem {
  question: string;
  answer: string;
}

interface SEOProps {
  title: string;
  description: string;
  faq?: FAQItem[];
}

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://echotechai.in').replace(/\/$/, '');
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const SEO: React.FC<SEOProps> = ({ title, description, faq }) => {
  const location = useLocation();

  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${location.pathname === '/' ? '/' : location.pathname}`;
    document.title = title;

    const updateMeta = (selector: string, attribute: string, key: string, content: string) => {
      let element = document.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    updateMeta('meta[name="description"]', 'name', 'description', description);
    updateMeta('meta[name="robots"]', 'name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    updateMeta('meta[property="og:title"]', 'property', 'og:title', title);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description);
    updateMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    updateMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'EchoTech');
    updateMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    updateMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary');
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: 'EchoTech',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/assets/echotech-icon.png`,
        description: 'EchoTech is a human-centric technology company. Its mission is to research, design, and develop technologies and products that empower individuals, enhance human capabilities, simplify complex challenges, and contribute to meaningful human advancement.',
        email: 'riya@echotechai.in',
        slogan: 'Technology should empower humanity, not diminish human agency.'
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: 'EchoTech',
        inLanguage: 'en',
        publisher: { '@id': ORGANIZATION_ID }
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORGANIZATION_ID }
      }
    ];

    if (location.pathname === '/products') {
      graph.push({
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/products#echonote`,
        name: 'EchoNote',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description: 'EchoNote is EchoTech’s project management platform, designed to help teams plan projects, manage tasks and dependencies, collaborate, track progress, and improve work visibility.',
        publisher: { '@id': ORGANIZATION_ID },
        url: 'https://echonote-25.vercel.app/'
      });
    }

    if (faq?.length) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: faq.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer }
        }))
      });
    }

    const script = document.querySelector<HTMLScriptElement>('script[data-schema="echotech-ldjson"]') || document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.schema = 'echotech-ldjson';
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    if (!script.isConnected) document.head.appendChild(script);
  }, [title, description, location.pathname, faq]);

  return null;
};
