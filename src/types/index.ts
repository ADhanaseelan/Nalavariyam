export type UserRole = 'user' | 'admin';

export type ApplicationType = 'claim' | 'renewal';

export type ClaimType = 
  | 'marriage'
  | 'maternity'
  | 'medical'
  | 'accident'
  | 'vehicle'
  | 'education'
  | 'employment';

export type ApplicationStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  name: string;
  mobile: string;
  role: UserRole;
  registrationNumber?: string;
  aadhaarNumber?: string;
  address?: string;
}

export interface Application {
  id: string;
  userId: string;
  applicationType: ApplicationType;
  claimType?: ClaimType;
  status: ApplicationStatus;
  createdDate: string;
  remarks?: string;
  formData: Record<string, string>;
  documents: Document[];
}

export interface Document {
  id: string;
  fileName: string;
  fileType: string;
  uploadDate: string;
}

export interface ClaimCategory {
  id: ClaimType;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface DashboardStats {
  totalApplications: number;
  totalClaims: number;
  totalRenewals: number;
  approved: number;
  pending: number;
  rejected: number;
  claimsByType: Record<ClaimType, number>;
}
