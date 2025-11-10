// User roles for role-based access control
export const ADMIN_ROLE = 'Admin' as const;
export const USER_ROLE = 'User' as const;

// Medical categories
export const MEDICAL_CATEGORIES = {
   GENERAL: 'general',
   CARDIOLOGY: 'cardiology',
   ONCOLOGY: 'oncology',
   NEUROLOGY: 'neurology',
   PEDIATRICS: 'pediatrics',
   EMERGENCY: 'emergency',
   PHARMACOLOGY: 'pharmacology',
   SURGERY: 'surgery',
   PSYCHIATRY: 'psychiatry',
   DERMATOLOGY: 'dermatology',
} as const;
