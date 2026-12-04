import { z } from 'zod';

/**
 * The password floor, owner decision 2026-12-03 (docs/186): 6, down from 10.
 *
 * It is a named constant because the floor was written out FOUR times by hand —
 * here, in `register/page.tsx`'s own local schema, and in the on-screen rule
 * checklist of both the register and reset-password pages — so the screens and
 * the server could disagree about the policy with nothing failing. Lowering it
 * to 6 is what exposed that: changing this line alone leaves the register screen
 * refusing a password the API accepts.
 *
 * Do NOT write the number anywhere else. `password-policy.test.ts` fails the
 * build on a second copy, and asserts by execution that the checklist and the
 * schema accept exactly the same passwords.
 */
export const PASSWORD_MIN_LENGTH = 6;

/**
 * Max 128 prevents bcrypt DoS (bcrypt truncates at 72 bytes but we cap at 128
 * to avoid wasting memory on hashing enormous payloads).
 */
export const PASSWORD_MAX_LENGTH = 128;

/**
 * Shared password schema for registration and password reset.
 * Requirements: PASSWORD_MIN_LENGTH+ chars, uppercase, lowercase, digit,
 * PASSWORD_MAX_LENGTH max.
 *
 * ⚠️ Length is NOT the only control on a weak password, and that matters more
 * at 6 than it did at 10: both routes that set a password also call
 * `checkPwnedPassword` (`src/lib/password.ts`) AFTER this schema and BEFORE
 * hashing, so a short password in the HaveIBeenPwned corpus is still refused.
 * That check fails OPEN on timeout by deliberate decision, so it is a
 * mitigation and not a guarantee.
 */
export const passwordSchema = z
  .string()
  .min(PASSWORD_MIN_LENGTH, `Password must be at least ${PASSWORD_MIN_LENGTH} characters`)
  .max(PASSWORD_MAX_LENGTH, `Password must be under ${PASSWORD_MAX_LENGTH} characters`)
  .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Must contain at least one digit');

/**
 * The on-screen checklist shown live as somebody types, on both the register
 * and the reset-password pages. It lives here, beside `passwordSchema`, because
 * a checklist that disagrees with the schema tells the user a password is fine
 * and then refuses it — or marks a rule unmet for a password that is accepted.
 *
 * This module imports nothing but zod, so a `'use client'` page may import it
 * (the inverse of the `docs/139` §7 trap: a shared value must not live in a
 * client module, and this is not one).
 */
export const PASSWORD_RULES = [
  {
    label: `At least ${PASSWORD_MIN_LENGTH} characters`,
    test: (v: string) => v.length >= PASSWORD_MIN_LENGTH,
  },
  { label: 'One uppercase letter', test: (v: string) => /[A-Z]/.test(v) },
  { label: 'One lowercase letter', test: (v: string) => /[a-z]/.test(v) },
  { label: 'One digit', test: (v: string) => /[0-9]/.test(v) },
] as const;

export const registerSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  password: passwordSchema,
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be under 100 characters'),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const resetPasswordSchema = z
  .object({
    email: z.string().trim().toLowerCase().email('Enter a valid email address'),
    token: z.string().min(1, 'Reset token is required'),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

/** Server-side schema for the reset-password API (no confirmPassword). */
export const resetPasswordApiSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  token: z.string().min(1, 'Reset token is required'),
  password: passwordSchema,
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be under 100 characters').optional(),
  location: z.string().trim().max(100, 'Location must be under 100 characters').optional(),
  avatarUrl: z.string().url('Enter a valid URL').refine(
    (url) => /^https?:\/\//i.test(url),
    'Only http and https URLs are allowed'
  ).optional(),
});

/**
 * Preferences a user may set. `z.object` strips unknown keys, so a key missing
 * from this schema can never be written by `PUT /api/v1/users/settings` — the
 * toggle silently does nothing.
 *
 * Audit notes, 2026-10-15:
 *  - `emailNotifications` was READ by `src/lib/notifications.ts` (the sole gate
 *    on ~20 transactional emails) but was absent here, so no user could ever
 *    turn notification email off. Added.
 *  - `emailNewCampaigns` was written by the UI and read nowhere, and nothing in
 *    `src/` sends a new-campaign alert. Removed rather than left as a toggle
 *    that records consent it cannot act on. Restore it together with the send
 *    site, not before.
 */
export const userPreferencesSchema = z.object({
  /** Global gate on notification email (`src/lib/notifications.ts:wantsEmail`). */
  emailNotifications: z.boolean().optional(),
  emailDonationReceipts: z.boolean().optional(),
  emailCampaignUpdates: z.boolean().optional(),
  emailNewsletter: z.boolean().optional(),
  showProfilePublicly: z.boolean().optional(),
  showDonationsPublicly: z.boolean().optional(),
  showBadgesPublicly: z.boolean().optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type UserPreferences = z.infer<typeof userPreferencesSchema>;
