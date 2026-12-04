/**
 * An auth screen is a form, not a pitch.
 *
 * Owner instruction, 2026-12-04: "the signup page violates this rule. Its
 * meant for signup not stories!!!! Simplicity wins!"
 *
 * Measured before the cut (Chromium, 390px): `/register` was 2,098px tall for
 * a three-field form, 81 words in <main>, and the first input sat below the
 * fold behind a heading, a subtitle, and a three-bullet pitch. After: 33
 * words, 1,836px, and the whole card fits a screen -- the remaining height is
 * the sitewide footer, which is a different surface.
 *
 * What was removed, and why each is not merely long:
 *  - "Takes under 30 seconds" -- a performance claim nobody measured.
 *  - Three benefit bullets -- a sales pitch on a form. `docs/122` and
 *    `docs/127` had already had to correct two rounds of these for naming
 *    features that do not exist; the pitch itself was what kept regenerating
 *    them, so the pitch goes rather than its third draft.
 *  - "No spam. We'll never share or sell your email." -- WIDER THAN THE
 *    POLICY IT REASSURES ABOUT. `/privacy` discloses "Resend: For
 *    transactional emails" as a recipient and claims only "we never share it
 *    FOR PROFIT". An unqualified "never share" contradicts our own
 *    disclosure; that is `docs/152`'s class, not a style question.
 *
 * Rule 2 is the anti-vacuity control: without it, deleting the form satisfies
 * rule 1 perfectly.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();

/** Comments necessarily quote what they forbid (docs/116 §4, docs/167 §8). */
const strip = (s: string) =>
  s.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\/\/[^\n]*/g, ' ').replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ');

/** Discovered from disk: /register, and every screen under /login. */
function authScreens(): string[] {
  const out: string[] = [];
  const add = (rel: string) => {
    if (existsSync(join(ROOT, rel, 'page.tsx'))) out.push(join(rel, 'page.tsx'));
  };
  add('src/app/register');
  const loginDir = join(ROOT, 'src/app/login');
  add('src/app/login');
  for (const e of readdirSync(loginDir)) {
    if (statSync(join(loginDir, e)).isDirectory()) add(join('src/app/login', e));
  }
  return out;
}

const SCREENS = authScreens();
const read = (rel: string) => strip(readFileSync(join(ROOT, rel), 'utf8'));

describe('auth screens are forms, not pitches', () => {
  it('found the screens (anti-vacuity)', () => {
    expect(SCREENS).toContain('src/app/register/page.tsx');
    expect(SCREENS).toContain('src/app/login/page.tsx');
    expect(SCREENS.length).toBeGreaterThanOrEqual(3);
  });

  it('rule 1: no bullet list on any auth screen', () => {
    const offenders = SCREENS.filter((f) => /<ul[\s>]|<li[\s>]/.test(read(f)));
    expect(offenders).toEqual([]);
  });

  it('rule 2: the signup form still collects what it needs (anti-vacuity)', () => {
    const src = read('src/app/register/page.tsx');
    for (const id of ['id="name"', 'id="email"', 'id="password"']) {
      expect(src, `register page lost ${id}`).toContain(id);
    }
    expect(src).toMatch(/type="submit"/);
    // And the shared policy is still what validates it (docs/186).
    expect(src).toMatch(/password:\s*passwordSchema/);
  });
});

describe('rule 3: no surface promises more than /privacy does', () => {
  const PRIVACY = 'src/app/privacy/page.tsx';

  it('premise: /privacy still discloses an email recipient and qualifies its claim', () => {
    // If this ever stops being true, the rule below needs re-deciding rather
    // than silently continuing to forbid a sentence that became accurate.
    const privacy = readFileSync(join(ROOT, PRIVACY), 'utf8');
    expect(privacy).toMatch(/Resend/);
    expect(privacy).toMatch(/for profit/i);
  });

  it('no page claims it never shares your email', () => {
    const files: string[] = [];
    (function walk(dir: string) {
      for (const e of readdirSync(dir)) {
        const full = join(dir, e);
        if (statSync(full).isDirectory()) {
          if (e === 'node_modules' || e === '.next') continue;
          walk(full);
        } else if (/\.tsx?$/.test(e) && !/\.test\.tsx?$/.test(e)) {
          files.push(full);
        }
      }
    })(join(ROOT, 'src'));

    const claim = /never\s+(?:share|sell)[^.<>{}]{0,60}email/i;
    const offenders = files
      .filter((f) => !f.endsWith(PRIVACY))
      .filter((f) => claim.test(strip(readFileSync(f, 'utf8'))))
      .map((f) => f.slice(ROOT.length + 1));

    expect(offenders).toEqual([]);
  });

  it('the matcher actually fires (anti-vacuity)', () => {
    const claim = /never\s+(?:share|sell)[^.<>{}]{0,60}email/i;
    expect(claim.test("<span>No spam. We'll never share or sell your email.</span>")).toBe(true);
    expect(claim.test('we never share it for profit')).toBe(false);
    // ⚠️ This asserted `.trim() === ''` first and FAILED -- strip() removes the
    // comment BODY and leaves the JSX braces, so the result is "{ }". The
    // stripper was right and the control was wrong (docs/186 §6 again). What
    // matters is that the CLAIM is gone, so that is what is asserted.
    expect(claim.test(strip('{/* never share or sell your email */}'))).toBe(false);
    expect(claim.test(strip('// never share or sell your email'))).toBe(false);
  });
});
