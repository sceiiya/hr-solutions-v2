export const SITE_NAME = 'HR Solutions';
export const SITE_URL = 'https://hr-solutions-v2.vercel.app';
export const DEFAULT_DESCRIPTION =
  'HR Solutions is a modern Human Resource Information System for careers, employee management, attendance, payroll, and incentive points.';
export const THEME_COLOR = '#34d399';

export function absoluteUrl(path: string): string {
  if (!path || path === '/') {
    return `${SITE_URL}/`;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}
