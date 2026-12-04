# 187 — Pages say less: the signup screen was a pitch

**Date:** 2026-12-04
**Status:** landed on `main` (owner instruction this turn: *"always commit to main
and proceed to the next page autonomously"*). **NOT deployed** — that is a
separate standing instruction and a deploy runs from the owner's machine.
**Owner decision:** *"simplicity, clarity, and precision wins! Avoid text as much
as possible."* and *"the signup page violates this rule. Its meant for signup not
stories!!!!"*

This doc is the running record of the copy pass. Each page gets a section.

---

## 1. The standard being applied

A page carries the words its own job needs and no more. On a form, that is: the
heading, the fields, the control that submits them, and the way out. Not a pitch.

Three things are **not** cuttable under it, and the distinction matters because
"avoid text" could be read to delete them:

- **Field labels and live validation feedback.** The password checklist is not
  prose — it is the only weak-password feedback the register screen has
  (`docs/186` §5), and `password-policy.test.ts` requires it to agree with the
  schema.
- **A disclosure a donor is owed.** `docs/119` §9.1 and `docs/186` §5 both
  record copy that exists because its absence misleads.
- **The way out.** "Already have an account? Log in" is navigation.

## 2. `/register` — measured, then cut

[VERIFIED] Chromium, 390px, `isMobile: false` (`docs/128` §5), dev server:

| | before | after |
|---|---|---|
| `<main>` words | **81** | **33** |
| document height | **2,098px** | **1,836px** |
| horizontal overflow | 0px | 0px |

The height number understates the change: the card itself lost 262px, and most
of what remains is the sitewide footer, which is a different surface (§5).
Before the cut the first input sat **below the fold** behind a heading, a
subtitle and three bullets.

Removed, with the reason each is more than long:

1. **"Takes under 30 seconds. No donation required."** — a performance claim
   nobody measured.
2. **Three benefit bullets.** ⚠️ `docs/122` and `docs/127` had each already had
   to correct bullets in this exact list for naming features that do not exist
   ("saved campaigns", "ask for your money back without digging out a
   receipt"). Two rounds of correction on one list is the signal: **the slot
   was generating the claims.** Removing the slot is what stops the third
   round; correcting its contents again would not have.
3. **"No spam. We'll never share or sell your email."** ⛔ **This was also
   FALSE, and that is the finding.** [VERIFIED] `/privacy:154` discloses
   **"Resend: For transactional emails"** as a recipient, and `/privacy:12`
   claims only *"we never share it **for profit**"* — qualified. The signup
   page dropped the qualifier and promised more than the policy it was
   reassuring people about. `docs/152`'s class: one page contradicting the
   policy page on the same fact.
4. **"free"** in the heading — one fewer word and one fewer claim to defend.

⚠️ Deleting the bullets also deleted the two long comments recording the
`docs/122` / `docs/127` corrections. That history is why §2.2 above exists: it
is not lost, it is the reason for the decision.

## 3. A guard disagreed, and it was RIGHT to

`npm run test:unit` went red on one test, and it is the interesting part:

```
FAIL  src/app/account-promises.test.ts > ⚠️ the control: the rules are not
      satisfied by saying nothing > /register still lists what an account actually does
AssertionError: expected '\'use client\';\n\nimport { useState,…' to match /Track every donation/i
```

`docs/127` built that control deliberately: its two rules are **absence** rules
("no saved-campaigns claim", "no refund promise"), and an empty page satisfies
every absence rule there is. So it pinned the three bullets to stop anyone
"fixing" the rules by going silent.

Going silent is exactly what the owner asked for. ⛔ **The test was not deleted
and not weakened** (G14). Its purpose survives, served without requiring a
pitch:

- `the sweep reaches something` (same file) already asserts all four auth
  screens are read and each is over 100 characters — so an emptied
  `SURFACE_DIRS`, or a blanked file, still fails there.
- The control now asserts `/register` is still a **signup form** — the three
  fields and the submit. ⚠️ That is strictly stronger in one direction the old
  one could not see at all: a page that **kept its pitch and lost its form**
  passed the old control.

[VERIFIED by mutation] renaming `id="password"` in a scratch worktree takes it
from 7 passed to **1 failed / 6 passed**, so the amended control still fails.

## 4. What stops it coming back

`src/app/auth-screens-are-forms.test.ts`, 6 tests, screens **discovered from
disk** (`/register` plus every screen under `/login`), comments stripped first
because this change's own comments quote what they forbid (`docs/116` §4,
`docs/167` §8):

- **Rule 1** — no `<ul>`/`<li>` on an auth screen.
- **Rule 2 (anti-vacuity)** — the signup form still collects name, email and
  password and still submits, and its password field is still `passwordSchema`
  (`docs/186`). Without this, deleting the form satisfies rule 1 perfectly.
- **Rule 3** — no surface claims it never shares your email, **derived**: a
  premise test asserts `/privacy` still names Resend and still says "for
  profit", so if that disclosure ever changes the rule is re-decided rather
  than silently outliving its reason.

| Row | Expect | Result | Mutation |
|---|---|---|---|
| R1 | FIRE | 1 failed | the three-bullet pitch put back |
| R2 | FIRE | 1 failed | the signup form loses its name field |
| R3 | FIRE | 1 failed | the never-share-email claim restored |
| R4 | MUST PASS | 0 failed | a comment quoting both forbidden forms |
| R5 | MUST PASS | 0 failed | the heading reworded — rules check structure, not copy |

5/5 behave; sha256-verified clean restore after each row.

⚠️ **My own anti-vacuity control failed first and the control was wrong, not
the code**: it asserted `strip('{/* … */}').trim() === ''`, and `strip()`
removes the comment *body* while leaving the JSX braces, so the result is
`"{ }"`. It now asserts the **claim** is gone, which is the property that
matters. Same mistake as `docs/186` §6, one day later.

## 5. Reported, NOT fixed

- **The sitewide footer is most of the remaining height on an auth screen** —
  1,836px total against a card that now fits a screen. It carries 20+ links, a
  newsletter form and a tagline on a page whose job is a 3-field form. That is
  a decision about the footer across every page, not about `/register`, so it
  is not taken here.
- `/login` keeps its own one-line control
  (*"campaigns you have supported and the updates you follow"*). It was not
  measured in this section; it is covered in its own.

## 6. What was NOT checked

- No production anything: production is **v183** and carries none of this.
- `next dev`, not a production build — its CSP differs by design (`docs/64`).
- No screen reader, and contrast was not measured.
- Integration and E2E were not run (no Postgres here).
