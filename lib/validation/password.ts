import { z } from "zod";

/**
 * Standard enterprise password schema enforced across the entire application:
 * - At least 8 characters
 * - At least one uppercase letter (A-Z)
 * - At least one lowercase letter (a-z)
 * - At least one numeric digit (0-9)
 * - At least one special character (!@#$%^&* etc.)
 */
export const strongPasswordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters long.")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter (A-Z).")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter (a-z).")
  .regex(/[0-9]/, "Password must contain at least one number (0-9).")
  .regex(
    /[^A-Za-z0-9]/,
    "Password must contain at least one special character (e.g. !@#$%^&*)."
  );

/**
 * Login password schema:
 * Enforces non-empty and at least 8 characters.
 */
export const loginPasswordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.");

export interface PasswordCriteriaCheck {
  minLength: boolean;
  hasUpper: boolean;
  hasLower: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
}

export const checkPasswordCriteria = (pwd: string): PasswordCriteriaCheck => ({
  minLength: pwd.length >= 8,
  hasUpper: /[A-Z]/.test(pwd),
  hasLower: /[a-z]/.test(pwd),
  hasNumber: /[0-9]/.test(pwd),
  hasSpecial: /[^A-Za-z0-9]/.test(pwd),
});
