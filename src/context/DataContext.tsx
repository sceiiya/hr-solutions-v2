import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { JobApplication, IncentivePoints, User, PointActivity } from '../types';
import { demoApplications, demoEmployeePoints, demoPointActivities, demoUsers } from '../data/seedData';

interface DataContextType {
  applications: JobApplication[];
  submitApplication: (application: Omit<JobApplication, 'id' | 'status' | 'createdAt'>) => void;
  updateApplicationStatus: (id: string, status: JobApplication['status']) => void;
  getApplicationsByUser: (userId: string) => JobApplication[];
  
  points: Record<string, IncentivePoints>;
  getPointsByUser: (userId: string) => IncentivePoints | null;
  claimTaskPoints: (userId: string, points?: number) => boolean;
  convertPoints: (userId: string) => { success: boolean; message: string };
  
  activities: PointActivity[];
  getActivitiesByUser: (userId: string) => PointActivity[];
  
  employees: User[];
  getEmployees: () => User[];
  createEmployee: (employee: Omit<User, 'id' | 'createdAt'>) => void;
  updateEmployee: (id: string, updates: Partial<User>) => void;
  archiveEmployee: (id: string) => void;
  
  awardPoints: (employeeId: string, points: number, description: string) => boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const APPLICATIONS_KEY = 'hr_solutions_applications';
const POINTS_KEY = 'hr_solutions_points';
const ACTIVITIES_KEY = 'hr_solutions_activities';
const EMPLOYEES_KEY = 'hr_solutions_users';

export function DataProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [points, setPoints] = useState<Record<string, IncentivePoints>>({});
  const [activities, setActivities] = useState<PointActivity[]>([]);
  const [employees, setEmployees] = useState<User[]>([]);

  useEffect(() => {
    const storedApps = localStorage.getItem(APPLICATIONS_KEY);
    if (storedApps) {
      setApplications(JSON.parse(storedApps));
    } else {
      setApplications(demoApplications);
      localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(demoApplications));
    }

    const storedPoints = localStorage.getItem(POINTS_KEY);
    if (storedPoints) {
      setPoints(JSON.parse(storedPoints));
    } else {
      const initialPoints = { [demoEmployeePoints.employeeId]: demoEmployeePoints };
      setPoints(initialPoints);
      localStorage.setItem(POINTS_KEY, JSON.stringify(initialPoints));
    }

    const storedActivities = localStorage.getItem(ACTIVITIES_KEY);
    if (storedActivities) {
      setActivities(JSON.parse(storedActivities));
    } else {
      setActivities(demoPointActivities);
      localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(demoPointActivities));
    }

    const storedEmployees = localStorage.getItem(EMPLOYEES_KEY);
    if (storedEmployees) {
      setEmployees(JSON.parse(storedEmployees));
    } else {
      setEmployees(demoUsers);
      localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(demoUsers));
    }
  }, []);

  const saveApplications = (apps: JobApplication[]) => {
    setApplications(apps);
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(apps));
  };

  const savePoints = (pts: Record<string, IncentivePoints>) => {
    setPoints(pts);
    localStorage.setItem(POINTS_KEY, JSON.stringify(pts));
  };

  const saveActivities = (acts: PointActivity[]) => {
    setActivities(acts);
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(acts));
  };

  const saveEmployees = (emps: User[]) => {
    setEmployees(emps);
    localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(emps));
  };

  const submitApplication = (application: Omit<JobApplication, 'id' | 'status' | 'createdAt'>) => {
    const newApp: JobApplication = {
      ...application,
      id: `app-${Date.now()}`,
      status: 'processing',
      createdAt: new Date().toISOString(),
    };
    saveApplications([...applications, newApp]);
  };

  const updateApplicationStatus = (id: string, status: JobApplication['status']) => {
    const updated = applications.map(app => 
      app.id === id ? { ...app, status } : app
    );
    saveApplications(updated);
  };

  const getApplicationsByUser = (userId: string) => {
    return applications.filter(app => app.employeeId === userId);
  };

  const getPointsByUser = (userId: string): IncentivePoints | null => {
    return points[userId] || null;
  };

  const initializePoints = (userId: string): IncentivePoints => {
    const newPoints: IncentivePoints = {
      id: `points-${Date.now()}`,
      employeeId: userId,
      status: 'active',
      totalPoints: 0,
      unusedPoints: 0,
      convertedPoints: 0,
    };
    const updated = { ...points, [userId]: newPoints };
    savePoints(updated);
    return newPoints;
  };

  const claimTaskPoints = (userId: string, pointsToAdd: number = 255): boolean => {
    let userPoints = points[userId];
    if (!userPoints) {
      userPoints = initializePoints(userId);
    }

    const updated = {
      ...points,
      [userId]: {
        ...userPoints,
        totalPoints: userPoints.totalPoints + pointsToAdd,
        unusedPoints: userPoints.unusedPoints + pointsToAdd,
      },
    };
    savePoints(updated);

    const newActivity: PointActivity = {
      id: `activity-${Date.now()}`,
      employeeId: userId,
      type: 'earned',
      points: pointsToAdd,
      description: 'Task completed - Points claimed',
      createdAt: new Date().toISOString(),
    };
    saveActivities([newActivity, ...activities]);

    return true;
  };

  const convertPoints = (userId: string): { success: boolean; message: string } => {
    const userPoints = points[userId];
    if (!userPoints) {
      return { success: false, message: 'No points record found.' };
    }

    if (userPoints.unusedPoints < 500) {
      return { success: false, message: 'You need at least 500 points to convert. Keep earning!' };
    }

    if (userPoints.convertedAt) {
      const lastConverted = new Date(userPoints.convertedAt);
      const daysSinceConversion = Math.floor((Date.now() - lastConverted.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysSinceConversion < 15) {
        const daysRemaining = 15 - daysSinceConversion;
        return { 
          success: false, 
          message: `You can only convert points every 15 days. ${daysRemaining} days remaining.` 
        };
      }
    }

    const pointsToConvert = userPoints.unusedPoints;
    const updated = {
      ...points,
      [userId]: {
        ...userPoints,
        unusedPoints: 0,
        convertedPoints: userPoints.convertedPoints + pointsToConvert,
        convertedAt: new Date().toISOString(),
      },
    };
    savePoints(updated);

    const newActivity: PointActivity = {
      id: `activity-${Date.now()}`,
      employeeId: userId,
      type: 'converted',
      points: pointsToConvert,
      description: 'Points converted to payroll bonus',
      createdAt: new Date().toISOString(),
    };
    saveActivities([newActivity, ...activities]);

    return { 
      success: true, 
      message: `Successfully converted ${pointsToConvert} points to $${(pointsToConvert / 100).toFixed(2)} payroll bonus!` 
    };
  };

  const getActivitiesByUser = (userId: string) => {
    return activities.filter(act => act.employeeId === userId);
  };

  const getEmployees = () => {
    return employees.filter(e => !e.archivedAt);
  };

  const createEmployee = (employee: Omit<User, 'id' | 'createdAt'>) => {
    const newEmployee: User = {
      ...employee,
      id: `user-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    
    const initPoints: IncentivePoints = {
      id: `points-${Date.now()}`,
      employeeId: newEmployee.id,
      status: 'active',
      totalPoints: 0,
      unusedPoints: 0,
      convertedPoints: 0,
    };
    
    saveEmployees([...employees, newEmployee]);
    savePoints({ ...points, [newEmployee.id]: initPoints });
  };

  const updateEmployee = (id: string, updates: Partial<User>) => {
    const updated = employees.map(emp => 
      emp.id === id ? { ...emp, ...updates } : emp
    );
    saveEmployees(updated);
  };

  const archiveEmployee = (id: string) => {
    const updated = employees.map(emp => 
      emp.id === id ? { ...emp, archivedAt: new Date().toISOString(), status: 'archived' } : emp
    );
    saveEmployees(updated);

    if (points[id]) {
      const updatedPoints = { ...points, [id]: { ...points[id], status: 'inactive' as const } };
      savePoints(updatedPoints);
    }
  };

  const awardPoints = (employeeId: string, pointsToAward: number, description: string): boolean => {
    let userPoints = points[employeeId];
    if (!userPoints) {
      userPoints = initializePoints(employeeId);
    }

    const updated = {
      ...points,
      [employeeId]: {
        ...userPoints,
        totalPoints: userPoints.totalPoints + pointsToAward,
        unusedPoints: userPoints.unusedPoints + pointsToAward,
      },
    };
    savePoints(updated);

    const newActivity: PointActivity = {
      id: `activity-${Date.now()}`,
      employeeId,
      type: 'earned',
      points: pointsToAward,
      description: description || 'Points awarded by HR Admin',
      createdAt: new Date().toISOString(),
    };
    saveActivities([newActivity, ...activities]);

    return true;
  };

  return (
    <DataContext.Provider value={{
      applications,
      submitApplication,
      updateApplicationStatus,
      getApplicationsByUser,
      points,
      getPointsByUser,
      claimTaskPoints,
      convertPoints,
      activities,
      getActivitiesByUser,
      employees,
      getEmployees,
      createEmployee,
      updateEmployee,
      archiveEmployee,
      awardPoints,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
