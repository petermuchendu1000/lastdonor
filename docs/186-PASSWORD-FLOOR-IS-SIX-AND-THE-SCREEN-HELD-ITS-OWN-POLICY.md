# 186 — The password floor is six, and the register screen held its own policy

**Date:** 2026-12-03
**Status:** landed on `claude/cool-planck-7vpyb9`, **NOT deployed** (standing owner
instruction, 2026-10-22).
**Owner decision:** the minimum password length is **6**, down from 10.

---

## 1. What was decided

`PASSWORD_MIN_LENGTH = 6` in `src/lib/validators/user.ts`, and it is now a named
constant rather than a number written out in four places.

The character-class requirements are **unchanged** — uppercase, lowercase and a
digit are all still required, and the 128-character maximum still applies. Only
the length floor moved, because only the length floor was asked about.

## 2. The finding: changing the floor would not have changed the register screen

This is the part worth reading. The instruction was one number, and the number
lived in four places:

| # | Site | Form |
|---|---|---|
| 1 | `src/lib/validators/user.ts:11` | `.min(10, 'Password must be at least 10 characters')` |
| 2 | `src/app/register/page.tsx:25` | `.min(10, 'Must be at least 10 characters')` — **a second, independent schema** |
| 3 | `src/app/register/page.tsx:34` | `{ label: 'At least 10 characters', test: (v) => v.length >= 10 }` |
| 4 | `src/app/login/reset-password/page.tsx:26` | the same checklist entry again |

Site 2 is the defect. **[VERIFIED] by reading all three files completely plus the
API route:** `src/app/register/page.tsx` declared its own `const registerSchema`
and **never imported `passwordSchema`**, while
`src/app/api/auth/register/route.ts:10,70` imports and parses the one in
`validators/user.ts`. Two different schemas under one name, so the screen and the
API held two independent password policies.

The consequence of the literal reading of the instruction — edit
`validators/user.ts` and stop — is therefore: the API starts accepting a
six-character password, the register screen goes on refusing it, **and the request
is never sent**. The change would have looked applied and done nothing where a new
user meets it. `src/app/login/reset-password/page.tsx` was half-wired: it imported
`passwordSchema` for validation (so it would have followed the floor) and
hand-wrote its on-screen checklist, so it would have told the user "At least 10
characters" over a field that accepted 6.

This is the drift class this codebase keeps meeting — `docs/146` (a count and its
own link), `docs/152` (two policy pages on one fact), `docs/164` (eight copies of
a three-value enum), `docs/165` (two predicates that agreed, wrongly). The fix is
one definition, not four careful edits.

## 3. What now holds the line, and what does not

Length was never the only control, and that matters more at 6 than at 10.
**[VERIFIED] by enumerating every call site:**

- **Breach check.** `checkPwnedPassword` (HaveIBeenPwned, k-anonymity range API)
  runs on **both** password-setting paths — `register/route.ts:91` and
  `reset-password/route.ts:77` — after schema validation and before hashing. A
  short password that appears in a public breach corpus is still refused, which
  removes most of what people actually type at six characters.
  ⚠️ It **fails open** on timeout or any non-200, by deliberate decision recorded
  in `src/lib/password.ts:84-87`. So it is a mitigation, not a guarantee.
- **Online guessing** is bounded by the per-email lockout at five failed attempts
  (`docs/126`, enforced in one SQL statement) and the `auth` rate tier at
  10/60s per IP.
- **Offline guessing** is bounded by HMAC-SHA256 with a server-side pepper that
  never enters the database, then bcrypt at cost 12 (`src/lib/password.ts`).
- **Exactly two production paths set a password** — the two routes above. A third
  `hashPassword` caller exists in `scripts/seed-payout-journey.ts` (a 17-character
  fixture, unaffected).
- **No existing user is affected.** `loginSchema.password` is `.min(1)` — a
  presence check — and nothing re-validates a stored password against the policy,
  so lowering a floor cannot invalidate an account.

### The trade-off, stated honestly

[ESTIMATE — method: combinatorial, over the 94 printable ASCII characters,
ignoring the class requirements, which reduce the space slightly] a uniformly
random 6-character password is one of ~6.9×10¹¹; at 10 characters, ~5.4×10¹⁹. The
floor therefore gives up roughly **7.8×10⁷** — close to eight orders of magnitude
— of brute-force work *for a randomly chosen password*.

⚠️ That number is an upper bound on an attacker's search space, **not** a model of
what people choose; real passwords are drawn from a far smaller distribution,
which is exactly why the breach check carries more weight here than the arithmetic
does. [UNKNOWN] how long bcrypt cost 12 plus the pepper makes that search take on
any particular hardware — no benchmark was run, and none is quoted.

## 4. Rejected alternatives

1. **Edit `passwordSchema` only** (the literal instruction). Rejected: §2 — the
   register screen keeps its own `.min(10)` and the floor does not move where it
   is met.
2. **Edit all four sites and leave them separate.** Rejected: it satisfies today's
   instruction and rearms on the next one. The four copies are the defect.
3. **Also relax the uppercase/lowercase/digit requirements.** Rejected: not asked
   for, and at six characters those classes are most of what the policy still is.
4. **Keep a local schema on the register screen for "faster feedback".** Rejected:
   the screen keeps its own schema for `name` and `email`, which genuinely differ
   from the server's, but the password field now uses the shared
   `passwordSchema`. A test pins it, because this is the exact divergence that
   made the floor change a no-op.
5. **Put `PASSWORD_RULES` in a shared client component instead of the validator.**
   Rejected: `validators/user.ts` imports nothing but zod, so a `'use client'`
   page may import it — the inverse of the `docs/139` §7 trap, where a server page
   importing a value from a client module silently received a client-reference
   proxy and rendered blank.

## 5. A silent refusal this change INTRODUCED, caught by reading its own diff

⚠️ **An earlier draft of this section called this pre-existing and unfixed. That
was wrong, and the correction matters more than the defect.**

The checklist displays four rules and **no maximum**, so a password longer than
`PASSWORD_MAX_LENGTH` (128) shows all four ticks met. The question is what
happens next, and the answer changed:

- **Before:** the register screen's local schema had `.min(10)` and three regexes
  and **no `.max()`**. An over-long password therefore passed client validation,
  was sent, and the server refused it — and `page.tsx:132-137` surfaces a server
  error with `setError(body?.error?.message ...)`, so the user read *"Password
  must be under 128 characters"*.
- **After pointing the screen at `passwordSchema`:** the shared schema carries
  `.max(PASSWORD_MAX_LENGTH)`, so the password is now blocked **client-side**.
  And [VERIFIED by grepping every `errors.` reference in that file] the register
  page renders `errors.name` and `errors.email` and **no `errors.password` at
  all** — so the form simply did not proceed, with every rule green and nothing
  shown.

So the fix for one silent divergence introduced a different silent refusal. It is
narrow — 129+ characters — but it is a regression caused by this change, which is
why it is fixed here rather than filed: the password field now renders its
message, with `role="alert"` and wired into `aria-describedby`, matching the name
and email fields above it and the reset-password page, which already did.
`register/page.test.tsx` drives an over-long password and asserts **all four rules
read met, no request is made, and a message naming the maximum appears** — the
three facts together, because the message only matters given the first two.

What is still NOT done: the checklist has no maximum **row**. Adding a fifth
line to a checklist every new user reads, to warn about a ceiling almost nobody
reaches, is a product call and not a side effect of a floor change. The message
covers the case; the missing row is cosmetic. `password-policy.test.ts` asserts
the rules/schema disagreement above the maximum as a **known exception**, so it
is recorded in code rather than left invisible, and the agreement property in §6
is scoped to passwords within the maximum rather than overstated as total.

**How it was caught:** by reading the diff line by line at G15A and noticing that
`passwordSchema` carries a `.max()` the deleted local copy did not — then
checking whether the register page surfaces a password error, rather than
assuming it did. Nothing failed; no test covered an over-long password on that
screen, and none would have.

## 6. How it is held

`src/lib/validators/password-policy.test.ts`, 12 tests, four rules:

- **Rule 1 — agreement, by EXECUTION.** The checklist and the schema are run
  against one corpus and must accept the same passwords. It is executed rather
  than read, because a text rule cannot see which way a comparison points
  (`docs/162` §5.1). The corpus carries a case that fails on length **alone**, or
  a checklist that dropped the length rule would agree everywhere; plus an
  anti-vacuity row requiring the corpus to contain both an accept and a reject
  (`docs/163` §5.1). A separate test requires the length rule's **label to name
  the floor**, since rule 1 measures behaviour and would not see a label that
  drifted while its test stayed right.
- **Rule 2 — the floor is stated once.** No other source file may carry the
  written-out label or a password `.min(n)` with `n > 1`. ⚠️ `n === 1` is
  permitted and must stay permitted: `loginSchema` and `src/app/login/page.tsx`
  both use `.min(1, 'Password is required')`, which is a presence check and not a
  policy floor.
- **Rule 3 — every screen that shows password rules uses the shared ones.** The
  consumer set is **discovered from disk** (any non-test file naming
  `PASSWORD_RULES`), so a third password screen is covered the day it is written,
  and each must import the rules, declare no local copy, and contain no
  `length >= <literal>`.
- **Rule 4 — the register screen validates against `passwordSchema`.**

Comments are stripped before every sweep. This is not optional: the comments added
by this change necessarily **quote** `.min(10, …)` and `'At least 10 characters'`
in order to explain them, so a raw-source sweep reports the fix as the defect
(`docs/116` §4, `docs/167` §8, `docs/171`).

### Mutation results — 10 rows, all behaving (8 killed, 2 must-pass held)

| Row | Expect | Result | Mutation |
|---|---|---|---|
| R1 | FIRE | 1 failed | the floor put back to 10 |
| R2 | FIRE | 4 failed | **the real pre-change state** — the screen re-declares its own password policy |
| R3 | FIRE | 3 failed | the screen re-declares its own checklist with a written-out floor |
| R4 | FIRE | 3 failed | the checklist stops agreeing with the schema |
| R5 | FIRE | 5 failed | the length rule is dropped from the checklist |
| R6 | FIRE | 2 failed | the reset-password screen re-declares its own checklist |
| R7 | MUST PASS | 0 failed | a comment quoting both forbidden forms |
| R8 | MUST PASS | 0 failed | a rule's copy is reworded |
| R9 | FIRE | 2 failed | the label drifts to a wrong number while its test stays correct |
| R10 | FIRE | 1 failed | the password error message is removed — §5's silent refusal restored |

Run in a `git worktree` (never the working checkout), restoring from a pristine
copy and re-verifying the sha256 of every touched file after **each** row, because
a polluted baseline has been measured three times in this project (`docs/120`
§11.1, `docs/155` §5.2, `docs/159` §5.1). The harness refuses to score a row whose
file sha did not change (`docs/152` §5 — an anchor miss reads exactly like a hole)
and refuses a run that collected nothing (`docs/124` §5.1, `docs/138` §6.1 — a
collect failure prints no failure line and reads as zero failures).

### ⚠️ R8 came back BAD the first time, and the test was wrong

Rewording a rule's label broke `register/page.test.tsx`, which asserted the
literal strings `'One uppercase letter'`, `'One lowercase letter'` and
`'One digit'`. I had derived the *length* label from `PASSWORD_RULES` and left the
other three pinned to today's copy — `docs/160` §5.2 and `docs/163` §5.2, in a
test I was editing after reading both. It now asserts the property instead:
**exactly one rule is unmet, and it is the length one**, read off
`PASSWORD_RULES`, which also survives a reordered or added rule.

### ⚠️ And my own anti-vacuity control caught my own rule asserting the wrong thing

Rule 2's first control asserted that the policy file *contains*
`At least \d+ characters`. It failed — correctly. The policy file writes that
label as a template literal interpolating the constant, so it does **not** contain
the hand-written form, which is the entire point of the rule. The rule was right
and the control was wrong. It now proves the matcher fires on synthetic samples
and does **not** fire on the derived form, which is what "the matcher works" means
here.

## 7. The positive proof

Refusing a five-character password is not evidence that a six-character one works
— before this change the screen would have refused it too. So
`register/page.test.tsx` now drives a password of **exactly** the floor through
the real form and asserts three things in one test: the screen does not block it,
the API receives it **verbatim**, and the **server's own** `registerSchema`
accepts the very body that was sent. That last assertion is the client/server
agreement the duplicate schema used to break.

Every length boundary in the three updated test files is **derived from
`PASSWORD_MIN_LENGTH`**, not written out. Two of them had pinned the old floor:
`user.test.ts` asserted `'Short1'` was rejected, and `'Short1'` is six characters,
so it became a **valid** password the moment the floor dropped; `input-sanity`
asserted a nine-character password was below the minimum. A third,
`register/page.test.tsx`, submitted the seven-character `'short1A'` to measure a
refusal that would have become a successful registration. All three are the
`docs/109` / `docs/150` / `docs/170` / `docs/175` shape — **a test holding the old
behaviour in place** — for the fifth recorded time.

## 8. What was NOT done or checked

- **Not deployed.** Standing owner instruction. Production is at **v183, Nov 6
  2026** [VERIFIED from `flyctl releases`], which is behind `main`.
- ✅ **AMENDED 2026-12-04: both screens HAVE now been driven in Chromium**, so
  the two bullets this section used to carry — *"no real browser … both screens
  were driven in jsdom"* and *"reset-password has no test file at all … not by
  execution"* — are superseded. A `next dev` server on a throwaway environment
  (no database; `/register` and `/login/reset-password` are client forms and
  neither reads one) was driven at **390px, `isMobile: false`** (`docs/128` §5),
  capturing seven states. What it establishes, beyond what jsdom could:
  - The checklist reads **"At least 6 characters"** on **BOTH** screens, so the
    reset page follows the shared constant **by execution** and not merely by
    the structural rule. That page still has no test file; it now has a
    measurement.
  - At five characters: the length rule alone is unmet and
    *"Password must be at least 6 characters"* renders **between the checklist
    and the button**, which is the position `password-policy.test.ts` requires.
  - At six: every rule green, no message.
  - **§5's case rendered for real** — 131 characters shows **all four rules
    green** with *"Password must be under 128 characters"* beneath them. Without
    the fix this screen is four green ticks and nothing else.
  - **0px horizontal overflow on all seven states.**
- ⚠️ Still not measured: **contrast and focus behaviour**, and **no screen
  reader** was run. And this was `next dev`, whose CSP differs from production
  by design (`docs/64`), on a build that **production does not carry at all** —
  v183 predates this change, so a production screenshot of it cannot exist.
- ⚠️ The driving script first grabbed the **footer newsletter's** email input:
  `getByLabel('Email')` matches it too, which is `docs/151`'s recorded trap
  (there a probe read the footer's *Subscribe* as the pay button). Playwright's
  strict mode refused rather than filling the wrong field; the fields are pinned
  by id.
- **No integration or E2E run.** `test:integration` needs a throwaway Postgres,
  which is not running here; the E2E fixture password is 19 characters and
  unaffected either way.
- The §5 maximum-length gap.
- [UNKNOWN] whether any real account exists whose owner would now choose a weaker
  password; the policy applies only at the moment one is set.
