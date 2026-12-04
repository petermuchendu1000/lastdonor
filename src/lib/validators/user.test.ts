import { describe, it, expect } from 'vitest';
import {
  PASSWORD_MIN_LENGTH,
  registerSchema,
  loginSchema,
  updateProfileSchema,
} from '@/lib/validators/user';

/**
 * A password of exactly `n` characters that satisfies every character class, so
 * length is the only rule under test in either direction.
 *
 * The boundary is DERIVED from `PASSWORD_MIN_LENGTH` rather than written out:
 * this test used to assert that `'Short1'` was rejected, and `'Short1'` is six
 * characters, so it became a VALID password the moment the floor dropped to 6
 * (docs/186) — a test pinning a number the schema had moved away from.
 */
const passwordOfLength = (n: number) => `Aa1${'b'.repeat(Math.max(0, n - 3))}`;

describe('registerSchema', () => {
  const validInput = {
    email: 'user@example.com',
    password: 'SecurePass1',
    name: 'Test User',
  };

  it('accepts valid registration input', () => {
    const result = registerSchema.safeParse(validInput);
    expect(result.success).toBe(true);
  });

  it('rejects a password one character below the minimum length', () => {
    const password = passwordOfLength(PASSWORD_MIN_LENGTH - 1);
    // Asserted, not assumed: the helper must really produce that length, or
    // this test would be measuring a password of some other size.
    expect(password).toHaveLength(PASSWORD_MIN_LENGTH - 1);
    const result = registerSchema.safeParse({ ...validInput, password });
    expect(result.success).toBe(false);
  });

  it('accepts a password of exactly the minimum length', () => {
    const password = passwordOfLength(PASSWORD_MIN_LENGTH);
    expect(password).toHaveLength(PASSWORD_MIN_LENGTH);
    const result = registerSchema.safeParse({ ...validInput, password });
    expect(result.success).toBe(true);
  });

  it('rejects password without uppercase letter', () => {
    const result = registerSchema.safeParse({ ...validInput, password: 'alllowercase1' });
    expect(result.success).toBe(false);
  });

  it('rejects password without lowercase letter', () => {
    const result = registerSchema.safeParse({ ...validInput, password: 'ALLUPPERCASE1' });
    expect(result.success).toBe(false);
  });

  it('rejects password without digit', () => {
    const result = registerSchema.safeParse({ ...validInput, password: 'NoDigitsHere' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid email', () => {
    const result = registerSchema.safeParse({ ...validInput, email: 'invalid' });
    expect(result.success).toBe(false);
  });

  it('rejects missing name', () => {
    const { name: _name, ...noName } = validInput;
    const result = registerSchema.safeParse(noName);
    expect(result.success).toBe(false);
  });

  it('rejects empty name', () => {
    const result = registerSchema.safeParse({ ...validInput, name: '' });
    expect(result.success).toBe(false);
  });

  it('rejects name longer than 100 characters', () => {
    const result = registerSchema.safeParse({ ...validInput, name: 'a'.repeat(101) });
    expect(result.success).toBe(false);
  });
});

describe('loginSchema', () => {
  it('accepts valid login input', () => {
    const result = loginSchema.safeParse({ email: 'user@example.com', password: 'pass' });
    expect(result.success).toBe(true);
  });

  it('rejects invalid email', () => {
    const result = loginSchema.safeParse({ email: 'bad', password: 'pass' });
    expect(result.success).toBe(false);
  });

  it('rejects empty password', () => {
    const result = loginSchema.safeParse({ email: 'user@example.com', password: '' });
    expect(result.success).toBe(false);
  });
});

describe('updateProfileSchema', () => {
  it('accepts valid profile update', () => {
    const result = updateProfileSchema.safeParse({ name: 'Jane Doe' });
    expect(result.success).toBe(true);
  });

  it('accepts empty object', () => {
    const result = updateProfileSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('accepts location update', () => {
    const result = updateProfileSchema.safeParse({ location: 'Portland, OR' });
    expect(result.success).toBe(true);
  });

  it('accepts avatarUrl update', () => {
    const result = updateProfileSchema.safeParse({ avatarUrl: 'https://example.com/avatar.jpg' });
    expect(result.success).toBe(true);
  });

  it('rejects invalid avatarUrl', () => {
    const result = updateProfileSchema.safeParse({ avatarUrl: 'not-a-url' });
    expect(result.success).toBe(false);
  });

  it('rejects name longer than 100 characters', () => {
    const result = updateProfileSchema.safeParse({ name: 'a'.repeat(101) });
    expect(result.success).toBe(false);
  });
});
