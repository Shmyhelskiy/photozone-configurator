export const validatePhoneInput = (value: string): string => {
  // Allow only digits and '+'
  return value.replace(/[^0-9+]/g, '');
};

export const isPhoneInputCharsValid = (value: string): boolean => {
  return /^[0-9+]*$/.test(value);
};
