import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Application, ApplicationStatus, ApplicationType, ClaimType, DashboardStats } from '@/types';

interface ApplicationContextType {
  applications: Application[];
  addApplication: (app: Omit<Application, 'id' | 'createdDate' | 'status'>) => string;
  updateApplicationStatus: (id: string, status: ApplicationStatus, remarks?: string) => void;
  getApplicationsByUser: (userId: string) => Application[];
  getStats: () => DashboardStats;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(undefined);

// Demo applications
const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'APP001',
    userId: '1',
    applicationType: 'claim',
    claimType: 'medical',
    status: 'approved',
    createdDate: '2024-01-15',
    formData: { memberName: 'Rajesh Kumar', hospitalName: 'Apollo Hospital', amount: '25000' },
    documents: [{ id: 'd1', fileName: 'medical_bill.pdf', fileType: 'application/pdf', uploadDate: '2024-01-15' }],
  },
  {
    id: 'APP002',
    userId: '1',
    applicationType: 'claim',
    claimType: 'education',
    status: 'pending',
    createdDate: '2024-01-20',
    formData: { memberName: 'Rajesh Kumar', studentName: 'Priya Kumar', courseName: 'B.Tech' },
    documents: [{ id: 'd2', fileName: 'bonafide.pdf', fileType: 'application/pdf', uploadDate: '2024-01-20' }],
  },
  {
    id: 'APP003',
    userId: '1',
    applicationType: 'renewal',
    status: 'rejected',
    createdDate: '2024-01-10',
    remarks: 'Documents incomplete',
    formData: { memberName: 'Rajesh Kumar', renewalYear: '2024' },
    documents: [],
  },
];

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('welfareApplications');
    if (stored) {
      setApplications(JSON.parse(stored));
    } else {
      setApplications(INITIAL_APPLICATIONS);
      localStorage.setItem('welfareApplications', JSON.stringify(INITIAL_APPLICATIONS));
    }
  }, []);

  const saveApplications = (apps: Application[]) => {
    setApplications(apps);
    localStorage.setItem('welfareApplications', JSON.stringify(apps));
  };

  const addApplication = (app: Omit<Application, 'id' | 'createdDate' | 'status'>): string => {
    const newId = `APP${String(applications.length + 1).padStart(3, '0')}`;
    const newApp: Application = {
      ...app,
      id: newId,
      status: 'pending',
      createdDate: new Date().toISOString().split('T')[0],
    };
    saveApplications([...applications, newApp]);
    return newId;
  };

  const updateApplicationStatus = (id: string, status: ApplicationStatus, remarks?: string) => {
    const updated = applications.map((app) =>
      app.id === id ? { ...app, status, remarks: remarks || app.remarks } : app
    );
    saveApplications(updated);
  };

  const getApplicationsByUser = (userId: string) => {
    return applications.filter((app) => app.userId === userId);
  };

  const getStats = (): DashboardStats => {
    const claims = applications.filter((app) => app.applicationType === 'claim');
    const renewals = applications.filter((app) => app.applicationType === 'renewal');
    
    const claimsByType: Record<ClaimType, number> = {
      marriage: 0,
      maternity: 0,
      medical: 0,
      accident: 0,
      vehicle: 0,
      education: 0,
      employment: 0,
    };

    claims.forEach((claim) => {
      if (claim.claimType) {
        claimsByType[claim.claimType]++;
      }
    });

    return {
      totalApplications: applications.length,
      totalClaims: claims.length,
      totalRenewals: renewals.length,
      approved: applications.filter((app) => app.status === 'approved').length,
      pending: applications.filter((app) => app.status === 'pending').length,
      rejected: applications.filter((app) => app.status === 'rejected').length,
      claimsByType,
    };
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        addApplication,
        updateApplicationStatus,
        getApplicationsByUser,
        getStats,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplications() {
  const context = useContext(ApplicationContext);
  if (context === undefined) {
    throw new Error('useApplications must be used within an ApplicationProvider');
  }
  return context;
}
