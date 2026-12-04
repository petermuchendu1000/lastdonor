/**
 * The password policy is ONE definition, and the screens agree with it.
 *
 * Written 2026-12-03 with docs/186, when the owner lowered the floor from 10 to
 * 6. The floor was written out by hand FOUR times — `passwordSchema`, the
 * register page's own local schema, and the live rule checklist on both the
 * register and reset-password pages — so the screens and the server could hold
 * different password policies with nothing failing. Lowering it is what exposed
 * that: `src/app/register/page.tsx` had its own `.min(10)` and never imported
 * `passwordSchema`, so changing the shared schema alone would have left the
 * register screen refusing a password the API accepts, and the request would
 * never have been sent.
 *
 * Rule 1 is the substantive one and it EXECUTES both halves: a text rule cannot
 * see which way a comparison points (docs/162 §5.1), so the checklist and the
 * schema are run against the same corpus and required to agree. Rules 2-4 are
 * sweeps that stop a second copy of the floor appearing, and they DISCOVER the
 * consumer pages from disk rather than naming them, so a third password screen
 * is covered the day it is written.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_RULES,
  passwordSchema,
} from './user';

const ROOT = process.cwd();
const SRC = join(ROOT, 'src');

/** The one file permitted to state the floor. */
const POLICY_FILE = join('src', 'lib', 'validators', 'user.ts');

/**
 * Comments are stripped before every sweep. The comment block above, and the
 * ones this change added to `user.ts` and `register/page.tsx`, necessarily
 * QUOTE the forbidden forms in order to explain them — so a raw-source sweep
 * reports the fix as the defect (docs/116 §4, docs/167 §8, docs/171).
 */
function stripComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\/\/[^\n]*/g, ' ');
}

function sourceFiles(): string[] {
  const out: string[] = [];
  (function walk(dir: string) {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) {
        if (entry === 'node_modules' || entry === '.next') continue;
        walk(full);
        continue;
      }
      if (!/\.tsx?$/.test(entry)) continue;
      if (/\.test\.tsx?$/.test(entry)) continue;
      out.push(full);
    }
  })(SRC);
  return out;
}

const FILES = sourceFiles();

/** Non-test files that render the shared checklist. Discovered, not listed. */
const CONSUMERS = FILES.filter((f) =>
  /PASSWORD_RULES/.test(stripComments(readFileSync(f, 'utf8'))),
);

/** A password of exactly `n` characters satisfying every character class. */
const atLength = (n: number) => `Aa1${'b'.repeat(Math.max(0, n - 3))}`;

/** Every displayed rule passes. */
const checklistAccepts = (pw: string) => PASSWORD_RULES.every((r) => r.test(pw));
const schemaAccepts = (pw: string) => passwordSchema.safeParse(pw).success;

describe('the floor is what the owner set', () => {
  it('is 6 (docs/186)', () => {
    expect(PASSWORD_MIN_LENGTH).toBe(6);
  });

  it('is a floor the character classes can actually be satisfied within', () => {
    // 'Aa1' is three characters, so a floor below 3 could not be met at all by
    // any password, and `atLength` could not build an honest sample.
    expect(PASSWORD_MIN_LENGTH).toBeGreaterThanOrEqual(3);
    expect(schemaAccepts(atLength(PASSWORD_MIN_LENGTH))).toBe(true);
  });
});

describe('rule 1: the checklist and the schema accept the same passwords', () => {
  /**
   * Both a password the schema takes and several it refuses, each refused for a
   * DIFFERENT rule, so a checklist that dropped any one rule disagrees here.
   */
  const CORPUS: ReadonlyArray<{ pw: string; why: string }> = [
    { pw: atLength(PASSWORD_MIN_LENGTH), why: 'exactly the floor, all classes' },
    { pw: atLength(PASSWORD_MIN_LENGTH + 6), why: 'comfortably long' },
    { pw: atLength(PASSWORD_MIN_LENGTH - 1), why: 'one below the floor' },
    { pw: '', why: 'empty' },
    { pw: 'a', why: 'single character' },
    { pw: 'aa1bbbbb', why: 'no uppercase' },
    { pw: 'AA1BBBBB', why: 'no lowercase' },
    { pw: 'AabbbbbB', why: 'no digit' },
    { pw: 'P@ssw0rd!!AB', why: 'punctuation is allowed, not required' },
  ];

  it('agrees on every password in the corpus', () => {
    const disagreements = CORPUS.filter(
      ({ pw }) => checklistAccepts(pw) !== schemaAccepts(pw),
    ).map(({ pw, why }) => `${why}: checklist=${checklistAccepts(pw)} schema=${schemaAccepts(pw)}`);

    expect(disagreements).toEqual([]);
  });

  it('the corpus can actually discriminate (anti-vacuity)', () => {
    // An agreement test over a corpus that is all-accept or all-reject passes
    // against a checklist of `() => true` (docs/163 §5.1).
    const accepted = CORPUS.filter(({ pw }) => schemaAccepts(pw));
    const rejected = CORPUS.filter(({ pw }) => !schemaAccepts(pw));
    expect(accepted.length).toBeGreaterThan(0);
    expect(rejected.length).toBeGreaterThan(0);
    expect(PASSWORD_RULES.length).toBeGreaterThanOrEqual(4);

    // And at least one sample must fail ONLY on length, or a checklist that
    // dropped the length rule entirely would still agree everywhere.
    const lengthOnly = atLength(PASSWORD_MIN_LENGTH - 1);
    expect(/[A-Z]/.test(lengthOnly)).toBe(true);
    expect(/[a-z]/.test(lengthOnly)).toBe(true);
    expect(/[0-9]/.test(lengthOnly)).toBe(true);
    expect(schemaAccepts(lengthOnly)).toBe(false);
  });

  /**
   * Rule 1 measures BEHAVIOUR, so a label that drifted while its test stayed
   * correct would slip past it — the screen would say "At least 10 characters"
   * over a field that accepts 6. The label must therefore name the floor it
   * enforces. This asserts the number is present, not the surrounding wording,
   * so the copy can be rewritten freely (docs/160 §5.2, docs/163 §5.2).
   */
  it('the length rule names the floor it enforces', () => {
    const lengthRule = PASSWORD_RULES.find(
      (r) => r.test(atLength(PASSWORD_MIN_LENGTH)) && !r.test(atLength(PASSWORD_MIN_LENGTH - 1)),
    );
    expect(lengthRule, 'no rule discriminates on length alone').toBeDefined();
    expect(lengthRule!.label).toContain(String(PASSWORD_MIN_LENGTH));
  });

  /**
   * ⚠️ The agreement above holds only WITHIN the maximum, and that is a real
   * and deliberately-unfixed gap, recorded here rather than left invisible:
   * the checklist displays no maximum, so a password over PASSWORD_MAX_LENGTH
   * shows every rule met and is still refused. On the reset-password page the
   * zod message is rendered beneath the field; on the register page no
   * `errors.password` message is rendered at all, so there it is a silent
   * refusal. Reported in docs/186 §5, not fixed — adding a fifth row to a
   * checklist every user reads, to warn about a 128-character ceiling almost
   * nobody reaches, is a product call and not a side effect of a floor change.
   */
  it('records the known exception above the maximum', () => {
    const tooLong = atLength(PASSWORD_MAX_LENGTH + 1);
    expect(tooLong).toHaveLength(PASSWORD_MAX_LENGTH + 1);
    expect(checklistAccepts(tooLong)).toBe(true);
    expect(schemaAccepts(tooLong)).toBe(false);
  });
});

describe('rule 2: the floor is stated in exactly one file', () => {
  it('no other source file writes the checklist label', () => {
    const offenders = FILES.filter((f) => {
      if (f.endsWith(POLICY_FILE)) return false;
      return /At least \d+ characters/.test(stripComments(readFileSync(f, 'utf8')));
    }).map((f) => f.slice(ROOT.length + 1));

    expect(offenders).toEqual([]);
  });

  it('no other source file sets a password length minimum above 1', () => {
    // `.min(1, 'Password is required')` is a PRESENCE check, not a policy
    // floor — `loginSchema` and `src/app/login/page.tsx` both use it, and must
    // keep doing so. Anything above 1 is a second copy of the policy.
    const offenders: string[] = [];
    for (const f of FILES) {
      if (f.endsWith(POLICY_FILE)) continue;
      const code = stripComments(readFileSync(f, 'utf8'));
      for (const m of code.matchAll(/password/gi)) {
        const window = code.slice(m.index, m.index + 200);
        const min = window.match(/\.min\(\s*(\d+)/);
        if (min && Number(min[1]) > 1) {
          offenders.push(`${f.slice(ROOT.length + 1)}: .min(${min[1]})`);
          break;
        }
      }
    }
    expect(offenders).toEqual([]);
  });

  it('the matchers actually fire (anti-vacuity)', () => {
    /**
     * ⚠️ The first version of this control asserted that the POLICY FILE
     * contains `At least \d+ characters`, and it failed — correctly. The policy
     * file writes that label as a template literal interpolating the constant,
     * so it does not contain the hand-written form, which is the whole point:
     * the sweep bans a WRITTEN-OUT floor, and the one legitimate definition is
     * derived. The rule was right and my control asserted the wrong property.
     *
     * So the control proves the matcher works against synthetic samples, and
     * separately that the policy file states the floor the derived way.
     */
    const forbiddenLabel = /At least \d+ characters/;
    expect(forbiddenLabel.test("{ label: 'At least 10 characters' }")).toBe(true);
    expect(forbiddenLabel.test('`At least ${PASSWORD_MIN_LENGTH} characters`')).toBe(false);

    const forbiddenMin = /\.min\(\s*(\d+)/;
    expect(forbiddenMin.test(".min(10, 'Password must be at least 10 characters')")).toBe(true);
    expect(forbiddenMin.test('.min(PASSWORD_MIN_LENGTH, msg)')).toBe(false);

    // The stripper must really remove a comment, or every sweep above is blind
    // to real code while passing on prose.
    expect(stripComments('/* At least 9 characters */').trim()).toBe('');
    expect(stripComments("// .min(10, 'x')").trim()).toBe('');

    const policy = stripComments(readFileSync(join(ROOT, POLICY_FILE), 'utf8'));
    expect(/\.min\(\s*PASSWORD_MIN_LENGTH/.test(policy)).toBe(true);
    expect(/At least \$\{PASSWORD_MIN_LENGTH\} characters/.test(policy)).toBe(true);
    // And the sweep must be looking at a non-empty file set.
    expect(FILES.length).toBeGreaterThan(100);
  });
});

describe('rule 3: every screen showing password rules uses the shared ones', () => {
  it('found the screens (anti-vacuity)', () => {
    const names = CONSUMERS.map((f) => f.slice(ROOT.length + 1));
    expect(names).toContain('src/app/register/page.tsx');
    expect(names).toContain('src/app/login/reset-password/page.tsx');
  });

  it('imports them from the validator and declares no local copy', () => {
    const offenders: string[] = [];
    for (const f of CONSUMERS) {
      const code = stripComments(readFileSync(f, 'utf8'));
      const rel = f.slice(ROOT.length + 1);
      if (f.endsWith(POLICY_FILE)) continue;
      if (!/import\s*\{[^}]*PASSWORD_RULES[^}]*\}\s*from\s*['"]@\/lib\/validators\/user['"]/.test(code)) {
        offenders.push(`${rel}: does not import PASSWORD_RULES from the validator`);
      }
      if (/const\s+PASSWORD_RULES\s*=/.test(code)) {
        offenders.push(`${rel}: declares its own PASSWORD_RULES`);
      }
      // A hand-rolled length comparison is how the checklist drifted before.
      if (/\.length\s*>=\s*\d+/.test(code)) {
        offenders.push(`${rel}: compares a length against a literal`);
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe('rule 4: the register screen validates against the shared schema', () => {
  /**
   * The screen keeps its own schema for name and email — those genuinely differ
   * from the server's, and it exists for live field feedback. What it may NOT
   * do is describe the password itself, because then the screen and
   * `POST /api/auth/register` hold two policies.
   */
  it('uses passwordSchema for the password field', () => {
    const code = stripComments(
      readFileSync(join(ROOT, 'src/app/register/page.tsx'), 'utf8'),
    );
    expect(code).toMatch(/password:\s*passwordSchema/);
    expect(code).toMatch(
      /import\s*\{[^}]*passwordSchema[^}]*\}\s*from\s*['"]@\/lib\/validators\/user['"]/,
    );
    // And it must not re-describe the password with its own character rules.
    const passwordBlock = code.slice(
      code.indexOf('password:'),
      code.indexOf('password:') + 200,
    );
    expect(passwordBlock).not.toMatch(/regex\(/);
  });
});
