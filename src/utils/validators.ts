/**
 * Form Validators
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export const validateRequired = (value: string, fieldName: string): ValidationResult => {
  if (!value || value.trim() === '') {
    return { isValid: false, error: `${fieldName} is required` };
  }
  return { isValid: true };
};

export const validateEmail = (email: string): ValidationResult => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Invalid email format' };
  }
  return { isValid: true };
};

export const validatePhone = (phone: string): ValidationResult => {
  const phoneRegex = /^[0-9]{10,15}$/;
  if (!phoneRegex.test(phone)) {
    return { isValid: false, error: 'Invalid phone number (10-15 digits)' };
  }
  return { isValid: true };
};

export const validatePrice = (price: number | undefined): ValidationResult => {
  if (price !== undefined && price < 0) {
    return { isValid: false, error: 'Price cannot be negative' };
  }
  return { isValid: true };
};

export const validateArray = (arr: string[], fieldName: string): ValidationResult => {
  if (!arr || arr.length === 0) {
    return { isValid: false, error: `At least one ${fieldName} is required` };
  }
  return { isValid: true };
};

export const validatePassword = (password: string): ValidationResult => {
  if (password.length < 6) {
    return { isValid: false, error: 'Password must be at least 6 characters' };
  }
  return { isValid: true };
};
