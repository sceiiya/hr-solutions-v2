import { useEffect } from 'react';
import type { PageSeoConfig } from '../seo/pages';
import { absoluteUrl, SITE_NAME } from '../seo/site';

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector('link[rel="canonical"]');

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
}

export function applyPageSeo(seo: PageSeoConfig) {
  const url = absoluteUrl(seo.path);
  const robots = seo.noIndex ? 'noindex, nofollow' : 'index, follow';

  document.title = seo.title;

  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'robots', robots);
  upsertCanonical(url);

  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:type', seo.type ?? 'website');
  upsertMeta('property', 'og:url', url);
  upsertMeta('property', 'og:site_name', SITE_NAME);

  upsertMeta('name', 'twitter:card', 'summary');
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
}

export function usePageSeo(seo: PageSeoConfig) {
  const { title, description, path, type, noIndex } = seo;

  useEffect(() => {
    applyPageSeo({ title, description, path, type, noIndex });
  }, [title, description, path, type, noIndex]);
}
