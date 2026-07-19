export interface UserSettingsInput {
  name: string;
  email: string;
  password: string;
}

export interface UserSettingsValidated {
  name: string;
  email: string;
  password: string;
}

export type UserSettingsValidationResult =
  | { success: true; data: UserSettingsValidated }
  | { success: false; errors: string[] };

const NAME_PATTERN = /^[a-zA-Z ]+$/;
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const HAS_NUMBER_PATTERN = /\d/;
const HAS_SPECIAL_CHAR_PATTERN = /[^a-zA-Z0-9]/;

export function validateUserSettings(
  input: UserSettingsInput
): UserSettingsValidationResult {
  const errors: string[] = [];

  if (typeof input.name !== "string" || input.name.trim().length === 0) {
    errors.push("Name is required.");
  } else if (input.name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long.");
  } else if (!NAME_PATTERN.test(input.name.trim())) {
    errors.push("Name must not contain special characters.");
  }

  if (typeof input.email !== "string" || input.email.trim().length === 0) {
    errors.push("Email is required.");
  } else if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.push("Email must be a valid email address.");
  }

  if (typeof input.password !== "string" || input.password.length === 0) {
    errors.push("Password is required.");
  } else {
    if (input.password.length < 8) {
      errors.push("Password must be at least 8 characters long.");
    }
    if (!HAS_NUMBER_PATTERN.test(input.password)) {
      errors.push("Password must contain at least one number.");
    }
    if (!HAS_SPECIAL_CHAR_PATTERN.test(input.password)) {
      errors.push("Password must contain at least one special character.");
    }
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      password: input.password,
    },
  };
}
