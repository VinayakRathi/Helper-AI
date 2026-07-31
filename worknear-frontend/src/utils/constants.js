/**
 * Application-wide constants.
 * Import as: import { API_BASE_URL, ROLES } from '@/utils/constants';
 */

export const API_BASE_URL = import.meta.env.VITE_API_URL;

export const ROLES = Object.freeze({
  ADMIN:    'ADMIN',
  WORKER:   'WORKER',
  CUSTOMER: 'CUSTOMER',
});

export const STORAGE_KEYS = Object.freeze({
  TOKEN: 'worknear_token',
  USER:  'worknear_user',
  THEME: 'worknear_theme',
});

export const TASK_STATUS = Object.freeze({
  POSTED:      'POSTED',
  ASSIGNED:    'ASSIGNED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED:   'COMPLETED',
  CANCELLED:   'CANCELLED',
});

export const VERIFICATION_STATUS = Object.freeze({
  PENDING:  'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
});

export const MAX_FILE_SIZE_MB = 5;
export const SUPPORTED_FILE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
