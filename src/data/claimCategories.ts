import { ClaimCategory } from '@/types';

export const claimCategories: ClaimCategory[] = [
  {
    id: 'marriage',
    title: 'Marriage Assistance',
    description: 'Financial assistance for marriage of self or dependents',
    icon: 'Heart',
    color: 'text-pink-600',
  },
  {
    id: 'maternity',
    title: 'Maternity / Childbirth',
    description: 'Benefits for childbirth and maternity care',
    icon: 'Baby',
    color: 'text-purple-600',
  },
  {
    id: 'medical',
    title: 'Medical Treatment',
    description: 'Reimbursement for medical expenses and treatment',
    icon: 'Stethoscope',
    color: 'text-red-600',
  },
  {
    id: 'accident',
    title: 'Accident / Death Benefit',
    description: 'Compensation for accidents or death benefits',
    icon: 'AlertTriangle',
    color: 'text-orange-600',
  },
  {
    id: 'vehicle',
    title: 'Vehicle / Auto Subsidy',
    description: 'Subsidy for purchase of vehicle or auto',
    icon: 'Car',
    color: 'text-blue-600',
  },
  {
    id: 'education',
    title: 'Education Assistance',
    description: 'Support for education expenses of dependents',
    icon: 'GraduationCap',
    color: 'text-emerald-600',
  },
  {
    id: 'employment',
    title: 'Employment Certificate',
    description: 'Claims based on service or employment certificate',
    icon: 'FileText',
    color: 'text-indigo-600',
  },
];

export const claimFormFields: Record<string, { name: string; label: string; type: string; required?: boolean }[]> = {
  marriage: [
    { name: 'spouseName', label: 'Spouse Name', type: 'text', required: true },
    { name: 'marriageDate', label: 'Date of Marriage', type: 'date', required: true },
    { name: 'marriagePlace', label: 'Place of Marriage', type: 'text', required: true },
    { name: 'relationWithBeneficiary', label: 'Relation with Beneficiary', type: 'text', required: true },
  ],
  maternity: [
    { name: 'childName', label: 'Child Name', type: 'text', required: true },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
    { name: 'hospitalName', label: 'Hospital Name', type: 'text', required: true },
    { name: 'deliveryType', label: 'Delivery Type (Normal/Cesarean)', type: 'text', required: true },
  ],
  medical: [
    { name: 'hospitalName', label: 'Hospital Name', type: 'text', required: true },
    { name: 'treatmentType', label: 'Type of Treatment', type: 'text', required: true },
    { name: 'admissionDate', label: 'Admission Date', type: 'date', required: true },
    { name: 'dischargeDate', label: 'Discharge Date', type: 'date', required: true },
    { name: 'totalAmount', label: 'Total Amount (₹)', type: 'number', required: true },
  ],
  accident: [
    { name: 'accidentDate', label: 'Date of Accident', type: 'date', required: true },
    { name: 'accidentPlace', label: 'Place of Accident', type: 'text', required: true },
    { name: 'accidentDescription', label: 'Description of Accident', type: 'textarea', required: true },
    { name: 'claimAmount', label: 'Claim Amount (₹)', type: 'number', required: true },
  ],
  vehicle: [
    { name: 'vehicleType', label: 'Vehicle Type', type: 'text', required: true },
    { name: 'vehicleModel', label: 'Vehicle Model', type: 'text', required: true },
    { name: 'purchaseDate', label: 'Purchase Date', type: 'date', required: true },
    { name: 'vehiclePrice', label: 'Vehicle Price (₹)', type: 'number', required: true },
    { name: 'subsidyRequested', label: 'Subsidy Amount Requested (₹)', type: 'number', required: true },
  ],
  education: [
    { name: 'studentName', label: 'Student Name', type: 'text', required: true },
    { name: 'courseName', label: 'Course Name', type: 'text', required: true },
    { name: 'institutionName', label: 'Institution Name', type: 'text', required: true },
    { name: 'academicYear', label: 'Academic Year', type: 'text', required: true },
    { name: 'feeAmount', label: 'Fee Amount (₹)', type: 'number', required: true },
  ],
  employment: [
    { name: 'certificateType', label: 'Certificate Type', type: 'text', required: true },
    { name: 'employerName', label: 'Employer Name', type: 'text', required: true },
    { name: 'serviceFromDate', label: 'Service From Date', type: 'date', required: true },
    { name: 'serviceToDate', label: 'Service To Date', type: 'date', required: true },
    { name: 'purpose', label: 'Purpose of Claim', type: 'textarea', required: true },
  ],
};
