export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const phoneRegex = /^[0-9]{10}$/;

export const validateEmail = (email: string): boolean => {
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const cleanPhone = phone.replace(/\D/g, '');
  return phoneRegex.test(cleanPhone);
};

export const validateRegistrationForm = (data: Record<string, string>): { valid: boolean; error?: string } => {
  if (!data.name || !data.email || !data.college || !data.event || !data.phone) {
    return { valid: false, error: 'Please fill in all required fields.' };
  }

  if (!validateEmail(data.email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  if (!validatePhone(data.phone)) {
    return { valid: false, error: 'Please enter a valid 10-digit phone number.' };
  }

  return { valid: true };
};

export const validateContactForm = (data: Record<string, string>): { valid: boolean; error?: string } => {
  if (!data.name || !data.email || !data.message) {
    return { valid: false, error: 'Please fill in all required fields.' };
  }

  if (!validateEmail(data.email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  return { valid: true };
};
