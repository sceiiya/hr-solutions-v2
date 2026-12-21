export type UserRole = 'applicant' | 'employee' | 'admin';

export interface User {
  id: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  middleName?: string;
  username: string;
  email: string;
  phoneNumber?: string;
  profilePic?: string;
  jobPosition?: string;
  jobType?: string;
  country?: string;
  city?: string;
  provinceState?: string;
  street?: string;
  postalId?: string;
  status?: string;
  appliedAt?: string;
  joinedAt?: string;
  archivedAt?: string;
  createdAt: string;
}

export interface JobApplication {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  jobPosition: string;
  jobType: string;
  country: string;
  city?: string;
  provinceState?: string;
  street?: string;
  postalId?: string;
  highestEd: string;
  highestEdAttended: string;
  lastOccupation: string;
  lastOccupationAttended: string;
  aboutMe: string;
  status: 'processing' | 'approved' | 'rejected';
  createdAt: string;
}

export interface IncentivePoints {
  id: string;
  employeeId: string;
  status: 'active' | 'inactive';
  totalPoints: number;
  unusedPoints: number;
  convertedAt?: string;
  convertedPoints: number;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  type: 'Full-Time' | 'Part-Time';
  location: string;
  description: string;
  requirements: string[];
  isActive: boolean;
}

export interface PointActivity {
  id: string;
  employeeId: string;
  type: 'earned' | 'converted';
  points: number;
  description: string;
  createdAt: string;
}
