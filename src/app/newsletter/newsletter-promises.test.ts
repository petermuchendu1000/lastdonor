/**
 * The newsletter page may not promise what the sender cannot deliver.
 *
 * [VERIFIED 2026-12-04] `send-newsletter` is scheduled `0 14 * * 4` -- 14:00
 * UTC on Thursday -- and REFUSES EVERY RUN: `route.ts` returns
 * `skipped: true, sent: 0` when `MAILING_POSTAL_ADDRESS` is unset, and that
 * secret is absent from production's 35 (`flyctl secrets list`, 2026-12-04).
 * The page nonetheless said "One email every Thursday", beside a chip saying
 * "Only when there is something to say" -- a fixed schedule and no schedule,
 * one screen apart.
 *
 * It also carried a NAMED ENDORSEMENT ("Linda R., donor from Ohio") and an
 * invented impact figure labelled "Real numbers, real names". `docs/36` is
 * this project's recorded history of forged attribution about named people,
 * and CLAUDE.md forbids a claim the platform cannot substantiate outright.
 *
 * ⚠️ Rule 1 carries a PREMISE test rather than banning the words forever: if
 * the conditional refusal ever goes away, this is re-decided rather than
 * outliving its reason (`docs/186` §6's shape).
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const PAGE = 'src/app/newsletter/page.tsx';
const CRON = 'src/app/api/v1/cron/send-newsletter/route.ts';

const strip = (s: string) =>
  s.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\/\/[^\n]*/g, ' ').replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ');

const page = () => strip(readFileSync(join(ROOT, PAGE), 'utf8'));

describe('premise: the send is conditional, so a cadence cannot be promised', () => {
  it('the cron still refuses the run without a postal address', () => {
    const cron = readFileSync(join(ROOT, CRON), 'utf8');
    expect(cron).toMatch(/MISSING_POSTAL_ADDRESS_REASON/);
    expect(cron).toMatch(/skipped:\s*true/);
  });
});

describe('the newsletter page promises only what it can keep', () => {
  it('anti-vacuity: it is still a subscribe page', () => {
    const src = page();
    expect(src).toMatch(/<NewsletterForm\s*\/>/);
    expect(src).toMatch(/<h1/);
    expect(src.length).toBeGreaterThan(300);
  });

  it('names no delivery cadence', () => {
    const src = page();
    const cadence =
      /\b(every\s+(mon|tues|wednes|thurs|fri|satur|sun)day|weekly|daily|monthly|each\s+week|once\s+a\s+week)\b/i;
    expect(cadence.test(src), 'the page states a delivery cadence the cron can refuse').toBe(false);
  });

  it('carries no testimonial or named endorsement', () => {
    const src = page();
    expect(src).not.toMatch(/<blockquote/i);
    expect(src).not.toMatch(/<figcaption/i);
    // "Linda R., donor from Ohio" -- an initialled name followed by a role.
    expect(src).not.toMatch(/[A-Z][a-z]+\s+[A-Z]\.,\s*\w/);
  });

  it('quotes no money figure as an example of impact', () => {
    const src = page();
    expect(src).not.toMatch(/\$[\d,]{2,}/);
    expect(src).not.toMatch(/real numbers, real names/i);
  });

  it('the matchers actually fire (anti-vacuity)', () => {
    const cadence =
      /\b(every\s+(mon|tues|wednes|thurs|fri|satur|sun)day|weekly|daily|monthly|each\s+week|once\s+a\s+week)\b/i;
    expect(cadence.test('One email every Thursday with reviewed campaigns')).toBe(true);
    expect(cadence.test('Updates about reviewed campaigns.')).toBe(false);
    expect(/[A-Z][a-z]+\s+[A-Z]\.,\s*\w/.test('Linda R., donor from Ohio')).toBe(true);
    expect(/\$[\d,]{2,}/.test('47 donors raised $3,200')).toBe(true);
    expect(strip('{/* every Thursday */}')).not.toMatch(/every\s+thursday/i);
  });
});
