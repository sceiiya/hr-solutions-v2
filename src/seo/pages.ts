import { DEFAULT_DESCRIPTION, SITE_NAME } from './site';

export type OgType = 'website' | 'article';

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  type?: OgType;
  noIndex?: boolean;
}

function page(
  path: string,
  title: string,
  description: string,
  options?: { type?: OgType; noIndex?: boolean },
): PageSeoConfig {
  return {
    path,
    title,
    description,
    type: options?.type ?? 'website',
    noIndex: options?.noIndex ?? false,
  };
}

export const PAGE_SEO = {
  home: page(
    '/',
    `${SITE_NAME} | Human Resource Information System`,
    DEFAULT_DESCRIPTION,
  ),
  login: page(
    '/login',
    `Login | ${SITE_NAME}`,
    'Sign in to the HR Solutions portal to access your dashboard, applications, attendance, payroll, and employee tools.',
  ),
  register: page(
    '/register',
    `Register | ${SITE_NAME}`,
    'Create an HR Solutions account to apply for open roles or access employee and HR administration features.',
  ),
  careers: page(
    '/careers',
    `Careers & Job Openings | ${SITE_NAME}`,
    'Browse current HR Solutions job openings, review role requirements, and apply for full-time or part-time positions.',
  ),
  about: page(
    '/about',
    `About | ${SITE_NAME}`,
    'Learn about HR Solutions, our mission, and the HR tools we provide for applications, employee management, and incentive points.',
  ),
  dashboard: page(
    '/dashboard',
    `Dashboard | ${SITE_NAME}`,
    'View your HR Solutions dashboard with role-based shortcuts for applications, attendance, payroll, and team management.',
    { noIndex: true },
  ),
  apply: page(
    '/apply',
    `Job Application | ${SITE_NAME}`,
    'Submit a job application to HR Solutions with your personal details, education, work history, and preferred position.',
    { noIndex: true },
  ),
  applicationStatus: page(
    '/application-status',
    `Application Status | ${SITE_NAME}`,
    'Track the status of your HR Solutions job applications and review submitted application details.',
    { noIndex: true },
  ),
  myPoints: page(
    '/my-points',
    `My Incentive Points | ${SITE_NAME}`,
    'View, claim, and convert HR Solutions incentive points into payroll bonuses.',
    { noIndex: true },
  ),
  employees: page(
    '/employees',
    `Team Directory | ${SITE_NAME}`,
    'Browse the HR Solutions employee directory, including roles, contact details, and team locations.',
    { noIndex: true },
  ),
  attendance: page(
    '/attendance',
    `Attendance | ${SITE_NAME}`,
    'Check in, check out, and review your HR Solutions attendance history.',
    { noIndex: true },
  ),
  payroll: page(
    '/payroll',
    `Payroll | ${SITE_NAME}`,
    'Review HR Solutions payroll summaries, bonuses from converted points, deductions, and pay history.',
    { noIndex: true },
  ),
  adminApplications: page(
    '/admin/applications',
    `Job Applications Admin | ${SITE_NAME}`,
    'Review, approve, or reject HR Solutions job applications from the HR admin panel.',
    { noIndex: true },
  ),
  adminEmployees: page(
    '/admin/employees',
    `Employee Management | ${SITE_NAME}`,
    'Manage HR Solutions employee records, review profiles, and archive team members.',
    { noIndex: true },
  ),
  adminAwardPoints: page(
    '/admin/award-points',
    `Award Incentive Points | ${SITE_NAME}`,
    'Award incentive points to HR Solutions employees and review current point balances.',
    { noIndex: true },
  ),
  adminCreateEmployee: page(
    '/admin/create-employee',
    `Create Employee | ${SITE_NAME}`,
    'Add a new employee to HR Solutions with role, position, and contact information.',
    { noIndex: true },
  ),
  notFound: page(
    '/404',
    `Page Not Found | ${SITE_NAME}`,
    'The requested HR Solutions page could not be found.',
    { noIndex: true },
  ),
} as const satisfies Record<string, PageSeoConfig>;

const SEO_BY_PATH: Record<string, PageSeoConfig> = {
  '/': PAGE_SEO.home,
  '/login': PAGE_SEO.login,
  '/register': PAGE_SEO.register,
  '/careers': PAGE_SEO.careers,
  '/about': PAGE_SEO.about,
  '/dashboard': PAGE_SEO.dashboard,
  '/apply': PAGE_SEO.apply,
  '/application-status': PAGE_SEO.applicationStatus,
  '/my-points': PAGE_SEO.myPoints,
  '/employees': PAGE_SEO.employees,
  '/attendance': PAGE_SEO.attendance,
  '/payroll': PAGE_SEO.payroll,
  '/admin/applications': PAGE_SEO.adminApplications,
  '/admin/employees': PAGE_SEO.adminEmployees,
  '/admin/award-points': PAGE_SEO.adminAwardPoints,
  '/admin/create-employee': PAGE_SEO.adminCreateEmployee,
  '/home': PAGE_SEO.dashboard,
};

export function normalizePath(pathname: string): string {
  if (!pathname) {
    return '/';
  }

  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function getSeoForPath(pathname: string): PageSeoConfig {
  const path = normalizePath(pathname);

  if (SEO_BY_PATH[path]) {
    return SEO_BY_PATH[path];
  }

  if (path === '/team' || path.startsWith('/team/')) {
    return { ...PAGE_SEO.dashboard, path };
  }

  return { ...PAGE_SEO.notFound, path };
}

export const PUBLIC_SITEMAP_PATHS = [
  PAGE_SEO.home.path,
  PAGE_SEO.about.path,
  PAGE_SEO.careers.path,
  PAGE_SEO.login.path,
  PAGE_SEO.register.path,
] as const;
