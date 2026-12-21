import { useLocation } from 'react-router-dom';
import { PageMeta } from './PageMeta';
import { getSeoForPath } from '../seo/pages';

export function RouteSeo() {
  const { pathname } = useLocation();
  return <PageMeta {...getSeoForPath(pathname)} />;
}
