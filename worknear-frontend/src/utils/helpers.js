/**
 * Pure utility/helper functions shared across the application.
 * Import as: import { formatCurrency, truncate } from '@/utils/helpers';
 */

/** Format a number as Indian Rupee currency string. */
export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount ?? 0);

/** Truncate a string to maxLen and append ellipsis. */
export const truncate = (str, maxLen = 60) =>
  str && str.length > maxLen ? str.slice(0, maxLen) + '…' : str;

/** Format ISO date string to "DD MMM YYYY". */
export const formatDate = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

/** Get initials from a full name (max 2 chars). */
export const getInitials = (name = '') =>
  name.trim().split(' ').slice(0, 2).map(w => w[0]?.toUpperCase()).join('');

/** Deep clone a plain object (avoids mutating state). */
export const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

/** Debounce a function by delay ms. */
export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
};

/** Validate an Indian mobile number (starts with 6-9, 10 digits). */
export const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(phone);

/** Validate a basic email format. */
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/** Get role-based home route. */
export const getRoleHome = (role) => {
  if (role === 'ADMIN')    return '/admin';
  if (role === 'WORKER')   return '/worker';
  if (role === 'CUSTOMER') return '/customer';
  return '/landing';
};
