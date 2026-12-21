import { usePageSeo } from '../hooks/usePageSeo';
import type { PageSeoConfig } from '../seo/pages';

export function PageMeta(seo: PageSeoConfig) {
  usePageSeo(seo);
  return null;
}
