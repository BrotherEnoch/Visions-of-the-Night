// src/utils/validators.ts
export const validateEmail = (email: string): boolean => {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(email);
};

export const validatePassword = (password: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  if (password.length < 8) errors.push("Password must be at least 8 characters");
  if (!/[A-Z]/.test(password)) errors.push("Password must contain an uppercase letter");
  if (!/[a-z]/.test(password)) errors.push("Password must contain a lowercase letter");
  if (!/[0-9]/.test(password)) errors.push("Password must contain a number");

  return { valid: errors.length === 0, errors };
};

export const validateDreamDescription = (description: string): boolean => {
  return description.trim().length >= 20;
};

export const isValidFileType = (file: File, types: string[]) => {
  return types.some((type) => file.type.startsWith(type));
};