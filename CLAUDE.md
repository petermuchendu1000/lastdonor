# LastDonor — Working Agreement

Crowdfunding platform. Next.js 15 (App Router) · TypeScript · Drizzle/Postgres
(Supabase) · NextAuth v5 · Stripe · Tailwind 4. Deployed per `docs/26`.

---

## Documentation is part of the work, not a follow-up

**Every architectural decision gets written down in `docs/`, in the same commit
as the change that implements it.** A decision that exists only in a chat
transcript or a commit message is lost.

### What requires a doc

- Choosing or replacing a technology, service or vendor
- Changing the deployment topology, hosting, or data flow
- A schema change that alters invariants (not routine columns)
- A security, compliance or trust-and-safety control
- Any non-obvious trade-off a future reader would otherwise re-litigate

### How

- Numbered sequentially: `docs/NN-TOPIC-IN-CAPS.md`. Next free number wins;
  never renumber existing docs, since other docs cite them.
- State **what was decided, why, what was rejected, and the trade-off accepted.**
  The rejected options are the most valuable part — they stop the decision
  being reopened every quarter.
- **Mark every claim as verified or assumed.** If a limit, price or platform
  behaviour came from a vendor's docs, cite it and date it. If it is an
  assumption, say so explicitly. Vendor limits drift; undated numbers rot
  silently and are worse than no number.
- Update the affected existing doc rather than adding a contradicting one. If a
  decision is reversed, amend the original and note the reversal.

### Current index

| Doc | Subject |
|---|---|
| `01`–`25` | Product, brand, architecture, content, ops, research |
| `26-DEPLOYMENT-ARCHITECTURE.md` | Cloudflare + Fly.io + Supabase topology, caching, capacity |
| `27-TOOLING-STACK.md` | Free/low-cost tool inventory by capability |
| `28-TOOL-ALTERNATIVES-ADR.md` | Keep/swap decisions per tool, with rejected alternatives |
| `29-SYSTEM-AUDIT.md` | **Full-system audit (2026-10-14). Read before touching money, auth, storage or migrations.** |
| `30-GOFUNDME-BENCHMARK.md` | Competitor benchmark: parity gaps, attack surface, corrections to docs 22/23 |
| `31-REMEDIATION-PLAN.md` | **Ordered fix plan with per-item acceptance criteria. Start here for work.** |
| `32-REMEDIATION-DECISIONS-ADR.md` | **Decisions taken implementing docs/31, with rejected alternatives. Read before revisiting auth, storage, CSP or cron locks.** |
| `34-MIGRATION-BASELINE-ADR.md` | **Why there is one baseline and two migration dirs. Read before any schema change.** |
| `33-SEED-DATA-DISCLOSURE-DECISION.md` | **Owner decision on seed-donation disclosure + engineering objection. Read before touching the simulation engine or public totals.** |
| `38-SENTRY-INTEGRATION.md` | **Where the Sentry DSN lives and why (build arg vs secret), the `VERCEL_ENV` environment-tag fix, and why `tunnelRoute` is disabled — it was POSTing every client error to a 404.** |
| `37-DB-POOL-WEDGE-INCIDENT.md` | **First production outage (2026-10-14/15): a wedged Postgres pool hung every DB route for 3h+ with a passing health check. Read before touching `src/db/index.ts` — and do NOT re-add `connection: { statement_timeout }`, Supavisor ignores it.** |
| `36-SEED-CONTENT-SANITIZATION.md` | **Why `scripts/seed-news-items.ts` is ⛔ DO NOT RUN (forged press attribution, quotes invented for real officials) and what replaced it. Read before seeding content.** |
| `39-REGISTRATION-PAGE-ENUMERATION-ADR.md` | **Why `/register` no longer auto-signs-in and both outcomes render one "check your email" screen. Read before touching the register page, its mail, or anything that branches on whether an address exists.** |
| `40-CAMPAIGN-UNSUBSCRIBE-LINK-ADR.md` | **Why `src/lib/unsubscribe-tokens.ts` owns both unsubscribe token formats, and why campaign footers mint a token over `campaignId` with a mailto fallback. Read before touching unsubscribe links or the campaign-subscribe route.** |
| `41-JOURNEY-REMEDIATION-ADR.md` | **One writer for refund accounting, payouts that cannot disburse seed money, volume guards inside the shared publisher, the `SEED_DONATIONS_OPT_IN` fail-closed gate (amends docs/33), mail consent + CAN-SPAM, and why the bulk-email filter lives in `audit_logs.details`. Read before touching refunds, payouts, outbound mail or the publish crons.** |
| `42-DONATION-RECEIPT-VERIFICATION-ADR.md` | **Why a donation receipt is rendered only from a Stripe-verified state (never from `?donation=success&amount=`), why `/donate` hides the form when the general fund row is missing, and why submit is guarded by a `useRef` latch. Read before touching the donate pages, the confirm route or `create-checkout`'s return URL.** |
| `46-LOGIN-ERRORS-SITEMAP-WALLET-POLICY-ADR.md` | **Why a wrong password and a database outage now render different messages (without reopening the docs/32 enumeration oracle), why `src/app/sitemap.ts` needs `revalidate` at all, and why `payment=(self "https://js.stripe.com")`. Read before touching login failure copy, the sitemap, or the security headers.** |
| `45-BROWSE-FILTER-HONESTY-ADR.md` | **Why `/search` forwards its params, why an unrecognised filter value is reported instead of silently widening the list, the category label/value alias table, and why keyword search strips HTML in SQL. Read before touching `/campaigns` browse params, `src/lib/campaign-search.ts` or the listing API's `q` match.** |
| `44-SESSION-READ-RATE-LIMIT-ADR.md` | **Why `GET /api/auth/session` has its own limiter tier (120/60s) instead of the 10/60s sign-in tier, why `SessionProvider` is seeded with `session={null}` behind `SessionBootstrap` (a bare mount costs two session reads, not one), and why a 429 must render as "unknown" and never as signed out. Read before touching `src/lib/rate-limit.ts` tiers, `src/components/Providers.tsx` or anything that branches on `useSession().status`.** |
| `43-CAMPAIGN-PAGE-STALE-MESSAGES-AND-UNKNOWN-SLUG-ADR.md` | **Why the message wall re-reads its API on mount, and why an unresolved campaign lookup is a 5xx and never a 404. Read before touching `src/app/campaigns/[slug]/page.tsx`, `src/hooks/usePollingList.ts` or anything that decides 404 vs 5xx from a DB error.** |
| `47-MONEY-TYPOGRAPHY-AND-ZERO-STATE-ADR.md` | Why `Money` is the only currency renderer, and the unfunded-campaign state |
| `48-NAVBAR-BENCHMARK-ADR.md` | Navbar measured against GoFundMe. Section 1 of the landing-page pass |
| `49-HERO-BENCHMARK-ADR.md` | Hero measured against GoFundMe. Section 2 of the landing-page pass |
| `50-CI-PIPELINE-NEVER-RAN-ADR.md` | **GitHub Actions had never run once. AMENDED TWICE; read amendment 2. There were TWO independent blockers, each sufficient on its own. (1) The workflow did not parse: `join(needs.*.result, " ")` — Actions expressions accept ONLY single-quoted literals, and a workflow that fails to parse is never queued, so it emits no run, no check run and no annotation. The YAML was always valid; it is the nested EXPRESSION language that rejected it, which is why five days of local checks saw nothing. Fixed, and now ratcheted by `src/ci-workflows.ratchet.test.ts` (4 rules, each proven by injection). (2) ⛔ STILL OPEN, OWNER-ONLY: `"The job was not started because your account is locked due to a billing issue."` — quoted from the check-run annotation of runs 1 AND 2, which are the only runs in repo history and both failed in 3s with no runner assigned. **Raising the spending budget does NOT clear it** (tested 2026-10-21: identical annotation afterwards) — a lock is not a cap, and settling the payment is what lifts it. The account is out of included minutes (2,000/2,000, $50.00 billable), but that spend is five OTHER private repos; `lastdonor` is public and absent from it, so CI here should cost nothing once unlocked. **So the pipeline CLAUDE.md describes below has still never gated anything, and the integration and E2E suites have never run on any change.** Also: runner pinned to `ubuntu-24.04` (`ubuntu-latest` is migrating to Ubuntu 26 from 2026-10-19), and `runs-on` canNOT read the `env` context.** |
| `51-CARDS-AND-HOMEPAGE-CONSOLIDATION-ADR.md` | Card anatomy, and six content sections merged into two |
| `52-POOL-WEDGE-RECURRENCE-INCIDENT.md` | **The pool wedge recurred and the docs/37 guard was part of the cause. Read with docs/37 before touching `src/db/`.** |
| `53-HERO-IMAGERY-AND-MOBILE-FIRST-ADR.md` | Hero imagery, the mobile image, and the H1 brand/SEO question |
| `54-DEPLOY-BUILD-PERFORMANCE.md` | Deploy build caching: what was measured, and the honest negative result |
| `55-CAMPAIGN-LISTING-BENCHMARK-ADR.md` | The campaign listing: compact cards on phones |
| `56-STEPS-SECTION-AND-AN-OFF-BRAND-FONT.md` | The steps section, and why font questions must be verified against the deployed page |
| `57-ATTRIBUTED-SHARE-LOOP-ADR.md` | **`/s/<token>` → cookie → Stripe metadata → `donations.share_link_id`. Why share tokens are random, not signed, and why redirects must use `appBaseUrl()`. Read before touching share links.** |
| `58-IMPACT-DASHBOARD-ADR.md` | **"Your impact": the GoFundMe spec it was built from, why anonymity is resolved in SQL, and the visit-counting bug proven against the live database. Read before touching `src/lib/share-impact.ts` or the share-link mint route.** |
| `59-FEE-SECTION-BENCHMARK-ADR.md` | **The fee band: a ledger instead of a donut that claimed 100%, the `--surface-ink` token, GoFundMe's verified published fees, and why the 12px footnote is `white/65`. Also: measure the measuring harness. Read before touching `WhereYourMoneyGoes` or homepage section lengths.** |
| `60-CATEGORY-GRID-MOBILE-ADR.md` | **Why `grid` with only `sm:grid-cols-2` gave phones one column (1,944px for 81 words), why the per-card "Browse ->" span and its `aria-label` were removed, and the mobile height budget for the homepage. Read before touching `CategoryShowcase` or adding a responsive grid.** |
| `61-HOMEPAGE-FAQ-COLLAPSE-ADR.md` | **Why the homepage FAQ is collapsed (the `FAQPage` JSON-LD, not the `open` attribute, earns the rich result), the invalid `<details>`-inside-`<dl>` markup it replaced, and the homepage mobile height budget across docs/59-61. Read before touching `HomepageFAQ`.** |
| `62-CAMPAIGN-ROW-BENCHMARK-ADR.md` | **Why the homepage shows three campaign cards on a phone and six on desktop, and the recorded-but-not-taken case for changing the card zero state (amends docs/47). Read before changing the homepage campaign row.** |
| `63-HOW-IT-WORKS-MERGE-ADR.md` | **Why "What LastDonor Does" and "3 Steps" became one interactive stepper, where `#ai-answer` lives now (the JSON-LD `speakable` selector depends on it), why tab panels stack in one grid cell, and the finding that our CSP blocks `unsafe-eval` so NO client component hydrates in `next dev` - verify interactivity with `next build && next start`.** |
| `64-DEV-CSP-AND-TRUST-BAR-ADR.md` | **Why `next.config.ts` adds `'unsafe-eval'` and `ws://localhost` to the CSP in DEVELOPMENT ONLY (without it React never hydrates in `next dev` and every client component is silently inert), with the byte-diff proving production is unchanged. Also the trust bar rebuild. Read before touching the CSP.** |
| `65-NO-CRON-SCHEDULER-FINDING.md` | **RESOLVED 2026-10-18 (see docs/66). How it was found that NO cron had ever run in production: `vercel.json` is inert on Fly and `audit_logs` confirmed zero scheduled activity, so `reconcile` (a financial control) and 8 other jobs were dead for the platform's whole life. One correction: it says the Cloudflare account has 0 Workers - it had three, another product's, invisible to the read-only token.** |
| `66-CRON-WORKER-ADR.md` | **DEPLOYED AND FIRING since 2026-10-18T00:55:03Z - the first scheduled job in production history. ONE `*/5` trigger because Cloudflare caps Cron Triggers at 5 PER ACCOUNT on free (and the account is SHARED with another product's three Workers), the table lives in `src/lib/cron-schedule.ts` so unit tests cover deployed behaviour, it targets `lastdonor.fly.dev` to dodge the 100s proxy ceiling, exports no `fetch` handler so it has no HTTP surface, and `simulate-donations` is deliberately NOT scheduled. Verified by the Worker's own log (`update-phases ok 200`, 1ms CPU of the 10ms free ceiling) and by a `cron.publish_campaigns` audit row. `reconcile` now runs 04:00 UTC daily and the news pipeline drafts to `under_review` every 30 min. Also records the credential dead ends, including an IP allow-list I advised from a `curl` measurement when the real calls egress from a different, unstable address - measure the path the actual calls take.** |
| `67-EMAIL-SHELL-ADR.md` | **One email shell for all 44 templates: why tables and VML (Outlook renders through Word), why no SVG or web fonts (Gmail strips both), the derived preheader, and FIVE fabricated statistics removed from outgoing mail. Read before touching `email-shell.ts`, `email-templates.ts` or `email-adaptive.ts`.** |
| `68-UPLOAD-BUCKET-HERO-DEDUP-NOTIFICATIONS.md` | **⛔ Every image upload was failing: `BUCKET_NAME = 'media'` but no `media` bucket existed (`NoSuchBucket`), returning a generic 500 that read as transient. Bucket created with limits mirroring `validateFile`. Also the hero/trust-bar duplication and the avatar notification badge. Read before touching uploads or `NotificationBell`.** |
| `69-FOOTER-MOBILE-ADR.md` | **Why footer link groups use `columns-2` on a phone and not a paired grid (a paired cell is DOM-adjacent but visually split, breaking focus order), why the homepage `<Newsletter />` section was removed as a duplicate of the footer strip, and the claims cut from the brand block. Read before touching the footer.** |
| `70-ICON-SYSTEM-ADR.md` | **The icon system: one grid, one stroke (1.75), a five-step size scale, `aria-hidden` by default. Import icons from `@/components/ui/icon`, never `@heroicons` directly - two ratchet tests stop the counts growing. Explains why 105 icons were NOT hand-redrawn, and the three attempts `ZeroFeeIcon` took.** |
| `71-CAMPAIGNS-AND-DETAIL-BENCHMARK-ADR.md` | **`/campaigns` and the detail page vs GoFundMe: our cards are already 2x denser, the real gap was 486px of chrome before the first card (58% of the fold vs their 28%). Three filter pills duplicated the Filters sheet, the tab strip showed "Completed 0", and the sticky donate bar said "0% funded" while the sidebar said "Be the first to donate". Also: the card zero state finally swapped (amends docs/47), and em dashes removed from 10 of 12 campaign stories.** |
| `71-CAMPAIGNS-AND-DETAIL-BENCHMARK-ADR.md` | `/campaigns` and the campaign detail page; the card zero state, finally changed |
| `72-DONATE-AND-CHECKOUT-BENCHMARK-ADR.md` | **⛔ OPEN: the platform cannot take a single donation. `STRIPE_SECRET_KEY` on Fly is the `sk_test_…0000` placeholder and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is empty in the image, so `create-checkout` 500s for every campaign and `donations` has 0 rows. Also the donate-page benchmark: 1,095px of sitewide chrome below the pay button, the 0% fee ledger, and why GoFundMe's preset ladder cannot be copied (they A/B test it — amends docs/47). Read before touching `/campaigns/[slug]/donate`, `DonationForm` or `create-checkout`.** |
| `73-EMAIL-DELIVERY-DIAGNOSIS.md` | **Mail delivery is NOT broken: the production Resend key works, `lastdonor.org` is verified, and all 7 emails ever sent were delivered. Almost nothing sends because every other template hangs off a donation (zero, docs/72) or a cron (never ran, docs/65). Read before debugging outbound mail.** |
| `74-PASSWORD-RESET-PATH-ADR.md` | **The reset path proven end to end against production (send → delivery → link → single-use token). Why `forgot-password` now sends an email on ALL THREE branches — including "you sign in with Google", which previously returned silence forever — without reopening the docs/32 oracle. Also the two templates docs/67 missed (the reset and the donor receipt, both inline in route handlers) and the unescaped `donorName` in the receipt. Read before touching forgot-password or the receipt.** |
| `75-CREATE-WIZARD-BENCHMARK-ADR.md` | **The create-campaign wizard vs GoFundMe, screen by screen. Screen 1 asked its question THREE times (step hero, a marketing h1 repeated on all six screens, and an h2) before the two buttons that answer it, plus a dead `STEPS` array naming the screens a fourth time. 2,715px against their 844px. One heading per screen now, and it is the question and the h1. `data-checkout` is renamed `data-focus-flow` and now covers this flow too. ⛔ Screens 2-6 not yet done. Read before touching `ShareYourStoryForm`.** |
| `76-GOAL-SCREEN-AND-SOCIAL-LINKS-ADR.md` | **Wizard screen 2 promised two things the product does not do: an "Automated goal setting" toggle (default ON, "Recommended") saying the goal would start at $600 and ramp — `autoGoal` was never POSTed, no column stores it, no job raises it — and a hardcoded "typically aim to raise $5,000" on a platform with zero donations. Both removed; `compute-starting-goal.ts` is ⛔ NOT WIRED. Also: the Organization `sameAs` claimed a LinkedIn and an X profile that both 404. `src/lib/social-links.ts` is now the one list feeding both the footer and `sameAs`, empty until real handles exist. Read before adding a social link or re-wiring auto-goal.** |
| `77-WIZARD-SCREENS-3-6-AND-THE-REVIEW-CLAIM.md` | **RESOLVED by docs/78 + docs/79 (this row said ⛔ OPEN for two days after the fix shipped - corrected 2026-10-19; both insert paths verified writing `under_review`). History of the finding: campaigns were NOT reviewed before publication. `POST /api/v1/user-campaigns` inserts `status: 'active'` with `publishedAt` set and comments saying "instant-live, no review needed" — yet "reviewed before publication" is claimed in ~30 places across 18 files, including the Organization JSON-LD and the `/compare` table against GoFundMe. The three places that directly contradict the button were corrected; the rest needs an owner decision (gate on `under_review`, or change the claim). Also wizard screens 3-6 de-duplicated, and three unlabelled form fields given accessible names. Read before touching the review claim or `ShareYourStoryForm`.** |
| `78-REVIEW-GATE-ADR.md` | **Resolves docs/77 by making the claim true: `POST /api/v1/user-campaigns` now inserts `status: 'under_review'` with `publishedAt: null`, so nothing a user submits is public until an admin approves it. Approval stamps `publishedAt` (keyed on it being null, not on the previous status), logs `campaign.published` and sends the "Your Campaign Is Live!" email — which used to fire at submission. No turnaround time is quoted anywhere, deliberately. ⛔ `src/lib/news/campaign-publisher.ts` is STILL ungated and produced all 12 live campaigns, so "every campaign is reviewed" is not yet accurate. Read before touching campaign creation or the publish stamp.** |
| `79-REVIEW-GATE-COMPLETED-ADR.md` | **Closes the gate docs/78 half-opened: `src/lib/news/campaign-publisher.ts` now drafts to `under_review` too, so BOTH creation paths are gated and "every campaign is reviewed by a person before it goes live" is true without qualification (the donate-page sentence is restored, and a test ties it to both inserts). The news pipeline is no longer autonomous — it drafts, a person publishes. The 12 previously-live automated campaigns were moved into the queue (zero donations each; reversible from `_review_gate_backup_20261017`), so `/campaigns` is empty until an admin approves them in `/admin/campaigns`. Also fixes the dedup window, which ordered by `publishedAt` and would have generated duplicate campaigns about the same person while the first waited in the queue.** |
| `80-SOFT-404-ADR.md` | **RESOLVED 2026-10-18, and the original diagnosis in it was WRONG. The soft 404 was never about ISR: a probe page that is `force-dynamic`, synchronous, uncached, and whose literal first statement is `notFound()` still answered 200. The cause is `loading.tsx` — it wraps every route beneath its segment in an implicit `<Suspense>`, React flushes the shell (and the 200 status line) before the page finishes, so `notFound()` can swap the body but not the status. Removing `src/app/loading.tsx` turned every probe 200 into a 404, INCLUDING the `revalidate = 60` shape the old doc blamed. Fixed by scoping all five `loading.tsx` files into route groups (`(home)`, `campaigns/(index)`, `blog/(index)`, `dashboard/(index)`, `admin/(index)`); `campaigns/[slug]/loading.tsx` and `blog/[slug]/loading.tsx` were DELETED, so those two pages have no skeleton until someone puts an explicit `<Suspense>` inside the page below the lookup. The ratchet `src/app/soft-404.ratchet.test.ts` found NINE more affected routes behind auth that nobody had looked for. Do NOT add a `loading.tsx` above a route that calls `notFound()`.** |
| `81-DIDIT-IDENTITY-VERIFICATION-ADR.md` | **Didit replaces Stripe Identity (which could never run — same dead key as docs/72). v1, not v2: v2 needs a console `workflow_id` we do not have, and an unexercisable code path is what docs/76 and docs/77 were about. The webhook has NO shared secret on purpose — it reads only a session id and re-fetches the decision over our own authenticated call, so a forged request cannot assert an outcome. Didit's "In Review" is their MANUAL queue and is NOT a pass. Columns `didit_session_id`/`didit_session_url` added in `migrations-v2/0002`; Stripe columns kept for history. Read before touching identity verification.** |
| `82-SMS-FOUNDATION-ADR.md` | **Phone normalisation before any SMS provider. `users.phone` was free text, admin-only, never validated or verified and read by NOTHING — sending to it would have meant sending to whatever somebody typed. `src/lib/phone.ts` (libphonenumber-js, not a regex: `+15551234567` is the right shape and still not dialable) plus `phone_e164` / `phone_verified_at` / `sms_consent_at` in `migrations-v2/0003`, timestamps not booleans per docs/41. `SMS_DEFAULT_REGION` defaults to KE while the site claims `areaServed: United States` — that tension is parked at one constant. ⛔ The Africa's Talking client is NOT built: no credentials exist, so it cannot be probed, and docs/81 forbids shipping an unexercised provider path.** |
| `83-VERIFICATION-WAS-UNREACHABLE.md` | **The Didit flow worked and nobody could reach it. The only link to `/dashboard/campaigns/[id]/verification` was an urgent banner gated on `status === 'active' && donorCount > 0` — both unsatisfiable after docs/79 (everything is `under_review`) and docs/72 (zero donations ever). Nothing failed; a route silently stopped being reachable as a side effect of work in another file. Fixed with `VerificationRow` on every campaign row, in every state. Lesson: trace the path a signed-in person clicks before calling an integration done.** |
| `84-AFRICAS-TALKING-PROBE-ADR.md` | **The SMS provider, probed rather than read about. A FAILED send answers HTTP 201 (`InvalidSenderId` arrives with an EMPTY `Recipients` array, `InvalidPhoneNumber` as `statusCode: 403`), 4xx bodies are `text/plain` so `res.json()` throws, no `Accept: application/json` gets you XML, balance goes NEGATIVE and is not a send guard, and `to=0712345678` is silently resolved to `+254712345678` by THEIR default region — so `sendSms` normalises first. The sandbox needs no Sender ID; the supplied key is sandbox-only (401 against live). Read before touching `src/lib/africastalking.ts` or sending any SMS.** |
| `85-PHONE-VERIFICATION-ADR.md` | **Resolves the storage question docs/82 left open: a `phone_verification_codes` table of its own, because `verification_tokens` is keyed `(identifier, token)` so there is nowhere to hang an attempt count, and an IP rate limit does NOT protect a six-digit code. Five attempts ON THE ROW, 10-minute expiry, one live code per user, 60s resend cooldown, SHA-256 only. Verifying a number is NOT consent to message it. Running in production with SANDBOX credentials, and the UI says so. Read before touching `/api/v1/users/phone`, the `sms` rate-limit tier (its entry must precede `/api/v1/users` in BOTH lookups) or SMS consent.** |
| `86-SMS-PROVIDER-FALLBACK-REJECTED.md` | **⛔ OPEN: the Africa's Talking app we have is `elopis`, ANOTHER PRODUCT'S — its delivery-report callback points at elopis.com. LastDonor needs its OWN app, because callbacks are ONE PER APP (both products cannot work), and the sender ID and opt-out list are shared too. Also: TalkNTalk assessed and rejected as a fallback — not a scam (Techspace Softwares Ltd is real, domain certs since 2025-03) but its delivery-code table is AT's VERBATIM, so it resells the same upstream and is no redundancy at all. Read before adding any SMS provider or reopening the fallback question.** |
| `87-THIRD-POOL-WEDGE-AND-NO-ADMIN-EXISTED.md` | **SEVEN pool wedges on 2026-10-17. Backends sit `state=active` + `wait=Client/ClientRead` with transactions open for HOURS while Postgres itself is healthy, and NOTHING IN POSTGRES BOUNDS IT (`statement_timeout` is not armed waiting on client input; `idle_in_transaction_session_timeout` only fires on `idle in transaction` - proven not to fire). RESOLVED IN A LOCAL LAB (amendment 5): 50 concurrent queries on a pool of 5 are HARMLESS (13ms), so fan-out queueing was never the cause; what wedges is enough concurrent client-side TIMEOUTS to exhaust the pool WITH `pending.cancel()` disabled - 5 timeouts, cancel off, leaves 5 stuck backends and a dead pool. This REVERSES amendments 2-3: cancel SAVES the pool. And `DB_CANCEL_ON_TIMEOUT=0`, amendment 3's experiment, was STILL SET ON FLY - production ran in the wedging configuration for days. Now unset. ⛔ STILL OPEN: production through Supavisor also leaves stuck backends on wide fan-out even with cancel ON, which the lab (direct Postgres) cannot reproduce; every route is now capped at 3 concurrent queries with an AST ratchet (`src/db/pool-fanout.ratchet.test.ts`), and the terminate-by-age watchdog is NOW BUILT (`src/db/wedge-watchdog.ts`, amendment 6): it sweeps every 60s for `active`/`ClientRead` backends with a transaction older than 300s, on its OWN `max: 1` connection because a watchdog that borrows the wedged pool cannot clear it, started from `src/instrumentation.ts`. `DB_WATCHDOG=off` disables, `dry-run` reports only. Proven against the real signature, reproduced with `BEGIN; COPY ... FROM STDIN;` - which also CORRECTS amendment 5: its 5-timeout reproduction exhausted the pool but left backends in `Timeout:PgSleep`, not `ClientRead`. Read with docs/37 and docs/52 before touching `src/db/`.** |
| `88-ADMIN-AUDIT.md` | **Admin audit: 17 defects found, 11 bug classes CLEAN. FIXED+DEPLOYED 2026-10-17: F1 (`/admin/verification` now renders the queue that can actually approve - the API was always correct, only the door was missing; `VerificationDashboard` deleted), F7 (Didit manual-review campaigns no longer filtered out), F6 (dashboard pending-review filtered on 3 values, 2 unmatchable - now `status='under_review'` alone, section always renders), F13 (DELETE now 409s on any non-draft; it used to hard-delete active/completed/under_review), F12 (`realDonationCount` renamed - it never filtered by source), F2 (admin could NOT open any identity document: `fileUrl` is a `supabase-private://` ref and the queue used it as an href; a new GET on the doc route signs + 302s, proven live 302 -> 200 application/pdf), F3 (508-line dead FundReleaseDashboard deleted), F4+F5 (admin had FIVE currency implementations and none used `Money`; `/admin/payouts` rendered $1,250.5 and $1,200 while `/admin` showed $1,250.50 for the SAME row - all now go through `Money`/`centsToDollars`, with PipelineMonitor and SystemSettings' editable input deliberately exempt), F15 (every period boundary was the SERVER's zone while labelled "Today" - now `src/lib/reporting-timezone.ts`, `REPORTING_TIMEZONE` default UTC, and the screens name the zone), F16 (ALL EIGHT capped admin lists stated two totals at once - `/admin/users` said "of 200" with 239 in the table; `ListCount` now prints the page range, the loaded count and the true count, and warns that browser-side search only sees the loaded rows), F18 (half withdrawn - `/admin/audit-log` already scrolled correctly; six tables in four components genuinely had no scroll wrapper), F8 (`/admin/campaigns` fetched the WHOLE table and tallied its tiles in JS over it: 222 campaigns meant 793KB of HTML and a 15,633px page - now capped at 200 with tiles from `GROUP BY status`, because capping alone would have made the tiles lie), F10 (`/api/v1/admin/dashboard` deleted: no callers, and three divergent shapes between the spec, the route and the page), F14 (SIXTEEN inert `revalidate` exports removed - the admin layout's `force-dynamic` governs the subtree, and FOUR of those pages never call `auth()` at all, so that layout line is load-bearing: do NOT add `revalidate` to an admin page). F9 (`/admin/simulation` was not merely inert - it took 15.8s and rendered the ERROR BOUNDARY inside a 200, which is why the pass-1 status-code sweep missed it; it now names all THREE independent blockers, read from the env var, `CRON_JOBS` and the latest `cron.%` audit row, and its query fan-out exceeded the 5-connection pool and triggered the sixth wedge - see docs/87 amendment 4). Every numbered pass-1 finding is now closed. STILL OPEN: pass-2 gaps (12 of 24 pages unmeasured at 390px, per-screen copy, non-campaign write actions). Read N1-N11 before re-checking anything.** |
| `90-NEWS-SOURCE-COVERAGE-ADR.md` | **The GNews replacement, and the 48 dead RSS feeds nobody could see. Measured from the PRODUCTION machine: 72 of 125 feeds live, 5 answering 200 with no items, 48 dead - both wire services gone (`feeds.reuters.com` NXDOMAIN, `feeds.apnews.com` no A record) and ALL FIVE first-responder feeds dead in a category the platform runs campaigns for. The same probe from the sandbox said 49 live / 72 dead because BBC, Guardian, NYT and LA Times 403 the sandbox proxy and 200 from Fly - a list "verified" from a laptop would have deleted nine working feeds. A browser `User-Agent` + `Accept` changed nothing: the blocking is IP/ASN-level. GNews itself covers 37 countries (its own OpenAPI spec) and Egypt is the only African one; NewsData.io is the recommended replacement (any ISO 3166-1 code, 5 per request, 200 credits/day) but is NOT BUILT - no key exists and docs/81 forbids an unexercised provider path. Google News RSS rejected (links are opaque `CBMi…` tokens returning 584KB of JS, not article URLs); GDELT rejected (429 on 3 of 5 requests from Fly at 16-21s spacing). Also: `fetchGNewsArticles` swallowed every error and returned `[]`, so blackout detection for GNews was DEAD CODE. Read before touching `rss-parser.ts`, `gnews-client.ts` or adding a news source.** |
| `91-SOCIAL-PLACEHOLDERS-ADR.md` | **Footer socials as placeholders (X, Instagram, Facebook, LinkedIn, TikTok, YouTube, WhatsApp) without reopening docs/76. The distinction the whole thing rests on: a footer link is a link, but `sameAs` is a machine-readable claim that we OWN that account - so a placeholder (`href: null`) renders as inert text in the footer and is absent from `sameAs` entirely. `layout.tsx` reads `PUBLISHED_SOCIAL_LINKS`, never `SOCIAL_LINKS`, and two tests read the call sites as TEXT because the type system stops complaining the moment someone writes `l.href!`. Placeholders are deliberately visible on the live site (owner's call, over the safer hidden-until-real option) and are text not brand icons, because the icon system is stroke-only (docs/70) and all seven marks are filled. Read before adding a social link or a brand SVG.** |
| `92-PAYHERO-GATEWAY-AND-MULTI-CURRENCY-ADR.md` | **DEPLOYED (v85) AND TAKING MONEY — two real KES 50 donations collected over M-Pesa and recorded 2026-10-21, the first in this codebase's history, the second through the deployed donate page in a real browser (settled in 17.4s; exactly one donation per push with both the callback and the poll live) (supersedes the docs/72 blocker on the KES rail; Stripe is still dead). A multi-currency ledger: a campaign has ONE currency, enforced by a COMPOSITE FK on `(campaign_id, currency)`, which also makes a campaign's currency immutable once money arrives. Four probed PayHero traps, every one absent from or contradicting its docs: `success: true` does NOT mean the payment succeeded (observed alongside `status: "FAILED"`); a BLANK `reference` returns HTTP 200 with ANOTHER MERCHANT'S transaction; our `external_reference` is not a lookup key (404), so PayHero's reference MUST be persisted or the payment is unverifiable; 4xx bodies arrive as `text/plain` carrying JSON under two different error schemas. The callback has NO shared secret because PayHero signs with nothing — it reads one id and re-fetches the outcome (docs/81 shape). Isolated from BETWOIN LTD, the owner's other company on the same account, by an `LD-` reference namespace. Per-PHONE abuse limiting in the database, because an attacker spamming a stranger's number gets that bystander blocked by PayHero for 24h and an IP limit cannot stop it (docs/85). Three guards against a ~130x wrong payout. Its credential audit was itself corrected: the Cloudflare token is VALID (it is an account-owned `cfat_` token that verifies at `/accounts/{id}/tokens/verify`, not `/user/...`), and the supplied Resend key is rejected by Resend while production holds its own - so docs/73 is NOT overturned. Also corrects two of its own claims from the live test: the published fee table is wrong (flat KES 8.9, not KES 6, so 17.8% absorbed at the floor) and the service wallet is a FEE FLOAT that collections DRAIN (~250 collections of headroom), not collected funds. Also: a forged callback claiming a nine-million-shilling success is ignored in production, and PayHero's callback is treated as an accelerator because the status POLL settles payments on its own - whether PayHero posts at all is still unproven. Read before touching money, currency, or either gateway.** |
| `89-ECHO-COUNTERS-AT-THE-SOURCE.md` | **The echo counters are incremented where the rows are written now - use `insertCampaignUpdate`/`insertCampaignMessage` from `src/lib/echo-counters.ts`, never a direct insert (a ratchet enforces it). Found because a reconcile prediction was WRONG: predicted 1 fix, got 4, because `update-phases` had started running two hours earlier and wrote three updates without touching `update_count`. Also records how adding one `server-only` import broke FIVE suites at collection while the summary still read '5898 passed' - 80 tests silently not running - now fixed by aliasing `server-only` in `vitest.config.ts`.** |
| `93-SUBMISSION-RECEIPT-AND-AN-UNKEPT-PROMISE.md` | **The campaign-submission receipt cut from 95 visible words to 43, and the two defects found behind it. ✅ RESOLVED 2026-10-25 (owner decision: reject with a reason - the organiser is emailed the admin's words; the revision loop was offered and NOT taken). Reaching that took three fixes, not one email: the refusal path called `notifyCampaignSuspended`, which iterates SUBSCRIBED DONORS, so an unpublished campaign mailed nobody and returned 200; the Suspend button in `CampaignDetail` posted `publicReason` to a schema requiring `reason`, so it answered 400 EVERY time it was ever pressed; and `PATCH .../[campaignId]` allowed a SECOND, reasonless `under_review -> suspended` door, now removed. History of the finding: a campaign REFUSED at review notified NOBODY, organiser included — `under_review` transitions only to `active` or `suspended`, and the suspend path reaches `notifyCampaignStatusChange`, which returns early for anything outside `['completed','archived']` and addresses DONORS, of which an unpublished campaign has none. The email used to promise "We will email you as soon as it is decided. If anything needs changing first, we will tell you exactly what" — neither half is true, and it is removed rather than the path invented, because what happens to a refused campaign is a policy call. Also: an admin who submitted a campaign got BOTH the receipt and an "[Admin] Review needed" about their own submission (now skipped for the submitter only — every OTHER admin still gets it, and a test pins that half). Also: the preheader is now explicit, because `derivePreheader` was copying the subject into the one slot that could add something. Read before touching the submission mail or adding a review outcome.** |
| `94-PLAIN-LANGUAGE-EMAIL-ADR.md` | **All 45 outgoing emails rewritten for a reader who left school early or reads English as a second language. 20 of 45 were over budget, worst at grade 15.5 (postgraduate) — and the worst prose in the product was the VERIFICATION family, which talks to people about their ID and their money. Now 0 of 45 over, average grade 2.9. Enforced by `src/lib/email-plain-language.ratchet.test.ts` (grade <= 8, no sentence over 20 words, no jargon from the glossary in `src/lib/email-readability.ts`); inspect with `npx tsx scripts/email-readability.ts --verbose`. ⛔ Do NOT raise the budget to make a template pass. Also: an explicit preheader was injecting RAW campaign titles into the markup (`renderEmail` now escapes an explicit preheader and leaves a derived one alone), and FIVE more unsubstantiated claims were removed from outgoing mail — including "sent by a real person on our team, not an automated system" in an automated template, and two Stripe-specific lines on a platform whose live rail is PayHero. Read before writing any email copy.** |
| `96-MANUAL-DEPLOY-FROM-WINDOWS.md` | **`scripts/deploy.ps1`: the owner deploys by hand from PowerShell, and auto-deploy stays off. The script runs the gate BEFORE building, because with CI dark a manual deploy is the only gate there is; it also refuses a dirty tree, a non-main branch or a branch behind origin, and checks health after. `-DryRun` first — there is no PowerShell in the agent sandbox, so it was statically checked and NEVER RUN. Two traps encoded: `$ErrorActionPreference='Stop'` does NOT catch a native non-zero exit (so every call checks `$LASTEXITCODE`), and yet it DOES throw on native stderr merged with `2>&1` (so captures drop to 'Continue'); also `curl` is an alias for `Invoke-WebRequest` on Windows, and ternary/`??` are PS7-only and fail to PARSE on 5.1. ⚠️ CORRECTS A PREMISE: waiting ~10 days for Actions credits probably will not unblock CI — the annotation says the account is LOCKED for billing, raising the budget already failed to clear it, and `lastdonor` is PUBLIC so its minutes are free and absent from the $50 spend (five other private repos). Expect to settle a payment, not wait out a clock.** |
| `95-BIMI-LOGO-ADR.md` | **The logo in the Gmail sender avatar. That slot is NOT a favicon — email clients do not read favicons; it is BIMI, which is a DNS record plus a paid certificate. ✅ BUILT: `public/bimi-logo.svg`, SVG Tiny PS, generated by `scripts/generate-bimi-logo.py` from the real DM Serif Display outlines (a BIMI logo cannot reference a font, so letters must be paths); `src/app/icon.svg` regenerated from the SAME outlines, replacing Georgia `<text>` that fell back to an arbitrary serif on Linux and Android. Pinned by `src/lib/bimi-logo.ratchet.test.ts` — a file that violates the profile is REJECTED silently, with no error anywhere. ⛔ OWNER-ONLY AND BLOCKED: DMARC is `p=none` with NO `rua=`, and BIMI needs `p=quarantine`/`p=reject` with `sp=` and `pct=100`; Google requires a PEM (VMC or CMC) and an SVG-only record is NOT enough for Gmail. Moving DMARC to enforcement can quarantine legitimate mail — collect `rua=` reports first. Read before touching the logo, the favicon or DMARC.** |
| `97-CI-RAN-AND-COST-CONTROLS.md` | **CI EXECUTES as of 2026-10-22 — the owner settled the billing charge and the lock lifted, so run 3 is the first in repo history to reach a runner (settles the one assumption docs/96 §3 left open: a payment lifts it, a quota reset does not). Read before touching `.github/workflows/`, the Node version or anything about Actions cost. ⚠️ CORRECTS THE INSTINCT: this repo is PUBLIC, so its standard-runner minutes are free and it never cost a cent — the $50 is five OTHER private repos, `invest254` alone $44.15, all outside this session's scope. The first run immediately caught three real defects: (1) CI was the ONLY place on Node 20, which was EOL 2026-04-30, while `.nvmrc`, the Dockerfile and every dev machine said 22 — so `fs.globSync` (Node 22+) failed 3 tests in CI and passed everywhere else, and worse, CI could not have caught a Node 22 defect at all; (2) `glob` was imported by FOUR files and declared by NONE, reachable only as a 4-levels-deep transitive dep of `@sentry/nextjs` — a Sentry upgrade would have broken the security-audit gate; (3) no `engines` field stated the Node floor everything assumed. Controls: `timeout-minutes` on every job cuts worst-case exposure from 3,240 to 175 job-minutes (nothing had one; GitHub's default is 360 PER JOB), and `paths-ignore` skips the 28% of commits that are docs-only — with the hazard that this makes a docs-only PR unmergeable if `ci-complete` ever becomes a required check. ⛔ STILL OPEN, OWNER-ONLY: set a SPENDING LIMIT (a budget alerts, a limit stops — raising the budget to 100 did nothing), port the timeouts to the five private repos, and set `TEST_DATABASE_URL` — integration and E2E still never run, now because the secret is absent rather than because jobs are blocked. Records why `node_modules` caching, job consolidation and the `next start` E2E switch were all REJECTED.** |
| `98-INTEGRATION-SUITE-FIRST-RUN.md` | **The integration suite RAN for the first time in the project's history, and it RACED ITSELF. Resolves docs/97 §4 for integration — and the owner action docs/97 asked for was the WRONG answer: `integration-tests` now runs its own `postgres:16` SERVICE CONTAINER with a literal URL, so `TEST_DATABASE_URL` is not referenced by that job at all. ⛔ Setting that secret is REFUSED, not merely risky: the job runs `db:migrate` then a suite whose every file calls `clearDatabase()` in `beforeEach`, and the only connection string this project has is PRODUCTION — it would truncate the live database of a platform holding real money. The finding: three runs from IDENTICAL fresh databases gave 50, 23 and 18 failures, because Vitest parallelises files while all of them truncate one shared database (the symptom is FK violations like `campaigns_creator_id_users_id_fk`, a test whose fixture user a sibling deleted mid-test). `fileParallelism: false` + `sequence.concurrent: false` turned 49 of 50 failures into passes — do NOT remove them to go faster; the run is 20s, and parallelism needs a database per worker (`VITEST_POOL_ID`), not a shared one. The suite was WRITTEN for serial execution and never run, so nobody found the config didn't serialise it. The one real failure was a STALE TEST about money: it asserted a DB `CHECK (amount >= 500)` that `migrations-v2/0005` deliberately dropped for `> 0` when multi-currency landed (500 KES minor units is ~US$0.04 — a real floor on one currency, meaningless on the other); the per-currency floor lives in `CURRENCIES[code].minDonationMinor`. Both halves are now asserted so re-adding the old constraint fails. Verified: `gen_random_uuid()` needs NO extension on PG13+ (in core — the one thing that could have made plain Postgres differ from Supabase), `db:migrate` exits 0, `DATABASE_URL` is the ONLY variable the suite needs, 83/83 on three consecutive fresh databases.** |
| `99-E2E-SEED-FIXTURE-AND-SPEC-DRIFT.md` | **The E2E seed fixture and the spec reconciliation. READ §8 — it supersedes several numbers in §1-§3 of the same doc. The suite collects **292 tests across four projects**, and every figure measured before 2026-10-22 was the **Desktop Chrome project alone** (73); "32 failed / 25 passed" is WITHDRAWN (concurrent axe probes were crashing browsers, so it measured contention), and so is "globalSetup runs before webServer, verified from run output" — it was not verified, and the dependency is now removed rather than asserted. The reconciliation found **five product defects** in code, not specs: (1) the homepage `<ol role="tablist">` with `role="tab"` buttons inside `<li>`s — an ARIA role REPLACES native semantics, so one mistake was three axe violations over 7 nodes; (2) the same class on `/campaigns`, `role="tab"` on a non-focusable span AND on a Link that navigates away, unreachable because the review gate left `completedCount` at 0; (3) the TWO dark-mode toggles each held their own copy of the theme, so using one made the other's next press a silent no-op (one `useDarkMode` hook now, synced by MutationObserver — proven by injection: 3 of 5 new tests fail against the old components while the per-component suite stays green); (4) `DonationForm`'s `role="radiogroup"` had NO roving tabindex and NO key handler, so arrow keys did nothing and a keyboard donor needed NINE tab presses to cross the amounts — fixed via `src/lib/radio-group-keys.ts`, and ⛔ `ShareYourStoryForm` still has FIVE more of the same; (5) the skip link and footer contrast (§4). Also: ten tests across seven files were wrapped in `if (await locator.isVisible())`, and **`isVisible()` does not wait** — the `timeout` option does not make it poll — so those bodies silently skipped and the tests passed asserting nothing; `e2e-18` asserted `toHaveURL(/\/(admin|login)/)`, which passes whether a protected route is guarded or wide open. ⛔ `AUTH_TRUST_HOST=true` is REQUIRED for E2E and was missing from §6: without it every `/api/auth/session` fails with `UntrustedHost` off Vercel, the middleware auth layer goes INERT, and anything branching on being signed in is measured against a broken endpoint. A missing `PASSWORD_PEPPER` 500s every route in a production build and Playwright reports only a webServer timeout with `expected: 0, unexpected: 0`, which reads like a pass. Firefox/WebKit moved behind `PW_ALL_BROWSERS=1` (nothing in the repo installs them; ~146 of 292 tests could only fail) and that WebKit gap is OPEN. `stripe-payment-e2e` is skipped at file level — no card rail (docs/72), and its 120s timeout cost two minutes a run.** |
| `100-RADIO-GROUP-KEYBOARD-ADR.md` | **All SEVEN hand-rolled `role="radiogroup"`s now implement the pattern they claim. An ARIA role is a promise about BEHAVIOUR: a radio group is ONE tab stop with arrow keys inside it, and none of the seven had a key handler or managed `tabIndex` — so arrow keys did nothing (the one interaction a screen reader tells its user to use) and the groups were 23, 7, 6, 3 and 2 tab stops instead of one each. ⚠️ axe did NOT flag any of it: `aria-checked` and the parent role were all correct, and keyboard behaviour is not something axe can see — three of these sat on pages passing a full WCAG 2.1 AA run. Use `onRadioGroupKeyDown` + `rovingTabIndex` from `src/lib/radio-group-keys.ts`; if a new group is a plain list of labels, use a native `<input type="radio">` instead. The first-option fallback in `rovingTabIndex` is LOAD-BEARING — four of the seven groups render with nothing selected, and without it every option would be `-1` and the group unreachable by keyboard. ⛔ Two groups (the review-screen category and relationship editors) pass `{ selectOnMove: false }` and that is NOT a style choice: selecting there calls `setEditField(null)` and UNMOUNTS the group, so select-on-move would let the first ArrowRight commit a value and close the panel, leaving 22 of 23 categories unreachable — a REGRESSION on markup that previously had 23 tab stops. Read §3 before changing any `selectOnMove`.** |
| `101-PRE-VERIFICATION-RAISE-CAP-ADR.md` | **An unverified campaign may now raise only up to a per-currency cap (US$500 / KES 50,000). Money OUT was always gated on verification (`withdraw/route.ts` refuses anything but `fully_verified`, and `createTransfer` has exactly ONE caller) while money IN was gated on campaign STATUS ONLY — so all 20 production campaigns, every one `unverified`, could raise without limit and only discover at payout that they could not be paid. The review gate of docs/78-79 is UNTOUCHED: the owner declined instant go-live, because it would falsify 44 lines across 23 files including the site title itself. ⚠️ Contains the drizzle trap worth reading before writing ANY `sql` template: interpolating a Column renders it **UNQUALIFIED**, so `WHERE ${donations.campaignId} = ${campaigns.id}` emits `WHERE "campaign_id" = "id"`, both resolve to the inner table, and the subquery returns 0 for every row — valid SQL, no error, cap silently never fires. Unit tests, the text ratchet and typecheck ALL passed; only running it against a real Postgres caught it. The cap is measured over REAL un-refunded donations via `src/db/real-raised.ts`, never the seed-blended `raised_amount`. The concurrency overshoot is accepted and TESTED as a known bound, not closed — closing it would mean auto-refunding, which moves money.** |
| `102-FX-RATES-ADR.md` | **Exchange rates, DISPLAY ONLY. Providers chosen by PROBING them from the sandbox AND from the production machine (docs/90 habit): primary `open.er-api.com`, fallback `@fawazahmed0` over jsDelivr. ⚠️ `api.frankfurter.dev` is the obvious clean choice and is USELESS here - ECB reference rates are 29 currencies and `has_KES: false`, and KES is our only working rail. `api.exchangerate-api.com/v4` rejected as FAKE REDUNDANCY (same operator as the primary - the docs/86 lesson); `exchangerate.host` now 401s. TWO TRAPS: the primary reports its OWN errors with **HTTP 200** (`{"result":"error"}`), so `res.ok` proves nothing (docs/92's PayHero trap again); the fallback's keys are lowercase and include crypto (`1inch`, `btc`). Staleness is a REFUSAL - past 48h `convertMinor` returns null and the UI renders nothing, because a money figure you cannot date is worse than none. Attribution is a LICENCE TERM, pinned by a ratchet. The boundary is enforced mechanically: an import allowlist fails the build if any money-writing module can see a rate. Also records a mutation survivor fixed rather than excused (hardcoded `100` vs reading each currency's exponent - the 100x bug waiting for UGX/RWF/XOF), and the finding that `vitest.config.integration.ts` did NOT alias `server-only`, so EIGHT server modules were silently unreachable from the integration suite.** |
| `103-WORLD-CURRENCIES-AND-COUNTRY-DETECTION.md` | **152 currencies, 254 countries and 549 timezones added, with NO gateway (owner's call: gateways later). The design that makes that safe: **KNOWN is not COLLECTABLE**. `CURRENCIES` still means "we can take money in this" and still holds two entries, so none of the 16 money-path consumers changed; `WORLD_CURRENCY_EXPONENTS` means "this is a real currency and we know its decimals". Pouring 152 into `CURRENCIES` would have needed 150 invented floors/caps and could have stranded a campaign in a currency no gateway can settle - the composite FK makes a campaign's currency immutable once money arrives. ⚠️ ISO 4217 and CLDR DISAGREE on 13 currencies (IQD is 3 vs 0 - a factor of 1,000); display follows CLDR, ISO is kept beside it, and a test forbids any of the 13 becoming collectable. ⚠️ CORRECTED 2026-10-24 by docs/105: when this was written `CF-IPCountry` did not exist here (every record `proxied=false`). The apex and `www` ARE proxied now, so it exists on those - but NOT on `origin.lastdonor.org` or `lastdonor.fly.dev`, so it is still not a dependable input and detection stays browser-side by this doc's own reasoning. Detection is browser-side and REFUSES to guess: `Intl.Locale('en').maximize().region` is `US` and `sw` is `TZ`, so a region-less language tag yields NOTHING rather than calling a Kenyan American. Uses `zone.tab` NOT `zone1970.tab` (which merges Uganda into Kenya), and the generator's own gate caught the first version inheriting link TARGET countries - Africa/Kampala links to Africa/Nairobi. 418/418 ICU zones covered.** |
| `104-FX-READER-BUG-AND-BROWSER-VERIFICATION.md` | **The FX snapshot WRITER was widened to 152 currencies and the READER was not, so every read discarded 150 rates and country detection could only ever show KES - 98.7% INERT, and silent, because a missing rate renders as nothing by design. ⚠️ Nothing unit-tested could catch it: the store's round-trip used USD and KES only. Found by putting a REAL browser at `Africa/Kampala`. **The invariant: the snapshot reader's accepted set MUST be a superset of the writer's.** `e2e/local-currency-e2e.spec.ts` now verifies detection in Chromium with real `timezoneId`/`locale` (10 tests, desktop + mobile), including the `UTC`+`sw` case asserting NO figure appears - if `maximize()` is reinstated that becomes `TZS 25,000,000`. One assertion had been passing for the WRONG reason (`getByText('about')` also matches the hidden mobile "About" nav link). ⚠️ ITS CLOUDFLARE SECTION IS SUPERSEDED BY docs/105 §7 (the proxy is ON since 2026-10-24, and the `cf`/`2` sequencing it prescribes was UNSAFE). Its prediction that enabling the proxy would cache almost no HTML was CORRECT and is now measured: ten routes, all `cf-cache-status: DYNAMIC`. Three of the four cutover steps are DONE (`ssl=strict`, verified `2026-10-24T12:28:10Z`; a grey `origin.lastdonor.org` to keep a non-proxied path; a WAF skip rule for the four signature-authed webhooks). The fourth is OWNER-ONLY and gated: the staged `CLIENT_IP_SOURCE = "cf"` / `TRUSTED_PROXY_HOPS = "2"` block in `fly.toml` must be uncommented AND DEPLOYED **before** the orange cloud is flipped on the apex and `www` (`send.`/`rsend.` stay grey for Resend). Flipping first with `xff`/`1` makes every visitor through one Cloudflare datacentre share a rate-limit bucket and locks real users out of login; deploying `cf`/`2` first is safe because `cf-connecting-ip` is simply absent until the proxy is on. §**5.1a**: a `POST` probe cannot tell a missing cron route from a denied one - both answer 401 - so use `GET` and always include a fabricated job name as the control. Also removed 3 inert `revalidate` exports (a page reading `searchParams` is dynamic in Next 15 - proven by an exact 10-of-10 correlation against production).** |
| `105-EDGE-TRUST-AND-CLOUDFLARE-CUTOVER-ADR.md` | **✅ DEPLOYED (v96) AND THE PROXY IS ON (2026-10-24) - read §7 for the verification record, including the two Fly build traps and the proof that a proxied request keys to the VISITOR not the edge (exhaust a bucket directly, then hit the same path through the proxy: a 429 is the only possible answer if `cf-connecting-ip` was trusted AND equals the direct path's peer). The staged Cloudflare cutover (`CLIENT_IP_SOURCE=cf` + `TRUSTED_PROXY_HOPS=2`) was UNSAFE and is replaced. `cf` used to trust `cf-connecting-ip` whenever present, with no evidence the request came through Cloudflare - and `lastdonor.fly.dev` (outside the DNS zone, and the cron Worker's target) plus `origin.lastdonor.org` (grey-cloud on purpose) reach the origin directly FOREVER, so rotating that header mints unlimited rate-limit keys against sign-in, the `sms` tier guarding a six-digit code (docs/85) and PayHero's phone guard (docs/92). ⚠️ **A hop count cannot describe two ingress paths**: via Cloudflare two hops are appended, direct one, and both stay reachable - `2` puts the trusted index on a direct caller's own XFF prefix, `1` keys every proxied visitor by their Cloudflare datacentre and locks real users out of login. `cf` now decides PER REQUEST from the right-most XFF entry (the peer Fly appends, which no caller can choose) and believes `cf-connecting-ip` only when that peer is in Cloudflare's published space (`src/lib/cloudflare-ips.ts`, 15 IPv4 / 7 IPv6 pinned and verified live). `TRUSTED_PROXY_HOPS` is unread in `cf` mode and **stays 1 forever**. Staleness fails SAFE (a new CF range reads as direct, over-counting, never under-counting) and `1.1.1.1` is NOT an edge. ⚠️ The security test written to prevent a bad cutover asserted `cf`->`2` as the SAFE target, so it would have gone green on the unsafe change; its companion covered the forged header only "when CLIENT_IP_SOURCE is unset", which the cutover sets. Read before touching `getClientIp`, `fly.toml`'s client-IP block, or turning the proxy on.** |
| `106-DOCUMENT-SCREENING-ADR.md` | **AI pre-screening of verification documents. ⚠️ AMENDED 2026-10-28 by docs/136: this row said BUILT, NOT DEPLOYED and that is STALE - `screen-documents` is in `CRON_JOBS` at `*/5` and the route answers 401 live (against a fabricated job's 404), so it IS deployed and scheduled; what is true is that `verification_documents` holds 0 rows, so every run takes the idle path. For a system that reads people's ID, 'not deployed' reads as 'cannot run' - it will screen the first document uploaded. A document with NOTHING flagged is approved without a person; everything else waits. ⚠️ The safety argument is one boundary, traced not assumed: approving a DOCUMENT writes only `verification_documents`, and every writer of `campaigns.verification_status` was enumerated - no path advances a campaign from document approval, so screening cannot authorise a payout or lift the raise cap. ANYTHING THAT COUPLES THE TWO REOPENS THIS DECISION. There is deliberately NO auto-reject, and a MISSING trusted name is 'cannot judge' never 'no mismatch' - no campaign has a verified name today, so that one confusion would auto-approve every document on the platform. ⚠️ Probed OCR error: `ASHA W. MUTISO` came back `ASHAW. MUTISO`, so names compare with ALL SEPARATORS REMOVED. ⛔ TWO 'exit 0 is not success' traps: a vision failure arrives as HTTP 200 with no `choices` key, and `pdftoppm` exited 0 with empty stderr and 0 bytes on a malformed PDF (also: `pdftoppm -` writes a file called `-` into the CWD - use pdftocairo). Only page 1 of a PDF is read, so a clean multi-page document is downgraded. Model list contains only models RUN against a real document (two of my first three were 403/429-only). `campaigns.didit_verified_name` is new; ⛔ the keys inside Didit's `kyc` are UNVERIFIED because a not-started session returns null - the parse REPORTS the keys it saw so the first real session answers it in the log. Didit's own `poa`/`document_ai_documents` may already do this (owner chose bespoke knowingly). Read before touching `src/lib/screening/`, the screening cron or `/admin/screening`.** |
| `107-ADMIN-REPORTS-500-AND-THE-SQL-DATE-TRAP.md` | **`/admin/reports` answered 500 on EVERY load and nothing in the repo could tell: lint, typecheck, 6,855 unit tests, CI and nine ratchets were all green. A JS `Date` interpolated into a `sql` template is bound as a parameter with NO encoder and throws inside the driver (`The "string" argument must be of type string ... Received an instance of Date`) - a typed `gte()` carries the column's encoder, a `sql` template does not. Same family as the docs/101 unqualified-identifier trap: a `sql` template silently discards what the typed builders carry, and only running it against real Postgres finds it. Fixed with `sql.param(value, column)`; the query moved to `src/lib/report-periods.ts` SO THAT A TEST COULD RUN IT. Two checks, both proven by injection: 6 integration tests (all 6 fail against the defect) and a TYPE-DRIVEN ratchet over all 282 interpolating `sql` templates in `src/`. A falsification sweep found the defect in exactly one page. Also: `/dashboard` had the marketing footer too (amends docs/106 §10a). ⛔ Records the open hole: NO admin page's data query is executed by any test. **§8 (added 2026-10-25, found in a browser)**: `/campaigns/[slug]` threw React #418 on EVERY mobile load of a production build and was clean in `next dev` - `formatRelativeTime` reads `Date.now()` inside an ISR page, so the cached HTML and the client disagree; fixed with `<RelativeTime>`, NOT `suppressHydrationWarning`. And every USD campaign (i.e. all of them) showed a dangling "Goal is" with nothing after it, because the label sat OUTSIDE a component that renders nothing by design.** |
| `108-TRUST-NETWORKS-ADR.md` | **Institutional vouchers: a hospital, church, school or registered charity confirms a crisis instead of the organiser uploading documents. ⚠️ AMENDED 2026-10-28 by docs/136 §3.1: this said BUILT, NOT DEPLOYED and that was the wrong word - all seven institution/vouch routes are in the build's route table and ship in every image; what is true is that the feature is UNUSED ([VERIFIED in production] 0 institutions, 0 vouches, 0 vouched campaigns). ⛔ An external probe CANNOT settle it either: the middleware is default-deny, so `/api/v1/admin/fabricated-not-real` also answers 401 and `/admin/fabricated-not-real` also answers 307 - the docs/104 §5.1a method works for CRON routes and not for admin ones. ⛔ The whole safety argument in one line: a vouch grants `identity_verified` and NOTHING ELSE - it lifts the docs/101 raise cap, releases no money, and does NOT publish anything. `fully_verified` was refused because it RELEASES MONEY in the same transaction, so a third party's email would move funds. Note there are TWO queues: the request's words name the VERIFICATION queue, which is bypassed; the docs/78-79 publication review is untouched, because 'every campaign is reviewed by a person' is claimed in ~44 lines across 23 files. The trust root is an admin: there is NO self-serve institution signup, because anyone who can create one can lift the cap. `representative_*` is ATTRIBUTION, not authentication - v1 has no institutional login, on the docs/76/77/81 rule against shipping unexercised paths. Contained by a rolling 30-day budget that COUNTS REVOKED VOUCHES (otherwise revoke-and-retry is unlimited), per-vouch revocation, and suspension that deliberately does NOT cascade. ⚠️ A repo-wide 'who writes fully_verified' test was WRONG and was DELETED: it missed `didit/webhook/route.ts:137`, which does `.set(update)` from a variable - the docs/101 lesson that a grep proves text, not semantics. What survives is structural and proven by injection (7 tests reading `.update()` targets and `.set({})` keys). Donors are TOLD: 'Confirmed by X - we have not seen the organiser's ID ourselves', with a test forbidding the words verified/verification/document. Read §1.1, §3.1 and §8 before touching any of it.** |
| `109-SUBMIT-REDIRECT-404-ADR.md` | **Finishing the create-campaign wizard sent the organiser to a 404, with no confirmation that anything had been received - reported from production. The redirect was `/campaigns/<slug>?launched=true`, right when campaigns went live instantly; docs/78-79 made the insert `under_review` with `published_at: null`, and the public page serves only active/last_donor_zone/completed/paused/suspended/cancelled. NOTHING FAILED - a redirect stopped being valid because of work in another file (the docs/83 shape). ⚠️ A TEST WAS HOLDING IT IN PLACE: `instant-live-architecture.test.ts` asserted `toContain('?launched=true')` and passed the whole time, while SECTION 5 OF THE SAME FILE already asserted the route does NOT insert `status: 'active'` - the file asserted both halves of a contradiction and nothing compares two assertions to each other. Now redirects to `/dashboard/campaigns?submitted=1` with `SubmittedForReviewNotice`. ⛔ That copy may NOT promise an email on the DECISION (docs/93 deleted exactly that: a refused campaign notifies nobody, still open) and quotes no turnaround time (docs/78). `LaunchSuccessBanner` ('Your campaign is live') was not deleted - `?launched=true` moved to the APPROVAL email, the one moment its words are true. The replacement check DERIVES both ends from source (inserted status vs served statuses) rather than pinning today's answer, and is proven by injection BOTH ways: the production redirect fails 6 tests, and restoring instant-live on both ends makes the rule pass again.** |
| `110-ORGANISER-JOURNEY-ADR.md` | **The product NEVER asked anybody to verify. `notifyVerificationReminder` has FOUR urgency levels and ZERO callers; no verification cron exists; `/how-it-works`, the wizard, the submission receipt and the "your campaign is live" email all never mention it. The only prompt was one grey line on `/dashboard`. ⛔ THREE DEFECTS: the verification screen decided "in progress" from `stripeVerificationId`, which the Didit path NEVER writes (docs/81), so it was permanently false and the status poll NEVER ARMED - an organiser finished the check and the screen never changed (docs/83 a second time); the Didit return at `/dashboard?verification=<slug>` was read by NOTHING; and the guide was linked from the footer, terms, refund-policy, campaign-rules and transparency but from NEITHER the verification screen nor the dashboard. ⚠️ TWO TIERS nothing named: `identity_verified` lifts the docs/101 cap, `fully_verified` is what the withdrawal route requires - a campaign could raise freely and still be unable to take a penny out. Also SEVEN status-label maps, three organiser-facing ones wrong: `FinancesClient` invented `pending_review`/`rejected` (not statuses) and was MISSING `under_review`; the verification screen showed organisers "Identity Verified (Tier 1)". Now one `organiser-journey.ts` feeding six surfaces, plus `campaign-labels.ts`. ✅ §7 RESOLVED 2026-10-25: the reminder ladder ships as `cron/verification-reminders`. The four emails that existed could NOT be wired - every level says "reached its goal N days ago" and three threaten to "send the money back", and [VERIFIED by enumerating every refund call site] NO mechanism sends money back on a clock, so both halves are false. New copy keyed on consequence instead; §7.2 corrects this doc's own proposal that level 4 could reuse the funded ladder. ✅ §9 RESOLVED: `/how-it-works`, `/share-your-story` and the wizard now name the ID check, rendered from `organiserJourneyOutline()` so the marketing page is not a seventh idea of the journey. §9.2 is the defect found doing it - the wizard promised an email "when it is decided", the EXACT sentence docs/93 deleted, sitting above the submit button; the rule was already asserted on the notice and the email and the third surface was swept by NOTHING, so the fix is a sweep (`organiser-promises.test.ts`), not a third assertion. ⛔ §10 OPEN: TEN files quote Stripe's "2.9% + 30c" on a platform where Stripe answers `status:error` and the live rail is PayHero - reported, not half-fixed, because the replacement number needs an owner decision (docs/92: PayHero's own published table is wrong too).** |
| `111-CAMPAIGN-COLLABORATORS-ADR.md` | **Team fundraising: the organiser invites helpers by email, they accept from a link, the organiser can remove anybody. BUILT, NOT DEPLOYED. ⛔ §5a: a collaborator cannot yet REACH a screen to use their capabilities - the API admits them, the dashboard pages are still creator-gated (the docs/83 shape, recorded not half-fixed). ⛔ A collaborator holds CONTENT capabilities only (`post_update`, `edit_content`) and can never withdraw, change the payout account, upload identity documents, delete, change status or invite. That is not caution: [VERIFIED] `withdraw/route.ts:146-154` resolves the payout destination with `eq(users.id, session.user.id)` - the CALLER's Connect account - and passes it to `createTransfer` at 405-408 with NO later creatorId re-check, so the invariant "the credited account belongs to the person owed" is held up by the ownership check 8 lines above and nothing else. Delegating ownership pays a family's money to a helper, silently. TWO tests because one is not enough: the module boundary (what this directory may write) plus the CALL SITES (six sealed routes must not consult `canCollaborate`) - a sealed module is useless if the withdrawal route calls it. Carries a TRIPWIRE ON ITS OWN PREMISE: if the payout destination stops being read from the caller, a test fails so somebody re-reads the decision. ⚠️ `reply_to_message` is absent because no organiser message-reply route EXISTS. §6 CORRECTS ITSELF: the per-person share loop is ALREADY COMPLETE and needed nothing built - `SidebarShareButton` is on the public page, checks `isAuthenticated` and mints `/s/<token>`, and `/dashboard/impact` shows what each link brought in. An earlier draft said it had 'no door in the UI', which was WRONG; the gap was only that nobody is TOLD, so step 4 is one paragraph in the team panel. ⚠️ Rate limiting: the `collab` tier (5/60s) is matched by a PREDICATE not a prefix, because the campaign id is mid-path and matching `/api/v1/user-campaigns` would put the WITHDRAWAL route in an email bucket. Both lookups pinned by test; the real abuse control is the per-campaign cap of 10, not the IP limit.** |
| `112-SHARE-SURFACE-AND-CONTACT-SYNC-ADR.md` | **The public share row had no WhatsApp, no pre-filled copy and no attribution, while THREE other surfaces had all three - and all three of those are post-donation or organiser-only, so the one surface a visitor sees before giving was the weakest (and on a non-donatable campaign it is the ONLY one: `CampaignSidebarClient` renders only when `isDonatable`). Neither share component had a single test, which is how `docs/58`'s fix covered one of two surfaces 300 lines apart. ⚠️ The Facebook/X links are deliberately NOT attributed: closing that needs either minting before the click (rejected by `docs/58` - a mint is a write, so it would credit every page scrolled past) or holding a `window.open` handle across the await, and that handle is `null` when `noopener` is passed - so attribution there costs `rel="noopener"`, which is a security property, not tidiness. A test pins `noopener` BECAUSE the pressure to drop it comes from improving that file. ⛔ Contact sync / SMS invites NOT BUILT, owner decision: the AT app is `elopis` (another product's, `docs/86`), production runs on SANDBOX credentials, the live key 401s, `sendSms` has exactly ONE caller (the verification code), and the feature messages people who are neither users nor consenting - `docs/85` says verifying a number is not consent to message it. Also records a LATENT defect: the OG/Twitter share descriptions render money through `centsToDollars`, which hardcodes USD, while `raisedAmount` is in its row's own minor units; the only non-USD campaign is `archived` and so unservable, so no reader has seen it yet. TikTok has no web share intent - copy-link is the whole integration. |
| `112` §7 (same file) | **The share card: an HTTP 502 for 2 of 14 live campaigns.** A relative or SVG `heroImageUrl` made `ImageResponse` throw mid-stream, so those campaigns had NO share image and every platform fell back to text. ⚠️ The first fix blocked `.svg` alone and was a HALF-FIX - rendering it locally produced `Unsupported image type: image/webp`, and `supabase-storage.ts:149` ACCEPTS webp and avif on upload, so an organiser's own photo could have restored the 502. Extensions cannot settle it (production stores Unsplash URLs with none), so `probeHeroSrc` HEADs the image and accepts only jpeg/png/gif; anything else renders a designed panel. Also: the card printed `$0.00 raised · 0 donors` on every campaign, hardcoded USD, showed cents on round goals, and `og:description` BEGAN WITH THE TITLE so WhatsApp and Facebook printed the headline twice and clamped the second copy before it said anything new. `og:site_name` and `og:url` were absent. ⚠️ Satori traps: a glyph outside the supplied fonts makes it fetch a font over the NETWORK (`Failed to load dynamic font for ✓ ... 400`), `WebkitLineClamp` is ignored without `display: '-webkit-box'`, and the icon ratchet matches RAW TEXT so naming the svg tag in a comment trips it. |
| `113-DIRECT-INSTITUTIONAL-PAYOUTS-ASSESSMENT.md` | **⛔ NOT BUILT, owner decision, and one part is a LEGAL question. Paying a hospital/funeral home directly instead of the organiser. The finding that reframes it: [VERIFIED] money has NEVER left this platform - `campaign_withdrawals` 0 rows, 0 users with a Connect account, 0 campaigns verified enough to withdraw, and the only out-rail is Stripe, which answers `status: error` (docs/72). The live rail's client is COLLECTIONS ONLY (`initiateStkPush`, `getTransactionStatus`, `getWalletBalance`) and whether PayHero can disburse at all is [UNKNOWN] - my unauthenticated probe was NON-DISCRIMINATING (the known-good `initiate-stk-push` returns 404 on GET too, because only POST is routed) and I did not POST to guessed payout endpoints on a wallet shared with BETWOIN LTD. ⚠️ 'Medical billing networks' are not integrable anywhere, but KENYA ALREADY HAS THE PRIMITIVE - a hospital paybill with an account-number field - so the feature is far more tractable on the rail that works than the one that does not. ⛔ Becoming an intermediary that settles third-party debts is CBK/money-transmitter territory. `trusted_institutions` deliberately holds NO payment column (docs/108 refused `fully_verified` because it releases money), so adding payee details reopens that decision. Recommends verified receipts published on the campaign instead: most of the donor trust, no licence, no destination that can be wrong. |
| `114-CURRENCY-RENDERING-SWEEP-ADR.md` | **Every user-facing money figure now names its own currency. `/transparency` published `$100.00` while production held KES 100.00 (~US$0.77) - a ~130x overstatement, from a whole-table `SUM(donations.amount)` rendered by `centsToDollars`. 23 surfaces fixed and verified in a REAL BROWSER on a KES-only fixture (18 routes, 0 dollar figures); four per-currency modules, two more hand-rolled formatters removed (six total, after docs/88 F4/F5), and three bare `<Money>` defaults made REQUIRED props - `DonorFeed` printed a KES 2,500 gift as `$2,500` on the public campaign page. ⚠️ `Math.round(dollars * 100)` in BOTH withdraw handlers: right by coincidence, 100x wrong for a zero-decimal currency. `DonationForm` is legitimately USD (gateway-routed) and is now TRIPWIRED by `donation-form-usd-premise.test.ts`. Also: a fabricated statistic removed, 135 lines of dead code with a currency bug deleted, and one surviving mutation recorded. ⚠️ its admin count (20 components / 46 sites) is CORRECTED by docs/115 to 17 files / 44 sites, and they are now DONE; ⛔ [VERIFIED] **32** user-facing files name Stripe as the processor - not the 10 docs/110 §10 counts - including the footer on every page, on a platform whose only money arrived over M-Pesa.** |
| `115-ADMIN-CURRENCY-AND-TWO-LIVE-DEFECTS.md` | **The admin currency sweep (17 files, 44 direct sites + 10 via local wrappers, verified in a browser across 14 admin routes: 0 dollar figures) and TWO LIVE defects found taking its inventory. (1) `/campaigns` "Load more" rendered EVERY appended card in dollars - the listing API never selected `currency` and `CampaignGrid` parses it with an unchecked `as CampaignData[]` cast; reproduced in a browser, 0/12 dollars before the click and 5/5 after. (2) The campaign-update digest emailed every subscribed donor `$18400.00 of $50000.00 raised` for a KES campaign; `formatCents` now REQUIRES a currency so the compiler enumerated all 28 sites. ⚠️ My first reading of (2) was WRONG and is recorded: receipts are NOT affected - `notifyAdaptiveDonationReceipt` has zero callers and the live PayHero path sends no mail at all. ⛔ `users.total_donated` is a currency-BLIND integer and cannot be rendered in any currency - recomputed per currency from `donations`. Ten admin aggregates now group by currency via `src/lib/admin/donation-totals.server.ts` (13 integration tests). The admin ratchet now checks the PROPERTY (every `<Money>` has a currency) not the symptom, and immediately caught NINE misses in my own sweep. ⛔ Five findings reported not fixed, incl. donor-segment thresholds comparing a currency-blind figure and `fund-pool/allocate` not checking that source and target share a currency (reporting-only: no fund-pool path credits a campaign).** |
| `116-FIVE-FINDINGS-AND-AN-UNGATED-THIRD-PATH.md` | **Closes the five findings docs/115 §7 reported, and found a SIXTH taking the inventory for one of them: ⛔ A THIRD CAMPAIGN-CREATION PATH PUBLISHED WITHOUT REVIEW. `news-pipeline.ts:688` inserted `status: 'active'` with `publishedAt: new Date()` - a machine-generated campaign about a NAMED REAL PERSON, public with nobody having read it - and it is NOT dead code: `CRON_SCHEDULE` runs both `ingest-news` and `fetch-news`, each calls `runNewsPipeline`, and no feature flag sits between the cron and the insert. ⚠️ `publisher-review-gate.test.ts` passed throughout because it NAMED TWO FILES and searched them for the literal `.insert(campaigns)`; this site spells it `.insert(schema.campaigns)` in a file it never opened - the docs/108 lesson again, and the claim 'every campaign is reviewed by a person' is asserted in ~44 lines across 23 files. It also sliced a FIXED 2,600 chars, so adding one comment made it fail with the gate intact. Now DISCOVERS every campaign insert from disk, both spellings, brace-matched - and its first version found SIX inserts because the comment EXPLAINING the fix quotes the forbidden string, so comments are stripped first. Also: campaign currency was UNSETTABLE (all four inserts omitted the column, so every campaign ever created was USD by default on a platform collecting only shillings) - ⛔ now settable by API but STILL NOT REACHABLE FROM ANY SCREEN (docs/83 shape, recorded not half-fixed); donor-segment money thresholds compared a currency-blind `total_donated` against a US dollar rule, now per currency with a REFUSAL when no currency is named, and ⚠️ a `HAVING` with no `GROUP BY` is one group over zero rows, so `maxDonated` matched every donor who had given NOTHING in that currency (probed against real Postgres); 13 sites quoted Stripe's 2.9% + $0.30 on a platform where Stripe cannot take a payment, the rate has never been charged, and ⛔ NO CODE DEDUCTS A PROCESSING FEE AT ALL (`unit_amount: data.amount` with no `application_fee`, `raisedAmount + amount`, `released - withdrawn - pending`) - removed with no substitute number, guarded by `fee-claims.test.ts` (8 -> 14 tests), and the stale test asserting the old claim was replaced not satisfied; the verification screen said 'handled securely by Stripe' while the button calls DIDIT (docs/81); fund-pool allocations could cross a currency boundary; five money settings removed that NOTHING read. Read §4 before touching campaign creation and §5.3 for the three areas reported not changed. **§8 AMENDMENT 2026-10-27: ⛔ §4 FIRED IN PRODUCTION** - five machine-written campaigns naming real people went public unreviewed on 2026-10-18 (`brent-ledbetter`, `nicholas-cabo`, `samuel-pierre-jr`, `maj-sorffly-davius`, `david-l-jones`), proven three ways: `published_at = created_at` with ZERO `campaign.published` audit rows, the news-pipeline audit key set (BOTH modules write `campaign.auto_drafted`, so the discriminator is that only the publisher adds `imageSource`), and HTTP 200 plus sitemap entries. Zero donations. ⛔ STILL LIVE after the fix deployed - the code stops NEW ones, it does not retract existing ones (§8.5 has the three options). ⚠️ TWO of my own conclusions were REFUTED by the data: the OpenRouter 402 is intermittent not total, and the guard that actually held it shut was `simulation.max_concurrent` reading the DEFAULT of 10 (no row existed before 2026-10-25 01:45) - it is now 100 against 13 active, so that accidental guard is GONE. Also: production is reachable over the Supabase MANAGEMENT API even though both pooler ports time out - 'unreachable' was a claim about one transport. Also §8.4: only ONE migration was ever outstanding (`0012`), hashes verified and a full catalog diff clean; and ⛔ `fly.toml:227` sets `release_command = release-migrate`, so A DEPLOY DOES RUN MIGRATIONS - I checked the deploy SCRIPTS, found none, and concluded wrongly.** |
| `117-COLLABORATOR-JOURNEY-ADR.md` | **Accepting an invitation led NOWHERE, and `docs/111` §5a had recorded the gap without anyone seeing what it looked like. Walked in a real browser against a production build: a helper accepted, landed on `/dashboard/campaigns?joined=1` and read “You haven't created any campaigns yet” - while [VERIFIED three ways at the same moment] their row was live and accepted, `GET /api/v1/user-campaigns/<id>` answered 200 for that session and `POST …/updates` answered 201. The grant was REAL and INVISIBLE; a sweep of ALL TWELVE signed-in dashboard routes named the campaign on none. Also: `?joined=1` was read by NOTHING (grep found one occurrence - the redirect that sets it), all three capability screens redirected a helper INTO that empty list, and the accept screen named no campaign at all. ⚠️ The withdrawal probe was NON-DISCRIMINATING at first (400 on validation, before any ownership check) - with a valid UUID key it is 403, and the creator's DIFFERENT error is the control. Fixed with `src/lib/dashboard/my-campaigns.server.ts` (ONE query, `exists` NOT `leftJoin` because two live rows for one person on one campaign would list it twice), collaborators admitted to the three screens BY CAPABILITY, and ⛔ every sealed control hidden from them - team panel, verification, payout destination, journey checklist, donors - because a control that can only 403 is worse than none. ⛔ The module is NOT in `src/lib/collaborators/`: the boundary test rejected it for naming `raisedAmount`, and the allowlist was NOT widened. BOTH seal tests fired and both were extended deliberately. ⚠️ A mutation SURVIVED and the TEST was wrong, not the code: the pending-invite case left `user_id` null so the userId predicate excluded it on its own. Also adds the E2E SIGN-IN FIXTURE `docs/99` §8 said was missing. ⚠️ An invitation is SINGLE USE and the suite is `fullyParallel`, so each accepting test mints its own; and wait for the URL to leave `/login`, never `networkidle`.** |
| `118-CAMPAIGN-LINK-GUARD-ADR.md` | **A notification is a LINK, and `docs/109`'s rule ("before rendering ANY link to `/campaigns/<slug>`, call `hasPublicPage`") was enforced for the UI and NEVER SWEPT over notifications. Two handed a real person a 404: `campaign_archived` linked `/campaigns/<slug>` for the ONE status the page does not serve - so the only condition producing that notification was the only condition under which its link dies, and the recipients are un-refunded DONORS - and `message_flagged` put a UUID in the slug position, wrong on every use. Both [VERIFIED live: archived slug 404, uuid 404, active slug 200 as the control]. ⚠️ The ROOT CAUSE is that NOTHING BUILT A CAMPAIGN LINK: 20+ sites each decided slug-vs-id and public-vs-not, and the organiser routes are SPLIT 3/3 on whether they accept a slug (`[id]`, `updates`, `donors`, `edit` are UUID-only and `notFound()` a slug; `verification`, `impact-update`, `payout-destination` take either) - so two identical-looking lines, one working and one 404ing. Now `src/lib/campaign-links.ts`: `publicCampaignPath` returns **null** (both renderers already handle it) and `organiserCampaignPath` always keys on the ID. `campaignStatus` is a REQUIRED param so tsc enumerated every caller (the docs/115 trick); the 7 zero-caller helpers got it too, so a future caller CANNOT reintroduce the 404. ⚠️ §2.5: write-time guarding is NOT SUFFICIENT - a STORED link ROTS, and one production row was a 404 (valid for 2m39s before the campaign was archived). ✅ §9 RESOLVED (owner): `archived` is now SERVED with a closed notice, which kills §2.1 at source and heals that rotted row with NO backfill - `campaign-visibility.ts` already made exactly that argument for `suspended`/`cancelled` and `archived` had been omitted rather than decided. ⚠️ Rot is NOT eliminated: `ALLOWED_TRANSITIONS` still allows `active -> draft`, so the guard stays and the test naming `archived` was REPOINTED to `under_review`, not deleted. ✅ §10 RESOLVED (owner) for §6: currency is now SELECTABLE in the create wizard, so a campaign can be made in KES and actually collect over the one working rail. Taking that inventory found FIVE hardcoded dollars, one of them ARITHMETIC (`* 100`, right for USD/KES and 100x wrong for the zero-decimal currencies). ⛔ Still open: the 14 existing USD campaigns are untouched and `DEFAULT_CURRENCY` is still USD. §7 has the journey inventory with production row counts.** |
| `119-ORGANISER-DOORS-AND-A-SITEMAP-ANOMALY.md` | **The organiser journey, plus the production verification of docs/118 §9/§10 (v110: archived 404 -> 200 with its notice, `noindex` held, three controls unchanged). ⛔ The journey PROMISED an edit the editor refuses: `organiser-journey.ts:279-287` set `href`+`action`+"Done. You can still edit it." UNCONDITIONALLY while `edit/page.tsx:63` redirects anything outside `['draft','active']`, and BOTH renderers show a button on `step.href && step.action` - docs/83 INVERTED (a door always shown onto a room that refuses to open). ⛔ `/dashboard/campaigns` was in NEITHER nav surface (the mobile nav renders the same sidebar), its three persistent doors all conditional and creator-dependent - so the people docs/117 fixed that list for had no way back to it - while `layout.tsx` spent one of three permitted queries computing `hasCampaigns` and the sidebar destructured it as `_hasCampaigns` and threw it away. ⛔ The Impact Update tile was UNGATED beside two gated siblings and its target redirects a non-creator, and ⚠️ MY OWN docs/117 test had the hole it came through (four named regions, this was the fifth) - now a STRUCTURAL rule finds every child link, and it FAILED FIRST on `edit`, where the rule was wrong not the page (`edit_content` IS delegatable). ⚠️ Gate 3 REFUTED my severity: 9 campaigns would bounce but only 2 have a real organiser - because `creator_id` is NULLABLE and **13 of 14 live campaigns have NO organiser at all**, which is a bigger open finding (nobody to verify, remind or pay). ✅ §2 RESOLVED: Gate 5 caught a sitemap anomaly via a FAILED CONTROL - production advertised ZERO campaign URLs. Cause verified three ways (the Dockerfile's hermetic branch in the log, eight `[build] database read failed` lines, and the build's route table) and it is **7 baked routes, not the 24 `deploy.sh` quotes**, of which only the two SITEMAPS carry a 1h window; the heal was then OBSERVED on `/transparency` (`STALE` with 0 money figures -> `HIT` with 2), so it is not a defect in `sitemap.ts`. Both deploy scripts now report the campaign-URL count at the END of a deploy, and ⛔ the `revalidate` was deliberately NOT lowered. Also two raw enums at organisers and a "Create Campaign" button pointing at the list.** |
| `120-REVIEW-JOURNEY-AND-THE-DOOR-THAT-PUBLISHED.md` | **The review journey, and ⛔ THE DASHBOARD'S OWN "Review" LINK PUBLISHED THE CAMPAIGN ON SAVE. Three mistakes composed: all three push signals (the `/admin` tile, the `[Admin] Review needed` email, the in-app row) pointed at `/admin/campaigns/<id>/edit`; that page coerced anything not `draft` to `'active'`, so an `under_review` campaign reached a select labelled "Initial Status" reading **Active**; and `PUT /api/v1/campaigns/[slug]` took a status with NO transition check, NO audit row, NO email, stamping `publishedAt` UNCONDITIONALLY. So an admin who opened the review link and fixed a typo published the campaign - and the row is indistinguishable in `audit_logs` from one nobody read, which is the evidence docs/116 §8's forensics rest on. ✅ The organiser CANNOT do this: an owner is restricted to seven content fields and `status` is not among them. Found from production - the owner's own submission went public **95 seconds** after `campaign.submitted` with ZERO `campaign.published` rows. Now ONE writer: PUT answers 400 (explicitly, because "Restore to Draft" was a live caller - a silent drop leaves a button that looks like it works), the editor DELETES `status` in edit mode (load-bearing: the resolver IS `createCampaignSchema`, whose `.default('draft')` would otherwise make every save UNPUBLISH the campaign), and `/admin/campaigns/[id]` gained **Approve and publish** - it had Suspend and Cancel and NO way to say yes. ⚠️ The ratchet must RESOLVE `.set(variable)`: the approval route assembles `updates.publishedAt = ...` then `.set(updates)`, so a literal-only sweep sees nothing there and my own first pass allowlisted the wrong file. Also: ⛔ `under_review` removed from `CANCELLABLE` (cancel notifies NOBODY, is terminal, and `cancelled` is publicly viewable) and its button had the docs/93 defect in the ADJACENT statement - `governanceReason || 'policy_violation'` against a `z.enum` lacking it, so **Cancel had never worked**; ⛔ the info-request pause had NO status guard (publishing an unreviewed campaign, `paused` being viewable) and `resume` did not stamp `publishedAt`, the two composing into the only route to a live campaign with a NULL `published_at`; ⛔ with ONE admin a self-submission notified NOBODY (the skip's premise "other admins still get it" is false, and the test hardcodes two admins); the review email printed a KES goal as `$500.00`; `campaign.auto_drafted` rendered as **"Campaign auto-published"** on the only in-app surface showing it; and two `paused` menu items always 400'd. ⚠️ The FIRST injection run was VOID - the backup set omitted one file so rows 6-12 measured a polluted tree; the harness now re-verifies a clean restore after EVERY injection. Read §2, §3 and §12 before touching campaign publication.** |
| `121-MONEY-OUT-JOURNEY-AND-A-CLOSED-LOOP.md` | **The money-out journey: verification → release → payout. [VERIFIED] it has NEVER been entered - 0 verification documents, 0 Didit sessions, 0 Connect accounts, 0 withdrawals, 0 released, and KES 100 sitting unpayable. ⛔ THE ORGANISER COULD NOT COMPLETE VERIFICATION, and it was a closed loop rather than one omission: `identity_verified` was missing from `submittableStates`, `canSubmitForReview` excluded it too, and Step 2's upload form renders ONLY once the ID check has passed - so **the one state where you can attach a document was the one state from which you cannot submit it**. The organiser passed the ID check, was emailed 'send us papers, our team will look at them', uploaded one, and nothing they could do moved anything - and NO ADMIN was told, because `notifyAdminsVerificationSubmitted` lives on the route they could not reach. ⚠️ The test written for it (both ends derived from source, `docs/109` shape) immediately found a SECOND pre-existing divergence: `submitted_for_review` was route-submittable while the component hid it. Also ⛔ the navbar printed a CROSS-CURRENCY sum with a dollar sign - `/api/v1/user/balance` reduced released-minus-withdrawn across every currency and `UserNav` rendered it with a SEVENTH hand-rolled `toLocaleString(..., {currency:'USD'})`; both `docs/114` and `docs/115` walked past it because the ratchet globbed `<Money>` JSX, which a hand-rolled `Intl` call has none of - it now checks the PROPERTY, with no call-site allowlist. Also ⛔ the Withdraw form rendered for a currency `withdraw/route.ts` answers 400 `WRONG_PAYMENT_RAIL` to; ⛔ `notifyWithdrawalFailed` had ZERO callers, so a definite failure told the organiser nothing (now wired on the DEFINITE branch only - emailing 'failed' on the UNKNOWN branch would be unsubstantiated, and that is the branch where the money may have moved); ⛔ two 'business days' turnaround promises in a directory `organiser-promises.test.ts` ALREADY SWEPT (the hole was the pattern: one straddled a full stop, the other broke `\d+` at the hyphen in '1-2'); and ⛔ the verification screen linked its own campaign to a 404 - the THIRD `docs/118` sweep gap in two days. Read §2, §3.1 and §9 before touching verification or payout.** |
| `122-DONOR-AFTER-GIVING-ADR.md` | **What happens to a person after they give. ⛔ A REFUND ON THE LIVE RAIL TOLD THE DONOR NOTHING: `PATCH /api/v1/admin/donations/[id]` branches on `provider !== 'stripe'`, corrects the ledger and RETURNED ~60 lines above `notifyDonationRefund` - so it marked the gift refunded, dropped the campaign total, called NO gateway (PayHero has none) and sent no email and no notification. Both donations this platform has ever taken are `payhero`. ⛔ And the admin was told the opposite: the dialog hardcoded 'via Stripe' and the handler discarded the route's own `manualRefundRequired` message to say 'Refund processed'. New `manualRefundPendingEmail` says what is true (a person sends it back by hand, it has not moved, no turnaround quoted) because `donationRefundedEmail` opens 'We sent your money back'. ⛔ AND A DONOR COULD NOT LEAVE: every email footer points at `/settings`, which was an unconditional `redirect('/dashboard/settings')` behind auth - a login wall for a guest, and the M-Pesa rail creates only guests. Also: the refund title printed KES 50 as '$0.50'; `SubscribeButton` used `useSession` so a 429 silently removed the only subscribe control (docs/44); and THREE unsubstantiated promises - 'Monthly donations can be cancelled' (no cancellation path exists), 'Save campaigns' (no such feature) and 'One-tap checkout' (neither form reads the session). ⚠️ CORRECTS docs/115 twice: the PayHero path DOES send a receipt (the zero-caller family is the ADAPTIVE one), and `formatCents` still defaults to USD in `email-templates.ts`. Thirteen findings reported not fixed, incl. ⛔ a guest cannot be suppressed by any stored mechanism (CAN-SPAM, docs/41), the updates opt-in nobody is offered, and the `update-phases` cron that writes 46 of 46 updates and notifies nobody. Read §2, §3 and §8 before touching refunds, donor mail or unsubscribe.** |
| `123-CONTENT-JOURNEY-AND-A-SILENT-CRON.md` | **The content journey: news -> topics -> articles -> reader -> newsletter. ⛔ `blog-generate` answered `200 { skipped: true }` and wrote NOTHING for nine days - the Worker logs the status and deliberately never reads the body (docs/66), so a skip was indistinguishable from a run that worked. [VERIFIED] `blog_posts` has **0 rows ever**, `blog_pipeline_completed` has NEVER been written, 28 topics sit `pending` (priority 70-100, newest today), and `/blog` is 200 with "No posts published yet" while its sitemap and feed carry 0 entries. ⚠️ The CAUSE is [INFERRED], not verified, and that is the finding: ALL THREE silent paths (flag off, lock held, pipeline threw) wrote nothing, so they could not be told apart in the database - two of them now leave a row (`blog_pipeline_skipped`, `blog_pipeline_failed`). ⛔ And found while Gate-3 checking whether enabling the flag would even work: **step 9 of the pipeline published AI drafts behind the operator.** Step 8 honours `autoPublish`; step 9 then swept `published=false AND source='ai_generated' AND seo_score>=70` and published five, gated ONLY by `canPublishNow` (a cadence check that knows nothing about the flag) - and `.env.example` ships `BLOG_AUTO_PUBLISH=false`, so the DOCUMENTED configuration was the vulnerable one. Proven in 5 integration tests against real Postgres with NO model call (a topic below the score floor `continue`s past generation and still reaches step 9). ⛔ Also: the newsletter welcome was a hand-written `text:` body inline in the route, so BOTH email sweeps missed it - `EMAIL_SOURCE_FILES` is a list of TWO FILES and this is the THIRD inline template to escape it (docs/74 found two) - while promising four real subscribers "updates about campaigns making a real difference". Now a template, swept, and transactional on purpose (§4). ⛔ OWNER-ONLY: `MAILING_POSTAL_ADDRESS` (4 subscribers, 0 emails ever, both cron runs refused on CAN-SPAM) and `BLOG_PIPELINE_ENABLED` (docs/36 is this project's forged-attribution history - but enabling it WITHOUT auto-publish is now safe, and was not before §3). Also `clearDatabase` truncated `blog_posts` and not `blog_topic_queue`. Read §2's elimination and §8 before re-checking any of it.** |
| `124-ACCOUNT-ERASURE-ADR.md` | **⛔ NOBODY COULD DELETE THEIR ACCOUNT, BY EITHER ROUTE, against a published `/privacy` promise that identifiers go within 30 days. Self-service ended in `tx.delete(users)` and [VERIFIED from the LIVE schema] **36 FKs reference `users.id`, 31 are `NO ACTION`** while the transaction named SIX - so it raised a foreign-key violation and answered `500 "Please try again"`, advice that can never work. [VERIFIED in production] **3 of 9 users were blocked, each by a DIFFERENT column** (a share link, invitations sent, settings edited), which is what showed the handled set was arbitrary. The ADMIN route was worse: its anonymise branch wrote `badges: null, preferences: null` into two **NOT NULL** columns, so the UPDATE threw and the row came back UNCHANGED - that branch had never once worked - and its other branch hard-deleted with the same FK hole. ⚠️ No test caught either because the route test MOCKS DRIZZLE, and **a mock cannot raise a foreign-key or NOT NULL violation** (the docs/101 / docs/107 lesson a third time). Owner decision: **anonymise in place, always** - the row survives carrying an opaque id, so no FK can ever be violated; a full hard delete was REJECTED (it destroys withdrawals, refund batches, vouches and verification documents, kept 7 years) and so was 'erase what you can, refuse the rest' (13 of the 31 columns are NOT NULL). One `anonymiseAccount` both routes call. An ADMIN may no longer erase themselves here - an FK violation used to stop it BY ACCIDENT. Also: `campaigns.creator_id` is now LEFT INTACT (that null only existed to get past the FK, and docs/119 found 13 of 14 campaigns already have no organiser); the scrub list grew by SEVEN columns it had silently never covered as each was added, and is now checked against the live `users` column list; and both UIs were lying - `UsersList` removed the row and said "User deleted" while the row survives (docs/122 §2 class). ⚠️ §5.1: my OWN injection probe was a check that could not fail - a truncating edit made vitest fail to COLLECT, which emits no `×` line, so it reported zero failures; re-done properly the same injection fails 6 of 9. Read §2 for the four verification methods and §6/§7 for what was reported not changed.** |
| `125-MONEY-IN-JOURNEY-AND-THE-EMAIL-THAT-SPOKE-DOLLARS.md` | **The money-in journey. [VERIFIED FOUR WAYS] not one of the 14 live campaigns can take a donation - DB (all 14 active are USD, the only KES one is archived), code (`USD.gateway='stripe'`), health (`stripe: error` from `balance.retrieve()`), and a LIVE `create-checkout` probe answering **503 PAYMENTS_UNAVAILABLE**, a branch emitted ONLY on `StripeAuthenticationError`. ⚠️ Gate 3's falsifier mattered: a RESTRICTED key could allow checkout while denying `balance.retrieve()`, which would have made the health check a false alarm - the live probe killed it. A fifth method: NO publishable key exists in any of the 33 production chunks (the one `pk_test` hit is Stripe's own SDK regex). That blocker is OWNER-ONLY. ⛔ What the walk FOUND: **seven outgoing emails stated money in dollars whatever the currency**, because `formatCents(cents, currency = 'USD')` carried a default that TWELVE call sites took - invisible at the call site, which is why `docs/114`, `docs/115` and `docs/121` all swept past it. Worst: `notifyCampaignStatusChange` had NO currency field at all and both admin routes selected `{slug, goalAmount}` without the column, so the "your campaign reached its goal" email - sent to EVERY donor - rendered a KES 50,000 goal as **$50,000.00**, ~130x. Latent (0 completed campaigns) but ARMED: `audit_logs` shows a probe campaign transitioned to `completed` twice. ⚠️ CORRECTS MY OWN `docs/122` §2: it gave `notifyDonationRefund` a required currency and the in-app title used it while the EMAIL BODY stayed in dollars - the test asserted `notifications.ts` and never looked at the template. ⚠️ And Gate 4 beat my first three rules: hardcoding `currency: 'USD'` at the call site passed all 41 tests, so a fourth rule forbids a currency literal in `notifications.ts` (derived constants stay legal). ⚠️ `Intl` emits a NON-BREAKING space, so `toContain('Ksh 50.00')` can never match while the `$` cases pass. Read §1.1 for what the donor sees and §5 for what was not checked.** |
| `126-LOCKOUT-RACE-ADR.md` | **⛔ THE ACCOUNT LOCKOUT GOT WEAKER THE HARDER IT WAS ATTACKED. `recordFailedAttempt` was a read-modify-write across an `await` - SELECT `failedLoginCount`, then write `user.failedLoginCount + 1` - so concurrent failed sign-ins all read N and all wrote N+1 and every increment but one was LOST. Measured against a real Postgres: sequential x10 recorded 10, but **5 concurrent recorded 2 (threshold is 5, so NOT LOCKED), 10 recorded 1, 20 recorded 1** - the attacker picks the concurrency. ⚠️ The Gate-3 falsifier FAILED to falsify: the binding limiter is the `auth` tier, `slidingWindow(10, '60 s')` per IP, which is ABOVE the threshold of 5, so it never subsumed this control - and it is keyed per IP so more addresses multiply it. Fixed as ONE statement with the window decision moved out of TypeScript into a `CASE`, because that IS the root cause (a branch and its write must be atomic); in an UPDATE's SET list every right-hand column reference reads the PRE-UPDATE row, so both arms agree. ⚠️ `sql.param(value, column)` not `${cutoff}` - two Dates are interpolated and the docs/107 trap was one keystroke away (injection 2 fails 10 of 11 tests with `TypeError: The "string" argument must be…`). ⛔ The code MOVED to `src/lib/auth-lockout.ts`, and that is the real lesson: `auth.ts` imports NextAuth -> `next/server`, which the node-environment integration suite CANNOT LOAD, so nothing could ever execute this SQL - which is how a lost-update survived in a file carrying 47 unit tests. Same move and same reason as docs/107. 11 integration tests call the REAL functions (a replica would be the docs/101 trap in test form), assert the security property itself (five at once LOCKS) AND its control (four does NOT, or "locks after five" would be satisfied by locking everybody), both window boundaries, and that the statement RUNS. All four injections fire. ⚠️ Records an unrelated pre-existing flake (`simulation-engine` 48h boundary, passes 26/26 in isolation at HEAD too) and that the per-email lockout is a deliberate trade-off, not an oversight.** |
| `127-ACCOUNT-DOORS-AND-A-RESET-LINK-ANYONE-COULD-KILL.md` | **The account doors, walked in a browser at v113 (14 screenshots). ⛔ THE PASSWORD-RESET LINK COULD BE KILLED BY ANYONE WHO KNEW THE ADDRESS. `forgot-password` mails an address from an anonymous body and DELETES the live token before minting a new one, and its only control was the `auth` tier - `slidingWindow(10, '60 s')` **per IP** [VERIFIED live: POSTs 1-10 answered 400, 11-13 answered 429]. [VERIFIED against a real Postgres] the second request takes `token_one_valid` from `t` to `f`. So one stranger could put ten emails a minute into an inbox, off the one shared Resend quota, and kill the recovery link about every six seconds. ⚠️ Gate 3's falsifier PARTLY HELD and narrowed the claim: every request mails a FRESH valid link to the victim's own inbox, so this is a RACE (~6s window), not a permanent lockout - what makes it matter is that it composes with the per-email lockout (docs/126 §7). Fixed with a per-ADDRESS cooldown in `src/lib/password-reset-tokens.ts`, not a tighter IP tier, because the cost lands on a MAILBOX and a shared quota and neither is keyed by who asked - the identical argument `phone-verification.ts:145` already makes for SMS. ONE statement (`ON CONFLICT DO UPDATE … WHERE expires <= now RETURNING`), claimed BEFORE the account lookup so all three docs/74 branches share it, response byte-identical so docs/32 stays closed, no migration (a constant token under a `reset-cooldown:` prefix is one row per address and `expires` is the timestamp). ⛔ ALSO: two claims nothing backs. `/login` said "saved campaigns" - the words appeared in EXACTLY ONE PLACE in the codebase, that sentence - and docs/122 had deleted the IDENTICAL claim from `/register` without sweeping the sibling page; `/register` promised "Ask for your money back without digging out a receipt" while `/refund-policy` demands the donation date, campaign name, amount and an explanation, and every refund route is under `/api/v1/admin/`. ⚠️ CORRECTS MY OWN FIRST READING: an admin CAN find a donation from the address alone, so the effort is real - what is false is that an ACCOUNT saves it. ⛔ AND A FIFTH STORE erasure had never looked at: `verification_tokens.identifier` holds the address as PLAINTEXT with no FK to `users`, and this change would have added a second such row. ⚠️ `account-promises.test.ts` derives BOTH ENDS (copy vs schema/routes); its first version fired on a NOTIFICATION TOGGLE LABEL and the surface set was narrowed on a principle, not allowlisted. ⚠️ Gate 4 twice: the call-site order check matched the IMPORT on line 9 so moving the call left it green, and an injection first reported "no tests" because a `!` at module scope threw during COLLECTION (docs/124 §5.1 again). ⛔ §6: `/api/auth/register` has the SAME hazard and is REPORTED NOT FIXED - I built the fix and TOOK IT OUT, because throttling only the duplicate branch creates a TIMING ORACLE (the second request for an existing address skips a Resend round trip the fresh-address one still makes), which is the invariant `notifications.ts:250` states outright, and throttling BOTH branches withholds the welcome email the screen tells a new user to look for. `auth.enumeration.test.ts` went red on the half-fix and was RIGHT. ⚠️ §8: a paired integration run reported 24 unrelated failures because I ran a SECOND vitest against the same database while the gate's run was in flight - docs/98 reproduced by hand; alone it is 291/291.** |
| `128-ADMIN-JOURNEY-AND-A-BREADCRUMB-TO-NOWHERE.md` | **The admin journey: all 35 pages (docs/88 audited 24) walked signed in at 1440px and 390px, 70 screenshots - the FIRST execution of every admin page's data query by anything (docs/107 §7 says no test runs one). ⛔ BREADCRUMBS LINKED TO PAGES THAT DO NOT EXIST. `Breadcrumbs.tsx:45-49` built an href for every path segment and linked it with nothing checking the target resolved. ⚠️ Gate 3's falsifier - 'admin-only, noindex, cosmetic' - FAILED: `<Breadcrumbs />` has 20 render sites and [VERIFIED LIVE] `/campaigns/category` is **404** while `/campaigns` and `/blog` are 200, and `/campaigns/category/medical` (200, `index, follow`) carried `href="/campaigns/category"` AND advertised it in BreadcrumbList JSON-LD as a navigable ancestor - **23 such URLs are in the production sitemap**. Blast radius derived from all 93 routes: 5 missing ancestors, 4 live, 1 latent (`/collaborate`, whose page renders no Breadcrumbs). ⚠️ MY FIRST FIX WAS WRONG AND THE RATCHET CAUGHT IT: 'does a route exist here' returns TRUE for `/campaigns/category`, because `/campaigns/[slug]` yields `/campaigns/*` and a wildcard matches the literal segment - right about routing, wrong about reality, on the one case that is public and live. `category` and `updates` are routing NAMESPACES, so `UNSERVED_PREFIXES` is checked BEFORE `ROUTE_PATTERNS` and that order is load-bearing. ⚠️ The ratchet's own first version computed the unserved set by CALLING `isNavigablePath`, so the list validated itself and could not fail; it now derives from `src/app/` and compares both ends (docs/109). All 5 injections fire. ⛔ §5 REPORTED NOT FIXED: four admin tables overflow at 390px (+124/+90/+73/+46, `/admin/campaigns` is the 0px control) and BOTH hypotheses were REFUTED - every admin table already has `overflow-x-auto`, and `min-width: 0` on EVERY ancestor changes nothing; a minimal reproduction of the same pattern gives 0px, so the browser is innocent. NO CSS WAS CHANGED: the root cause is [UNKNOWN] and `table-layout: fixed` would redistribute every column on four admin tables to fix a symptom. ⚠️ Playwright's `isMobile: true` HIDES horizontal overflow - Chromium widens the layout viewport instead of scrolling; at the same 390px with `isMobile: false` the page slides 124px and cuts off the left edge. ⚠️ §6 A CORRECTION: the `/admin/screening` HTTP 500 was MY FIXTURE - invented `action: 'hold'`, `nameMatchKind: 'cannot_judge'` and object-shaped `flags`. Those columns are `text`/`jsonb` with NO CHECK constraint, so information_schema said nothing and Postgres accepted all three silently. A column whose domain lives in TypeScript can only be read from the code that writes it.** |
| `129-ADMIN-MONEY-JOURNEY.md` | **The admin MONEY journey (sub-journey 3 of 10 - `docs/128` walked all 35 pages and PRESSED NOTHING, which is the `docs/88` pass-2 gap). **NO CODE CHANGE**: three suspected defects were REFUTED by measurement and one finding is latent and deliberately unfixed. ✅ `docs/122`'s manual-refund fix is VERIFIED BY RUNNING IT for the first time - refunding a PayHero KES donation through the UI gave the right currency in the dialog, `manualRefundRequired:true`, an audit row reading `gatewayRefund: NOT ISSUED`, and `[notifications] Failed to send email ... Missing API key`, which proves the call site is REACHED (the old code returned ~60 lines above it). ⚠️ The fixture had to be made faithful first: the E2E fixture seeds only stripe/USD, but the refund route branches on `provider !== 'stripe'`, so a money walk on Stripe rows exercises the branch real money never takes. ⛔ REFUTED (recorded so nobody re-investigates): (1) `/admin/payouts` looked like a queue no admin can act on - no admin writer of `campaign_withdrawals` and zero fetch calls in `PayoutsDashboard` - but the only statuses ever written are processing/failed/completed, so there is NO approval step BY DESIGN and read-only is correct; (2) the refund response returns `refunded:false` on the non-Stripe branch when the claim loses a race while Stripe returns `refunded:true` - real, but `DonationsList.tsx:160-164` IGNORES that field and sets true optimistically, so no live consequence; (3) `$4,800.00` beside a Ksh row looked like a cross-currency sum - it reads `$4,800.00 · Ksh 50.00`, per currency. ⚠️ TWO OF MY OWN MEASUREMENTS WERE ARTIFACTS: `/admin/refunds` `rows=0` (it renders CARDS not `tbody tr`) and `/admin/payout-queue` `Ksh 0` (my fixture inserts a donation row directly; `recordGatewayCharge` is what increments `raised_amount`). ⛔ THE ONE FINDING, latent: `withdrawal_status` has 6 values and `requested`/`approved`/`rejected` are written by NOTHING [VERIFIED 3 ways incl. production = 0 rows with a readability control], so `FinancesClient.tsx:131` offers an organiser three filter options that can never match and `payouts/page.tsx:80` queries two unreachable statuses. NOT FIXED on proportion: nobody has seen it, and dropping enum values means a migration on a live money table for no present benefit. ✅ Also verified: the batch retry refuses honestly (409 `No failed records to retry`, rendered verbatim, no false success), Stripe refunds carry `idempotencyKey: refund:<id>` and run BEFORE the ledger write, `applyRefundInTx` clamps `total_released_amount` in the same UPDATE that lowers `raised_amount`, and the retry loop calls Stripe OUTSIDE any transaction (docs/87). ⛔ `fund-pool/disburse` DISBURSES NOTHING - it and `allocate` only `update(fundPoolAllocations)` + `insert(auditLogs)`, matching docs/115 §7.** |
| `130-VERIFICATION-JOURNEY-AND-AN-UNEXECUTED-RELEASE.md` | **The admin VERIFICATION journey (sub-journey 2 of 10). ⛔ THE MOST CONSEQUENTIAL MONEY STATEMENT IN THE PRODUCT WAS EXECUTED BY NOTHING: `approve_t2` sets `campaigns.total_released_amount`, the column `withdraw/route.ts` pays out against, and its only test does `vi.mock('@/db')` and then RE-IMPLEMENTS the statement in JavaScript - regex-matching the SET expression and summing a fake array - so it checked the expression's shape and its own arithmetic, never Postgres (docs/124's lesson; docs/107 §7 names the gap). ⚠️ THE FALSIFIER HELD AND THAT SETS THE SEVERITY: executed against real Postgres FIRST, across five scenarios, the statement is CORRECT (39,500 raised with 38,000 seeded releases exactly 1,500). So this is an UNTESTED money path, not a wrong payout. Fixed by RELOCATION ONLY to `src/db/release-amount.ts` so the integration suite can run it - the route imports NextAuth -> `next/server`, which that suite cannot load (docs/126) - the same move docs/107 made for `report-periods.ts` 'SO THAT A TEST COULD RUN IT'. The rendered SQL is PINNED, so a relocation that changed semantics fails. 10 integration tests; ALL SEVEN INJECTIONS FIRE (releasing `raised_amount`, the original audit P0, fails 4; dropping `LEAST` fails 9; cross-campaign leakage and the increment-instead-of-absolute case fail exactly the one test each was written for). ✅ PROVEN END TO END THROUGH THE REAL UI: a campaign showing $2,500 raised with ZERO real donations was approved t1 then t2 and released **0**, audit row `released=0 blended=250000`. ⚠️ THREE THINGS THAT LOOKED LIKE DEFECTS WERE MINE: the `/admin/verification-documents` HTTP 500 is `StorageNotConfiguredError` because my sandbox sets no Supabase keys (docs/88 F2 proved that path live 302->200); '0 Pending review' is CORRECT because every E2E-fixture campaign is the `unverified` default; and 'no approve control' - they are `DropdownMenuItem`s, absent from the DOM until the row menu opens. ⚠️ AND A CORRECTION TO MY OWN REASONING: I suspected the docs/101 unqualified-identifier trap here; RENDERING the SQL showed the columns come out QUALIFIED, so it does not apply - render before reasoning about how drizzle emits. ⚠️ The extraction left two dead imports and lint caught it (1 -> 3 warnings); before removing them I checked for tests that read that route as TEXT, because `test/security/oblique-p9-12.test.ts:70-83` does. ⛔ NOT exercised: `reject`, `request_info`, the document-open path, `/admin/screening` writes, and the route's `FOR UPDATE` lock under contention.** |
| `131-REVIEW-REFUSAL-PUBLISHED-THE-CAMPAIGN.md` | **The admin REVIEW journey (sub-journey 1 of 10). ⛔ REFUSING A CAMPAIGN PUBLISHED IT. `POST .../[campaignId]/suspend` is the refusal path `docs/93` designated by owner decision, it writes `suspended`, and `suspended` was in `PUBLICLY_VIEWABLE_STATUSES` - so the one action meaning 'no, this may not be published' gave a never-reviewed appeal about a named real person a public page, with `suspendedReason` (the ADMIN'S OWN TYPED WORDS) printed on it twice. While `campaignRefusedEmail:933` told the organiser 'Your campaign is not public. Nobody can see it or give to it.' [VERIFIED by execution: 200 with the story body and the reason; the same row 404s as `under_review` before AND after, and an active campaign 200s as the control.] **FOUR doors, not one** - `under_review -> suspended|archived` and `draft -> archived` twice. ⚠️ `docs/120` §5 made this exact argument and acted on ONE door (it removed `under_review` from `CANCELLABLE` for it) without sweeping the sibling route it named as the refusal path in the same breath. Fixed by asking the COLUMN not the status: the page lookup requires `isNotNull(campaigns.publishedAt)` and both link guards take it as a REQUIRED input (49 tsc errors, 21 files, nothing silently compiling). ⚠️ It needs NO new status, which is the point: `docs/93` says 'one status, two situations', and `published_at` is exactly the discriminator it said the status could not carry - a live campaign suspended for investigation keeps its page and its donor notice, a refused one never had either. Blast radius on live rows is ZERO and measured (all 14 active and 1 archived production rows carry the column; 9 `under_review` carry none). ⚠️ TWO measurements were VOID before one was valid, both ISR and both self-consistent: reading straight after the write served the PREVIOUS state and inverted the answers, and 'settling' on three reads 2s apart compared one unexpired cache entry with itself - a cache that has not expired cannot disagree with itself. Read §2.1 before probing any ISR page, and §5 for the silent `DELETE` that is reported not fixed.** |
| `132-ADMIN-PEOPLE-AND-A-ROLE-NOBODY-ENFORCED.md` | **The admin PEOPLE journey (sub-journey 4 of 10). The three people pages were SOUND; the finding is one layer out. ⛔ `src/app/admin/layout.tsx:30` admits **`editor`** as well as `admin`, only ONE of the 35 admin pages calls `requireRole`, and the sidebar's per-group `adminOnly` flags - the codebase's own statement of policy - were enforced by NOTHING. The two drifted BOTH ways at once: `Finance & Users` carried no `adminOnly`, so an editor was shown Donations/Donors/Users and bounced off all three; while `Trust & Verification` and `Operations` ARE `adminOnly`, so the links were hidden and the PAGES had no gate, serving the URLs anyway - **hiding a link is not access control**. `/admin/screening` is 332 lines with no `role`, `isAdmin` or `session` in it at all, joining `document_screenings` to `verification_documents` (docs/106 is about exactly who may see those). ⛔ And `/admin`, an editor's landing screen, handed them donor NAMES against gift AMOUNTS: the page computes `isAdmin`, passes it, and `AdminDashboard.tsx:61` destructures only `{ stats }` - the `docs/119` `_hasCampaigns` shape. ⚠️ **NOT privilege escalation** - the falsifier held, every write route requires `['admin']`, so an editor shown 'Approve and publish' gets a 403. Information disclosure plus dead links. 0 editors exist in production. ⚠️ Hiding the dashboard section is only HALF the fix: the component is `'use client'`, so the data must not be SENT. ⚠️ Records two of my own wrong claims corrected by measurement, and a Gate-4 control that was silent because my INJECTION was a prefix of the searched string. Read §4 before touching admin roles and §7 for the campaign-detail controls still ungated.** |
| `133-ADMIN-CAMPAIGN-CONTROLS-AND-A-ROLE-WITH-NO-ROOM.md` | **The admin campaign CONTROLS (sub-journey 5 of 10), closing the item docs/132 §7 reported open. ⛔ TWELVE controls across four screens, every one answering 403 to an editor - including "Approve and publish", "Suspend" and "Delete" - plus donor NAMES AND EMAILS against gift amounts, which `/admin/donations` and `/admin/donors` refuse an editor everywhere else. ⚠️ MY FIRST CONCLUSION WAS WRONG and the third method caught it: six route files chosen BY THE BUTTONS all said `['admin']`, so I started gating all five `/admin/campaigns*` pages - but a sweep of the WHOLE admin API finds `.../updates` and `.../messages/*/moderate` admit `['editor','admin']`, both are PER-CAMPAIGN, and `/admin/campaigns/[id]` holds the only door to them. So `Campaigns` sits in the OPEN `Content` group deliberately, and gating it would have made an admitted route unexercisable (docs/76/77/81). 'Every route this button calls requires admin' and 'every route in this area requires admin' are different claims. Fixed with a required `isAdmin` on `CampaignDetail` and `CampaignsList` (the role goes IN each `can*` predicate - the status half and the role half are one question), the page narrowing the three donor fields and NOT RUNNING the vouch queries (`'use client'`, so a query whose rows are passed down is in the payload), and gates on `new` + `[id]/edit`, which ARE nothing but an admin-only write. ⚠️ `NavItem` gained its own `adminOnly` because the GROUP flag could not say 'hide New Campaign, keep Campaigns' - and the docs/132 ratchet is what forced it, failing on its own rule against a change I had just made. ⚠️ Its `gatesOutEditor` was also imprecise: `role !== 'admin'` alone is not a refusal, because `/admin/blog/[id]/edit` reads `role !== 'admin' && role !== 'editor'`. 6 rules, rule 1 DERIVING every campaign route's role list from disk; all 11 injections fire plus 2 on the nav parser; verified in a browser with every editor measurement PAIRED against the same one as admin. ⛔ Reported not fixed: the moderate route has NO UI anywhere, an editor can post an update and not delete one, and `/admin/news-feed` + `/admin/blog` carry the same class in the other direction. ⚠️ REFUTES docs/132 §6's `users.phone` claim - the column is LIVE (`DonorProfileEditor` PATCHes it, `UserDetail` renders it, erasure scrubs it). Also: `notifyAccountDeletion` fired BEFORE its transaction on a false premise, so a rolled-back erasure still emailed the person.** |
| `134-CONTENT-CONTROLS-AND-A-PROBE-THAT-COULD-NOT-SEE.md` | **The admin CONTENT screens (sub-journey 6 of 10), closing what docs/133 §5 reported. THREE admin-only controls on three editor-reachable pages: `Create` (campaign from a news item), `Delete` (blog post, UNCONDITIONAL on every row) and `Delete` (blog topic). ⚠️ docs/133 NAMED THE WRONG THREE - `Review` lives in `PipelineMonitor`, which renders only on the GATED `/admin/monitoring`, so it was never a defect, while the blog-TOPIC delete it never mentioned is one; the count came from the two components that happened to be open instead of from the callers enumerated out of the tree. ⚠️ Unlike docs/133 there is NO disclosure half - all three pages select content metadata only and the editor already holds GET on all three APIs; the two cases look identical and are not. Verified three ways, the third being an editor actually PRESSING both deletes: 403 "Insufficient permissions" with the rows surviving, against an admin's 200 with the rows gone - so dead controls, NOT escalation, with the worse answer reachable. ⛔ **MY FIRST BROWSER PROBE WAS VOID THREE TIMES OVER** and only the paired admin control revealed it: the pattern searched for "create campaign" when the button says "Create"; it read `innerText` and so was BLIND TO EVERY ICON-ONLY BUTTON, which is exactly what this UI uses for destructive actions (`aria-label` + `<TrashIcon>`); and my first explanation of the failure blamed closed dropdowns (docs/130's trap), which was also wrong. The tell was that the CONTROLS failed while the subject checks passed. Reading the ACCESSIBLE NAME returns the same 10/13 with the other three failing - the identical score meaning the opposite thing. The check is a SWEEP (docs/110 §9.2, third instance of one rule) that resolves each `fetch` to its route file and reads that handler's own `requireRole`; ⚠️ its v1 flagged TWELVE components on admin-gated pages (the rule was wrong, not the code) and its v2 still flagged `CampaignVouches`, which needs no prop because docs/133 chose the other valid shape - NOT RENDERING IT - so the rule accepts either. All 10 injections fire, including two ANTI-VACUITY rows proving the route-role and page-gate halves are load-bearing. ⚠️ Two injections first came back as ANCHOR MISSES, not silent passes, and were re-run with unique anchors.** |
| `135-COMMUNICATIONS-JOURNEY-A-GATE-PRESSED-AT-LAST.md` | **The admin COMMUNICATIONS journey (sub-journey 7 of 10). **NO CODE CHANGE** - the best-defended area walked so far, and the useful part is WHICH defences are now proven by EXECUTION. ✅ The P0 blast-radius gate was pressed for the first time: an UNSCOPED draft (no `campaign_id`) would mail every donor, and `[id]/send/route.ts:132-138` refuses it without `confirmAllDonors: true`. Verified THREE ways, each able to produce the worse answer - HTTP 400 naming the donor base, the row still `draft` afterwards (no partial send), and the dialog's **Send Now DISABLED** until the checkbox is ticked - with the CONTROL in each case being a campaign-SCOPED draft that sends 200, so 'refuses everything' cannot pass. 7/7. ✅ And the suppression claim is TRUE: `filterOptedOut` really consults all three stores (newsletter unsubscribe, per-campaign unsubscribe, user preferences), making this the BEST-behaved sender in the codebase - the opposite of what docs/122 §8.3 would lead you to assume. ⚠️ **I STARTED THIS BELIEVING I HAD FOUND A DEFECT AND I HAD NOT**: the newsletter cron REFUSES without `MAILING_POSTAL_ADDRESS` while bulk email omits the line and sends - which is written down as DELIBERATE in `mail-senders.ratchet.test.ts:70-77` with a dedicated test. ⛔ What IS new is the consequence, sharper than docs/123: that secret is unset [VERIFIED 3 ways], so **a bulk email sent today goes out with no postal address**, and the most clearly commercial send (the unscoped blast) shares the path with the relational one. OWNER-ONLY legal call; one secret fixes both senders. ⚠️ §5: THREE of my own probes were broken and each read as a result first - `page.request` does not carry the NextAuth session (401s, and the 'control' PASSED because it asserted `!== 400`), the dialog button is 'Send Now' not 'Send' (so `isDisabled()` threw into `.catch(() => null)` and `null` rendered as FAIL), plus docs/134's innerText blindness. **A probe that cannot see its subject reports the same thing as a subject that is absent** - only the paired controls caught all three. ⚠️ The 5000 ceiling cannot bite at a 2-donor scale, so it is not evidence of safety today.** |
| `136-SIMULATION-JOURNEY-AND-A-STALE-NOT-DEPLOYED.md` | **The SIMULATION journey (sub-journey 8 of 10). **NO CODE CHANGE** - the surface is INERT in production, verified FOUR ways, and the fourth is the one that matters because it is the CONSEQUENCE not the switch: `simulate-donations` is deliberately absent from `CRON_JOBS` (12 jobs), the opt-in sentinel is set nowhere, `simulation.enabled` has no row so the default `false` applies, and **`donations WHERE source='seed'` = 0** - with all 14 active campaigns reporting `raised_amount=0 donor_count=0 seed_donation_count=0` and 0 real rows. So docs/33's disclosure question is DORMANT, not resolved. ⚠️ Corrects an assumption nearly carried in: docs/130's '$2,500 raised with zero donations' was its LOCAL FIXTURE, not production. ⚠️ `max_concurrent=100` is a CAMPAIGN-CREATION guard (read by create-campaign, the news pipeline and publish-campaigns), so with docs/116 §4 inserting `under_review` it widens the REVIEW QUEUE, not what goes public - docs/116 §8's 'that guard is GONE' reads worse on a fast skim than it is. ⛔ **docs/106 said 'not deployed' and that is STALE** - `screen-documents` answers **401** live against a fabricated job's **404** (docs/104 §5.1a), so it is deployed on a `*/5` schedule and merely idle for want of documents; on a system that reads people's ID that distinction matters, and docs/106's header is amended. ⚠️ §4: I suspected its silence was the docs/123 defect and was REFUTED TWICE - its own comment reasons that an idle row every 5 minutes would bury the meaningful ones, and docs/123's rule (which DERIVES its job list from CRON_JOBS) passes 7/7 against it. §4.1 records what remains: **a job that writes nothing when idle is indistinguishable from the database from one that never ran**, so whether the Worker actually calls it is [UNKNOWN]. ✅ §5: docs/123's [INFERRED] cause is now [VERIFIED] from a production row - `blog_pipeline_skipped` fired today naming `BLOG_PIPELINE_ENABLED is not "true"`. ✅ **§4.1 RESOLVED the same day, and the METHOD is the point: the cron Worker's own logs ARE readable** - `wrangler.toml` sets `[observability] enabled = true`, so `POST /accounts/{id}/workers/observability/telemetry/query` answers (⚠️ it needs BOTH `queryId` AND `parameters`; either alone errors). It shows `dispatching 2: update-phases, screen-documents` then `screen-documents ok 200`, with 46/46 dispatches and ZERO failure lines over the returned window. So a cron question the database cannot answer is now answerable. The deployed BUNDLE is readable too (`GET /accounts/{id}/workers/scripts/lastdonor-cron`), which verified `screen-documents` is in the deployed schedule and that `simulate-donations`'s one occurrence there is INSIDE A COMMENT. ⛔ **§7 THE DEFECT THIS TURNED UP**: `/admin/simulation`'s third blocker told the operator *"Deploy the Worker... it has never been deployed, so none of the nine scheduled jobs has ever run in production"* - false since 2026-10-18, and the count stale at nine against 12. It is the ONE string in `simulation-readiness.ts` written as PROSE rather than derived, in a module whose own header says *"a hardcoded 'this does not work yet' banner becomes a lie the day it starts working"*. ⛔ And it renders ONLY when the scheduler has been quiet three ticks - the incident - so it misdirected at the worst possible moment. Now derives from `CRON_JOBS.length` and `TICK_MINUTES` and names the silent `CRON_SECRET` mismatch; 3 rules, all injection-proven (the original sentence fires 3, and the CONTROL proves deleting the remedy does not satisfy them). ⛔ **§10 STILL OPEN and NOT FIXED: the blocker fires while the scheduler is HEALTHY.** §7 fixed the remedy TEXT, not the false alarm, and reporting it as closed was wrong. The signal is `max(timestamp) WHERE event_type LIKE 'cron.%'` against a 15-minute window (`TICK_MINUTES(5)*3`), but the two jobs that run EVERY tick write their rows CONDITIONALLY (`update-phases/route.ts:67` - **22 rows against 288 dispatches**; `screen-documents` idle-writes nothing by design), while the unconditional writers run every 30 MINUTES. ⛔ Invariant violated: tolerance must exceed the longest gap a HEALTHY system produces, and 15 min < 32.4 min observed. Time-weighted, the screen reads "nothing is driving any schedule" **40.1% of the time** (34,257 stale seconds of 85,492). ⚠️ I first reported "a third" from 44-of-123 INTERVALS - the wrong statistic; the fraction of TIME is the right one. Three falsifiers ran and none falsified (the page passes that exact max, no filter drops the blocker, and the admin layout is `force-dynamic`). Options in §10.5 - NOT chosen, because it is a trade-off and the owner's call. ✅ **§8 the trust network was finally EXERCISED** (docs/108 had 28 unit + 17 integration tests and zero vouches anywhere): institution → vouch → revoke through the real admin API, 13/13, and docs/108's central claim is now proven BY EXECUTION - `verification_status` became `identity_verified` while `status`, `raised_amount`, `total_released_amount` and `goal_amount` were all UNCHANGED.** |
| `137-ACTIVITY-FILTER-HID-THE-EVIDENCE.md` | **The OBSERVABILITY journey (sub-journey 9 of 10). ⛔ `/admin/activity`'s category chips HID 68% OF THE EVIDENCE: the chip map enumerated **20** event types while the code writes **94+**, and pressing "campaigns" showed **20 of 62** production rows - dropping all **14 `campaign.published`** rows, which is exactly what docs/116 §8's forensics rest on. Silent: no count, no indicator, and NO `other` chip (the list came from `Object.keys`), so unlisted events had nowhere to be selected from. ⛔ The root cause was not the stale list but TWO PATHS FOR ONE QUESTION - the badge called `getEventCategory` while the filter read the map DIRECTLY, so a row could be badged `campaigns` and then hidden by the `campaigns` chip. Every category under-covered (donations 3/8, campaigns 5/13, users 3/4, system 9/13) and **20 prefixes had no chip at all**. Fixed by DERIVING the category from the event prefix, pointing the filter at the same function the badge uses, and adding an `other` chip - so a new `campaign.*` event is categorised the day it is written. ⚠️ **§5: the test's own anti-vacuity control caught the TEST.** Its scan matched `eventType:\s*'(...)'`, which requires a literal right after the key - and `campaigns/[campaignId]/route.ts:159` writes a TERNARY, so it missed `campaign.published` and `campaign.status_changed`, the two MOST COMMON campaign events in production. The grep that produced "94" had the same flaw, so every count is a FLOOR. docs/120's `.set(variable)` lesson in a different costume. 5 rules, all injection-proven, including restoring the original map and two controls that stop `() => 'other'` from passing. ⚠️ `AuditLogViewer:186` is the counter-example done right: it renders the raw `eventType` in a `<code>`, so nothing can drift.** |
| `138-SETTINGS-SCREEN-CLAIMED-MORE-THAN-IT-DID.md` | **The admin SETTINGS journey (sub-journey 10 of 10). ⛔ The credential screen STORED SECRETS NOTHING READ: a key pasted into "Environment Configuration" is encrypted into `site_settings` as `env.<KEY>`, and [VERIFIED three ways] `resolveEnvVar` is its only reader with its only call site being the GET that draws THAT SCREEN - the consumers take `process.env` directly (`stripe.ts:7`, `resend.ts:7`) and nothing copies the DB value into the environment at boot. The badge said **"Custom"** in a primary variant and the PATCH said "Updated". ⛔ So an owner fixing the dead `docs/72` Stripe key here would have watched it go green and believed it fixed. ⚠️ The fix is the LABEL, not the wiring: pointing a payment gateway's credential at a database read is a Gate-8 owner decision, not an audit's side effect - and rule 1 AUTO-RELAXES (it demands the honest copy only while no module outside the settings routes calls `resolveEnvVar`) so it can never block the real fix. ⛔ **§5 THE OPERATIONS SCREEN SHOWED A SCHEDULE THAT DOES NOT RUN**: `page.tsx` hardcoded a THIRD cron list of seven, matching neither `CRON_JOBS` (12, the only list bundled into the Worker) nor `vercel.json` (9, inert on Fly - docs/65); six real jobs omitted, and its seventh row **`Process Donations`** was in NEITHER other list - no such route exists, and `PipelineMonitor.tsx:605` maps `cron.simulate_donations` to that exact label, so the one job this project deliberately does NOT schedule (docs/33/41/66, verified inert four ways by docs/136) was shown with a hardcoded unconditional **`Active`** badge, under a caption naming the file that has never scheduled anything. Now derived from `CRON_JOBS`. Also: raw `x-forwarded-for` into `audit_logs.actor_ip` on both settings routes (8 of 10 call sites already used `getClientIp`), and the first test ever written under that route directory. ⚠️ §6.1 the `/* */` comment trap `cron-schedule.ts` warns about, met in person - a cadence containing `*/` ends the comment early, and the resulting collect failure prints `no tests` with NO `×` line, which an injection harness reads as zero failures. ⛔ **§7 REPORTED NOT FIXED: 27 of the 35 admin routes that write an `auditLogs` row set NO `actorIp` at all** - including `fund-pool/*`, `refund-batches`, every campaign transition, and the five `simulation.settings_changed` rows recording the docs/116 §8 guard change, all `actor_ip = NULL`. A sweep in its own right; fixing the one I was reading would have left 26 behind the appearance of coverage.** |
| `139-THE-IMPACT-UPDATE-LOOP-TOLD-NOBODY.md` | **The NOTIFICATIONS journey. ⛔ An impact update - the organiser's report on how a family's money was spent, which `docs/113` recommended as this platform's strongest trust artefact - was submitted into silence and decided in silence. NEITHER route imports `@/lib/notifications`, and the three purpose-built functions for those exact moments had ZERO callers. ⛔ And there was NO ADMIN SCREEN: [VERIFIED four ways, the fourth by EXECUTING `docs/128`'s own route oracle - `isNavigablePath('/admin/impact-updates')` returned false against two positive and one negative control] - which is also where the admin notification pointed. `docs/88` F1's shape exactly (*"the API was always correct, only the door was missing"*), so the door was built. ⚠️ 12 of 40 notify functions have no caller; only 3 are documented as deliberate, and §12 lists the other NINE as reported-not-fixed because wiring dormant copy is how `docs/110` §7's false promises would reach real inboxes. ⚠️ A falsifier NARROWED the fix: inline raw `html:` bodies looked systemic and are exactly 2 of 40 - these two. ⛔ **§6.1 `impact_update.rejectd`** - the route built `` `impact_update.${action}d` `` from `action: 'reject'`, found by PRESSING THE BUTTON and reading the row after lint, typecheck and 7,760 tests passed over it. This is the site `docs/137` §5 said was unknown (*"an event type assembled from a variable yields nothing. No such site is known"*). ⛔ §6.2 a reject carried NO required reason while the organiser is emailed the admin's words. ⚠️ **§7 a shared constant must not live in a `'use client'` module**: the server page imported `STATUS_LABEL` from the client component, which TYPECHECKED, BUILT, and RENDERED BLANK - a server component gets a client-reference proxy, not the value. Found by LOOKING at a screenshot, after the same probe signal had been a genuine artifact once. ⚠️ §8 the E2E fixture's cleanup omitted `impact_updates`, the THIRD instance of that omission (`docs/121`, `docs/123`). ⚠️ §11 records FOUR probe failures that each read as a result, incl. a `pkill -f` pattern matching its own shell and a `.catch(() => {})` that made a failed sign-in look like a working admin gate.** |
| `140-DORMANT-PROMISES-AND-AN-IP-NOBODY-KEEPS.md` | **Closes the two items `docs/139` §12 and `docs/138` §7 left open, and BOTH end in an owner decision rather than a sweep. ⛔ PART A: the nine dead notification functions are NOT nine product calls - **8 of the 9 render templates from `src/lib/email-adaptive.ts`, which has exactly ONE importer (`notifications.ts:76`) and every importing function dead**, so the whole module is unreachable and the question is one: *do we run a lifecycle email programme?* It is not neutral while it waits: `:856` says *"You have N days remaining... After that, we may need to return funds to donors"*, `:869` *"N days left to verify"*, `:860` *"We can extend deadlines"* - and [VERIFIED THREE WAYS again today] **no mechanism returns money on a clock** (every refund call site is an admin route; the only two crons mentioning refunds are the COMMENT recording this finding and `reconcile`'s `refunded = false` READS). `docs/110` §7 ruled on ONE function in prose and its sibling was never swept. Guarded by `src/lib/notification-promises.test.ts` - not by deleting the programme. ⚠️ A rule over the SEND MECHANISM was designed and ABANDONED: `sendEmailOnly` really has zero suppression, but **11 WIRED functions already use it** (registration, password reset, refunds) because it is right for transactional mail to a guest - the hazard is the COPY. ⚠️ §6.1 TWO injections "passed" and both were VOID (`[].concat([...])` is the same array; a heredoc wrote a file literally named `"$CALLER"`). ⚠️ §6.2 rule 3 earns its place: fixing the EMAIL still left `notifications.ts:1702` carrying the same countdown in the IN-APP message. ⛔ PART B **AMENDS `docs/138` §7, which was wrong**: there is no "one line per route" fix, because [VERIFIED] nothing displays `actor_ip`, nothing purges it (`docs/06` §9.3 specifies retention that is implemented by NOTHING), erasure never reaches it, `/privacy` discloses no IP collection, and production holds **1,262 audit rows with actor_ip NULL on every one**. Filling 27 routes would create the project's first store of undisclosed, never-purged personal data. ⚠️ §8.1 the integration suite reported 262 then 186 failures and BOTH were void - Postgres down, then a DIFFERENT cluster whose schema predates `docs/113`; *"Postgres on 127.0.0.1:5432"* is not a pinned subject.** |
| `141-PUBLIC-SURFACE-AND-A-FIX-THAT-WOULD-DO-NOTHING.md` | **The anonymous visitor's surface walked against production. **NO CODE CHANGE** - four sweeps, all clean, each with a working control, and three suspected defects REFUTED by measurement. ⚠️ **The first sweep was VOID and the reason generalises: a `curl`+`grep` sweep reported EVERY page as a soft 404**, healthy ones included, because Next serialises the not-found boundary into the RSC flight payload of every page - so the 404 copy is present in healthy HTML and the detector could not discriminate (`docs/106` §10a met in person). Redone against `document.body.innerText`: 34 routes, 0 soft 404s, 0 error boundaries, both fabricated control routes firing. ✅ Sitemap integrity: 56/56 advertised URLs answer 200 and `index, follow`, with a `noindex` control proving the check can fail (7 of 14 non-sitemap routes read noindex; every token-bearing page is `noindex, nofollow`); `/blog/sitemap.xml` advertises 0, consistent with `docs/123`. ✅ `docs/128`'s breadcrumb fix VERIFIED LIVE (Home → Campaigns → Medical, the 404 ancestor absent from both the href and the BreadcrumbList JSON-LD, with `/campaigns/category` still 404 as the control). ⛔ **REFUTED: the `/_next/image` 400s on `/` and `/campaigns` are a designed, recovered failure**, three ways - the config states the trade-off outright, the 400 body is literally `"url" parameter is not allowed` (so it is the allowlist, not a dead publisher image), and a browser found **0 of 19 optimiser-served images broken**, with a paired control proving a refused host reads `naturalWidth=0` and an allowed one 640. `CampaignHeroImage`'s three-tier `onError` chain recovers every one, and all three campaign-hero surfaces use it. ⛔ **§3.1 THE FIX THAT LOOKS RIGHT AND WOULD DO NOTHING**: 4 of 14 live campaigns sit on refused hosts, and extending `NEWS_IMAGE_DOMAINS` is shut in BOTH directions - `taskandpurpose.com` is an **apex** host and the config maps entries to `**.${domain}`, which [VERIFIED by running the installed picomatch] does NOT match the apex, so adding it is a **no-op** for all three of those campaigns; while `**.arcpublishing.com` WOULD match and is refused on security grounds, Arc XP being a multi-tenant CDN whose subdomains anyone can obtain. First-party ingestion is the only route left. ⚠️ **§5 ONE OWNER QUESTION, raised and NOT acted on**: 6 of 14 live campaigns can display a stock photograph or a generic category webp that is not theirs, unlabelled, atop a public indexable appeal NAMING A REAL PERSON - raised only because `docs/36` is this project's recorded history of forged attribution about real named officials, and left unchanged because the fallback chain is deliberate, documented as "cosmetic", and the alternative is a trust call with no right answer. ⚠️ Explicitly NOT claimed: that `alt={title}` worsens it for screen readers - that pattern predates the fallback and was never an accurate image description. §5.1 debt: every pool image carries an `attribution` string that [VERIFIED] nothing reads, with `ApproxMoney` as the precedent for pinning one when a licence requires it - though whether Unsplash/Pexels require it is marked [UNKNOWN], not asserted. Read §2 before probing any public route and §6 for what was not checked.** |
| `142-ROBOTS-FORBADE-THE-SHARE-CARD.md` | **The SEO/AIEO audit (phases 0-2, 5, 6, 8.1, 8.2, 10). ⚠️ FIRST, THE HEADLINE WAS WRONG: **nothing blocks indexing** - robots allows, **17/17 agent classes get 200** with no `X-Robots-Tag`, meta is `index, follow`, canonicals self-reference, **56/56** sitemap URLs are 200+indexable (a `noindex` control fires on 7 other routes), no template injects content client-side, and the domain IS **DNS-verified in Search Console**. The cause is age and discovery: first campaign **published 2026-10-18**, domain registered **2026-03-20**, **zero** external identity (all 7 socials `href: null`, `sameAs` absent), **Bing unverified entirely**, and **15 of 23** sitemap category URLs hold no campaigns. ⛔ **§2 robots.txt FORBADE THE SHARE CARD**: `robots.ts:3` disallowed `/api/` in all 12 UA groups while `middleware.ts:205,210` declares the og routes public *"fetched by social crawlers that hold no session"* - 26 files emit an og:image there and **0** `opengraph-image` convention routes exist. Verified 3 ways incl. an **RFC 9309 evaluator** (longest-match, 5 discriminating controls) answering DISALLOWED for Googlebot/Twitterbot/facebookexternalhit/GPTBot/OAI-SearchBot. `facebook-rescrape.ts` exists solely to ask Facebook to fetch those URLs. ⚠️ The per-platform consequence is **[UNKNOWN] and NOT claimed** - Meta's own doc says `facebookexternalhit` *"might bypass robots.txt"* and recommends allow-listing. Fixed with `PUBLIC_API_PATHS = ['/api/v1/og/']` in 11 of 12 groups (CCBot's block untouched); longest-match means nothing else under `/api/` opens. ⛔ **§3 `public/llms.txt` quoted "Standard Stripe fees only (~2.9% + 30 cents)"** - the exact claim `fee-claims.test.ts` bans, which **both its own RATE_PATTERNS match** - because that sweep says "absent from **src/**" and llms.txt is one directory outside it (the `docs/123` §4 lesson again). Removed, plus "Donors receive impact updates" against **0** `impact_updates` rows. The sweep now covers `public/*.{txt,md}` (14->18 tests). ⛔ **§4 the brand was appended TWICE** - `layout.tsx:171` templates `'%s | LastDonor'` and 7 files already ended with it, so production served `... | LastDonor.org | LastDonor` at **86 and 96 chars on the campaign and donate pages**. ⚠️ The new sweep found a **7th offender my 25-route sample missed** (`collaborate/accept`, noindex). ⚠️ THREE of my own readings were WRONG and are recorded: the homepage `<title>` is at byte **81,834** after `</head>` (React 19 streaming, not cloaking); "GSC never set up" was false (DNS TXT); and "15 of 15 campaigns unreviewed" was an artifact of guessing the JSON key - it is **6 of 15** via `target_id`. ⚠️ **docs/105 §7's "proxy is ON" is STALE** - [VERIFIED 4 ways] the apex is a Fly IP in no Cloudflare range, no `cf-ray`, grey-clouded. ⚠️ Server-log analysis is **VOID not negative**: `flyctl logs` carries no access log (control: my own probe UA absent). Read §6 for the GSC/Bing blockers and §7-§8 for what was reported-not-fixed and never checked.** |
| `143-ABOUT-WAS-IN-A-CLOSED-DROPDOWN.md` | **Closes `docs/142`'s A-025 in full and A-024 IN PART (1 of 16 orphans). ⛔ `/about` was advertised as a `SiteNavigationElement` in the Organization `@graph` and linked from NO page in server-rendered HTML. ⚠️ **CORRECTS MY OWN WORDING**: `docs/142` said 'no page links to it' - `Navbar.tsx:37-45`'s `ABOUT_ITEMS` DOES list it, but inside a Radix `DropdownMenuContent` (`:172-201`/`215-235`) and a `Sheet` mobile menu behind `useState` (`:110`), both of which mount ONLY when opened - `docs/130`'s trap (*'absent from the DOM until the row menu opens'*) on a PUBLIC page, and why `docs/104` could match 'the hidden mobile About nav link' in a Playwright DOM assertion while a crawler saw nothing. Verified 3 ways: 0 inbound across all 56 sitemap URLs (control: 7 URLs show 52-56, so the extractor finds nav links), `href="/about"` **0 times** in the homepage HTML INCLUDING the RSC payload, and 0 on `/privacy` with `/compare` at 1 as the control. Falsifier run: a repo-wide sweep finds exactly ONE UI site, that dropdown array. Fixed with one line in `Footer.tsx`'s Platform group - the footer is the only UNCONDITIONALLY server-rendered nav (`docs/106` §10a). ⛔ **The guardrail's subtlety IS the finding**: `site-navigation-is-crawlable.test.ts` reads `Footer.tsx`'s OBJECT form as evidence (it maps `LINK_GROUPS` unconditionally) but accepts only JSX `href="…"` ATTRIBUTES from `Navbar.tsx`, sliced at the first `md:hidden` and with `DropdownMenuContent` blocks tag-matched out - reading the navbar's object arrays would have found `href: '/about'` in `ABOUT_ITEMS` and gone GREEN against the broken site. Controls: the strip must remove >200 chars, `NAV.paths` must NOT contain `/about` (so only the footer can satisfy it), and `/donate` must be satisfied by the navbar main bar and absent from the footer, proving the union is not 'everything must be in the footer'. All 3 injections fire on exactly one row each, incl. the REAL production state. ⚠️ **AND A NUMBER WAS WRONG**: `docs/142` said 3 of the 15 orphaned category pages hold live campaigns; [VERIFIED] it is **2** - `military` (3 campaigns, tied for the most on the platform) and `essential-needs` (1); `first-responders` holds 0 despite `docs/90` calling it core. ⛔ **§4 A-024's OTHER 15 ORPHANS ARE NOT FIXED and are an owner decision**: `CategoryShowcase.tsx:21-30`'s `TOP_CATEGORIES` is a hand-curated EIGHT and `:77` is the ONLY UI site linking `/campaigns/category/*`, while the sitemap advertises 23 - so `military` is unreachable while two EMPTY categories (family, education) occupy grid slots. All four fixes are product calls and `docs/60` tuned that grid's mobile height budget for exactly 8 cards; §4 records them with a recommendation. ⛔ **§5 A-026, FOUND WHILE VERIFYING THIS FIX: the listing has NO CRAWLABLE PAGINATION.** The orphan count stayed 16 because `/about` left and `/campaigns/tuan-nguyen` JOINED with 0 inbound - [VERIFIED] it is active+published yet in NEITHER `/` nor `/campaigns` server HTML, because `/campaigns` server-renders **12** of **14** live campaigns and `/` renders 6. So the first page is a MOVING WINDOW and per-campaign inbound counts are NOT a stable measurement - read `docs/142`'s per-slug figures that way. Verified 3 ways that no crawler path exists: no `rel="next"`/`prev` tag, no `href` containing `page=` ("Load more" is a `<button>`), and **`?page=2` returns the SAME 12 as `?page=1`** - the parameter is not honoured server-side. ⚠️ NOT undiscoverable: all 14 are in the sitemap, so what they lack is an internal LINK (no internal signal, and a link-following AI fetcher never reaches them) - 2 of 14 today, growing with every campaign. Not fixed: a design decision alongside §4. §6 names what was NOT checked, including that Googlebot's renderer MIGHT find the dropdown link - marked [UNKNOWN] and deliberately not the basis for the fix.** |
| `144-CATEGORY-GRID-IS-DATA-DRIVEN.md` | **Closes `docs/143` §4. The homepage category grid now shows categories that HAVE campaigns, derived from the database, and the sitemap still advertises all 23 - promotion and advertisement are separate decisions. `CategoryShowcase.tsx:21-30`'s hand-curated EIGHT was the ENTIRE crawler-visible internal link graph for 23 URLs (`:77` is the only site in the repo linking `/campaigns/category/*`), and [VERIFIED from production] it had drifted: `military` (3 campaigns, tied for the MOST on the platform) and `essential-needs` (1) were linked from nowhere, while `family` (0) and `education` (0) occupied grid slots and sent every visitor to "No active campaigns right now". Nothing failed - the curation was right when written and the campaigns moved (`docs/119`/`docs/124`/`docs/116` §4's shape: a hand-written list is only as good as whoever remembered to extend it). ⛔ `CATEGORY_CARDS` is a `Record<CampaignCategory, …>` so **tsc enumerates all 23** and a 24th category fails the build; an array with a lookup would compile with a hole, which is how `military` went missing. ⛔ **The homepage caches the TALLY, not the cards** - `getHomepageData` is wrapped in `unstable_cache`, which SERIALIZES what it returns, and a card carries an icon COMPONENT; caught before shipping by reading the call site. ⚠️ The count requires `published_at IS NOT NULL` while the category PAGE filters on status alone - deliberate, and the safe direction: the count is a SUBSET of what that page lists, so the grid can under-promote but can never show a card onto an empty page (`docs/131`'s predicate). ⛔ An empty list renders NOTHING (verified: section absent, page still 200) - a real state, `docs/79` emptied `/campaigns` for a day. `MAX_SHOWCASE_CARDS = 8` and a test pins the 8 to `docs/60`'s measurement; [VERIFIED in a browser] the rebuilt grid against production's exact distribution is **640px desktop / 790px mobile, identical to the live page** - only the contents moved. 19 icon wraps added and `CategoryShowcase` migrated off `@heroicons`, so the migration ratchet drops **80 -> 79**; ⚠️ THREE marks are APPROXIMATIONS and labelled as such - the stroke-only set has no paw, no ball and no place of worship (all 324 names searched), and `docs/70` draws a mark only when the concept is ours. ⚠️ **§5.2 MY FIRST FALSIFIER RUN WAS VOID**: it reported the IDENTICAL output to the control, because `ss -lptn` returned no pid, the second `npm run start` hit `EADDRINUSE`, and the ORIGINAL process answered from fixture A's `unstable_cache` - **a server you did not actually stop answers exactly like a change that did nothing**. ⚠️ **§5.3 INJECTION 3 EXPOSED A HOLE IN MY OWN TEST**: deleting the zero filter did NOT fail the headline row, because that row passed eight live categories plus two zeros and `.slice(0, 8)` cut the zeros off - **the cap was silently standing in for the filter**; rewritten with three live categories so only the filter can satisfy it. 11 injections, all firing, sha256-verified clean restore after each.** |
| `145-CRAWLABLE-PAGINATION-ADR.md` | **Closes `docs/143` §5 (A-026) for `/campaigns`: the listing could only ever show its FIRST PAGE. It read no `page` param and its query had `.limit(PAGE_SIZE+1)` with **no `.offset()`**, so `?page=1`, `?page=2` and `?page=99` returned the IDENTICAL 12 slugs [VERIFIED live; control: `sort=newest` vs `sort=most_funded` differ by 4 through the same extractor], the only 'more' control was a `<button>`, and a static `alternates.canonical` made every URL claim to BE page 1. ⛔ **CORRECTS `docs/143` §5, which was WRONG**: it said the overflow campaigns had 'no crawler-visible internal link' - [VERIFIED by fetching all 23 category pages] all 14, INCLUDING both missing from `/campaigns`, ARE linked from their category page, and since `docs/144` every category holding a campaign is linked from the homepage, so **0** campaigns are unreachable today. The defect is LATENT and bites when one category exceeds 12 (the category page is ALSO `PAGE_SIZE=12` with no pagination) ⚠️ **CORRECTED 2026-10-31 by `docs/165`: this row used to add *'and its "View all" link returns to `/campaigns?category=X`, the same cap - the escape hatch leads back to the same wall'* - which was WRONG, and `docs/145` §6 itself never said it. That wall was `/campaigns`' own 12-cap, which docs/145 REMOVED, so the hatch works: [VERIFIED by execution] category page -> `View all` -> `rel="next"` -> `?page=2` serves the overflow. The stale claim was in THIS SUMMARY, not in the doc it summarises.** or when more than 8 categories hold campaigns (`MAX_SHOWCASE_CARDS`). ⛔ **NO new query**: the total was already computed at `:216`, so docs/87's cap of 3 holds. ⛔ `page` is deliberately NOT in `BROWSE_PARAM_KEYS` (a filter change must reset to page 1, and `/search` forwards that list); page 1 carries NO param, so `/campaigns` and `?page=1` are never two addresses for one document; and an out-of-range page is served HONESTLY, never clamped - clamping would put page 2's rows under `?page=99` and `generateMetadata` could only detect it with a FOURTH concurrent query. ⚠️ An unclamped offset also depends only on the requested page, so it is known BEFORE the queries run, which is what lets the rows query carry it. ⛔ TWO traps found by reading: `notFound()` is unsafe here because `campaigns/(index)/loading.tsx` exists (`docs/80`'s soft 404), and `nextCursor` was the CONSTANT `String(PAGE_SIZE)` - correct by coincidence while page 1 was the only page, and on page 2 it re-requests the rows already on screen, which the id dedupe then discards, so Load More would spin and append nothing. ⚠️ **§4 TWO A11Y REGRESSIONS I INTRODUCED, both caught by the E2E axe run and not by anything I wrote**: the inert Prev/Next at `text-muted-foreground/40` measured **1.72:1** against AA's 4.5:1 - and `aria-hidden` does NOT exempt contrast, which is `docs/91` word for word - and worse, `hidden sm:inline` left the links with **NO ACCESSIBLE NAME on phones** (`link-name`, Mobile Chrome only; desktop passed). ⚠️ **§5.2 the first browser run was VOID**: with `waitUntil: 'domcontentloaded'` the same URL measured differently between viewports because Next streams the listing in a later chunk - an inconsistent sample is void, not weak. ⚠️ **§5.1 one integration test was rewritten because it COULD NOT FAIL** (walking the pages twice is deterministic at 29 rows, so it would have passed with the tiebreaker deleted). 13 injections, all firing, sha256-verified restore after each. ⛔ Still open: the CATEGORY page and `/completed-campaigns` have the same ceiling and are untouched.** |
| `146-A-COUNT-THAT-DISAGREED-WITH-ITS-OWN-LINK.md` | **Reported from production: `/campaigns` showed a tab reading "Completed 1" and clicking it showed NOTHING. `archived` was a synonym for `completed` in everything that COUNTED and distinct in everything that LISTED. [VERIFIED 3 ways live] the badge carried 1, `/completed-campaigns` served 0 cards and its empty state, and `/api/v1/stats` published **`campaignsCompleted: 1` beside `peopleSupported: 0`** - two figures nine lines apart, one from `IN ('completed','archived')` and one from `= 'completed'`. [VERIFIED from production] 24 campaigns, **0 with `completed_at` set, 0 with `status='completed'`**; the single archived row is the PayHero test campaign at **KES 100.00 of a KES 1,000.00 goal** with `completed_at` NULL. ⛔ `archived` cannot mean success and that is STRUCTURAL: `ALLOWED_TRANSITIONS` permits `draft -> archived` and **BOTH delete routes implement deletion AS archiving**, so the set contains deleted drafts. ⛔ **SIX sites, not the one reported** - the badge, the listing, the PUBLIC stats API, the homepage tile, `/transparency`'s **"Campaigns Funded"** (calling a 10%-funded test campaign *funded*, on the page whose whole job is trust) and `browse-params.ts`, which told a visitor `?status=archived` was *served by* a page that has never listed it. ⚠️ **§2.2 CORRECTS A CLAIM I WROTE THIS TURN**: a code comment said *"no column records was-ever-completed"* - `completed_at` DOES, with exactly two writers; the grep behind it matched **`refundBatches.completedAt`** in a different table. Counting that column was a real alternative and is rejected in writing (it would make `/completed-campaigns` LIST closed campaigns - a product call, not a fix for a count disagreeing with its own link). ⚠️ **§5.2 THE PROBE WAS BROKEN AND READ AS A PASS**: `/Completed\s+\d+/` never matched `Active14\nCompleted1` (no space), so it reported "no tab" for the FIXED state and for the DEFECT-RESTORED state - only the paired control exposed it (`docs/135` §5 again). ⚠️ §5.1's control shows the fix's real property: restoring the defect in the shared constant makes `/completed-campaigns` list 1 too - the two ends AGREE, wrongly but consistently, because the production bug required two predicates written separately. The sweep rule was WRONG TWICE (v1 fired on the pgEnum/`NOTIFY_STATUSES`/admin maps, v2 on `completed: ['archived']` in the transition table) and TWO injections did not fire, each finding a hole: a `.where()` predicate carries no `completed:` key (added rule 2b), and `toContain('COMPLETED_STATUSES')` was satisfied by the IMPORT line. 8 injections all firing. Also: a stale test asserted `completedRequested === true` for archived and passed throughout, and the FAQ promised *"or was archived after completion"* - a set its own query excludes. ⛔ **§4.0b SITE 4 TURNED OUT TO FEED NOTHING**: `docs/51` removed `ImpactCounter` and left its query, so [VERIFIED - `data` is read in exactly 3 places and the function has ONE caller] `featuredCampaign`, `totalDonors`, `campaignsCompleted` and `peopleSupported` were computed, cached and DISCARDED - **three of the homepage's six queries**, one a `COUNT(DISTINCT donor_email)` scan, in the file whose own comment records that its fan-out was already a `docs/87` problem. Deleted, not pointed at the constant, and the site list SHRANK rather than gaining an exemption. Proven behaviour-preserving by a paired render: 6 cards, 1 category card, innerText 3,813 chars, identical both ways. ⚠️ That render was VOID TWICE and both reads looked like a broken homepage - the integration suite had truncated the fixture, then `unstable_cache` kept serving the empty result (`docs/144` §5.2 again). ⛔ **§9 THE DEPLOY FAILED TWICE BEFORE IT LANDED, and not because of the change**: `no capacity available in arn` creating the `release_command` machine (`fly.toml` runs migrations on release). [VERIFIED] an aborted release leaves production untouched - v128 stayed live and healthy through both - and a retry needs NO rebuild (`fly deploy --image <pushed tag>` skips the six minutes and keeps the DB URL off the argv). Landed as v131. ⚠️ A THIRD broken probe: a verification control reported `/campaigns` serving 0 cards, because `grep -c 'href="/campaigns/'` nested inside `"$( … )"` had its pattern's own quote close the outer string. ✅ §9.2 `docs/145` reached production for the first time in the same image and is verified live (12 + 2 campaigns, 0 overlap, rel next/prev, per-page canonicals, `?page=99` honest) - with ⛔ ONE finding against it, reported not fixed: an out-of-range page is served `index, follow` with a self-canonical, and fixing it properly needs the fourth concurrent query `docs/145` declined. ✅ §9.3 `docs/144` verified live too: all 8 promoted categories hold campaigns (14 in total), the 2 de-promoted ones hold 0. ⚠️ **§9.1a THE RELEASE-COMMAND MACHINE FAILED 4 OF 6 LAUNCH ATTEMPTS ACROSS TWO DEPLOYS** (`no capacity available in arn`); v132/v133 failed, **v134 complete**, and `fly machine list` showed ONE machine throughout, so nothing of ours held the capacity. ⛔ **§9.1b A PRE-EXISTING FINDING, reported not fixed**: `/donate` serves *"not accepting donations"* with no form, which reads exactly like the empty-prerender symptom CLAUDE.md warns about and is NOT - [VERIFIED] `GENERAL_FUND_CAMPAIGN_ID` matches **0 rows in production**, so the general fund campaign has never existed and `docs/42`'s fail-closed branch is correct. I had no pre-deploy baseline for that page (the `docs/119` lesson I had just quoted) and settled it from the database instead, which is the stronger method. Creating that row is a production write on a money path - owner's call.** |
| `147-GENERAL-FUND-ON-THE-WORKING-RAIL.md` | **Owner decision (option B of docs/146 §9.1b): the general fund collects over M-Pesa, and CTAs for it across the pages. ⛔ A ROW ALONE COULD NOT WORK: `/donate:167` hardcoded the STRIPE form and `:153` said *"processed in U.S. dollars by Stripe"*, while [VERIFIED by live probe] `create-checkout` answers **503** for a real campaign (the `StripeAuthenticationError`-only branch) and **400 WRONG_PAYMENT_RAIL** for any non-Stripe currency - so a USD fund showed a form that 503s and a KES fund showed a DOLLAR form for a shilling campaign. ⛔ **THE DECISION: ELIGIBILITY AND LISTING ARE DIFFERENT QUESTIONS.** `payhero/initiate:99-119` collects only for `active`/`last_donor_zone`, so the fund MUST hold a listed status - and [VERIFIED] 9 of the 17 files selecting active campaigns are LISTINGS that would have shown the platform's own fund as a family's appeal: the homepage grid and category tally, `/campaigns` **and its "Active N" count**, the category page, the listing API (what Load more calls), search, the blog link graph, similar-campaigns, the newsletter's FEATURED campaign - plus `sitemap.ts`, which filters on STATUS ALONE and would have submitted a URL that 404s (`docs/131`). One predicate now: `listedCampaignFilter()` in `src/db/public-campaigns.ts`. A per-site `ne(id,…)` was REJECTED as the shape broken four times before (docs/119/124/144/146). ⚠️ A falsifier HELD: `similar-campaigns.ts:60` already excluded the fund via `fully_verified` - by coincidence of the trust rule, not by a listing decision - so it was converted anyway. ⛔ FOUR defects found doing it: `MpesaDonationForm:261,290` hand-wrote `/campaigns/${slug}` (docs/118), which for a fund with NO public page is a **404 handed to a donor the instant their money leaves their phone** - and its test asserted NEITHER link; a THIRD such literal at `donate/client.tsx:160`; the rail sentence was PROSE (docs/136 §7's class), now derived through a `Record<'stripe'|'payhero',string>`; and `generalFundIsDonatable()` returned a BOOLEAN, which cannot choose a rail. ⚠️ **MY OWN RULE WAS TOO WEAK TWICE, each proven by an injection that did not fire**: v1 asked whether the file `includes('listedCampaignFilter')` and the leftover IMPORT satisfied it (docs/146 §6.1's hole, one day later, in my own new test); v2 asked whether it CALLS it, and `campaigns/(index)` calls it TWICE so regressing one stayed green. Rule 1 is now ABSOLUTE. A FOURTH broken probe: `input[name="phone"]` reported 0 M-Pesa fields on a page with one (`id="mpesa-phone"`). ✅ Verified in a browser PAIRED against a KES fund at the real hardcoded id, with the fixture's raised bumped so the homepage arm could actually discriminate: fund card on the homepage 1->0, on `/campaigns` 1->0, the header count **15->14**, sitemap 0 (14 fixture URLs as the control), search `?q=general` 0 campaigns (`?q=urgent` 6 as the control), `input#mpesa-phone` present with no card element. 7 injections all firing. ⛔ **TWO LIMITS, NEITHER FIXED**: §6.1 the fund stops collecting at **KES 50,000** (`unverifiedCapMinor`, and there is no organiser whose ID could be checked) - I did NOT write `verification_status`, whose writers are enumerated on purpose (docs/106/108); §6.2 a KES fund is M-Pesa only while `layout.tsx:29` still claims `areaServed: United States` (docs/82's parked tension, now behind four CTAs instead of one). ✅ **LIVE as v140 2026-10-29**: the exclusions shipped FIRST (confirmed serving) and only then was the row inserted, so the fund was never listed for a minute. Row read back: `active`/`KES`/`goal 10,000,000` (= `minGoalMinor`, KES 100,000)/`published_at NULL`/`unverified`. ✅ **AND IT HAS TAKEN REAL MONEY** (§11, 2026-10-29): KES 50, M-Pesa receipt `UJTJGBVDLI`, verified SEVEN ways incl. PayHero's own ledger showing the collection under our `LD-` namespace with its paired `-8.9` fee (17.8% absorbed at the floor), and the donor receipt DELIVERED - so `backTo=null` and a KES receipt both ran against a real payment for the first time. ⛔ **IT TOOK THREE ATTEMPTS**: two FAILED first (KES 100, then KES 50) with NO prompt reaching the handset, and [VERIFIED four ways] neither charged anything - the cleanest being that **no `service_charge` row exists for either**, while all 15 successful collections on the account that morning carry a paired fee debit. ⚠️ **The CAUSE is [UNKNOWN] and the experiment CONFOUNDED** (§11.4): the float was topped up AND the phone became attended between attempts 2 and 3, and both candidates have counter-evidence - the other company collected 15 times at balances AT OR BELOW the ones ours failed at, while an unanswered prompt expires in ~60s rather than 8.6s. An earlier draft asserting "the float is ruled out" was wrong and is corrected there. ⛔ **§11.3 THE FEE FLOAT IS AN UNMONITORED SINGLE POINT OF FAILURE**: 2,239 on 2026-10-21 -> **182.9** observed today, drained 159.6 in 2h53m by the OTHER company's 15 collections on the SHARED wallet; at zero LastDonor cannot collect at all, and because **PayHero reports NO failure reason** (§11.2, proven by execution - a failure body has no reason/description/result-code field, and the SUCCESS control returns two EXTRA keys) the symptom is indistinguishable from today's two. Nothing in the codebase reads `getWalletBalance`. Recommended NOT built: the threshold is a business call on a wallet shared with BETWOIN. ⚠️ `wallet_status` reads `PENDING` even on successful collections, so it is not a health signal; and `CheckoutRequestID` is `""` on the SUCCESS too, so its emptiness marks nothing. ⚠️ §11.5 a probe reported `settled at 13s` off the page's OWN FAQ copy ("Monthly donations can be **cancelled**") TWICE, closing the browser mid-payment - which is why every outcome in §11 is read from the database and from PayHero and never from the page. The four pre-push probes remain the record of what was known before any phone rang: an invalid phone gives 400 on `phone` (so campaign, currency, gateway, amount AND cap all cleared - that same probe answered **404** 20 minutes earlier), KES 60,000 gives **409 CAP_EXCEEDED naming Ksh 50,000.00**, and the two CONTROLS discriminate - a USD campaign on the M-Pesa route and the fund on the CARD route each answer WRONG_PAYMENT_RAIL, the latter being the whole reason `/donate` had to stop rendering the card form. Exclusions live: 0 fund cards on page 1, page 2 or the homepage, 12+2=14 campaigns unchanged from baseline, search 0, listing API 0, sitemap 0. `/campaigns/lastdonor-general-fund` **404s** (published_at NULL) with a real campaign 200 as the control, and its share card is **200 image/jpeg 38KB** - `probeHeroSrc` handled the webp hero rather than docs/112's 502. ⚠️ **`/donate` took 5 MINUTES to change**: five reads answered `HIT` on the pre-insert body, then one `STALE`, then `HIT` with the form - `revalidate` is 300, so **a single read after a data change on that page proves nothing** (docs/119's rule met exactly). ⚠️ SEVEN release attempts failed across the day's three deploys - `no capacity available in arn` six times and **`insufficient memory available to fulfill request`** once, a second wording for the same thing; the retry loop now matches both.** |
| `148-REVIEW-RETRACTION-AND-GEOGRAPHY-CLAIMS.md` | **PART A: the SIX live campaigns nobody had approved are retracted to `under_review` with `published_at=NULL` (owner decision, option 1 of docs/116 §8.5). ⛔ CORRECTS docs/116 §8.5, which says FIVE - there were six, and the sixth (`help-john-recover-after-a-car-accident`) is a DIFFERENT root cause: `campaign.submitted → published_at` is **+95 seconds** with no publication event, matching docs/120 §2's own measurement to the second, while the five pipeline ones carry a **−3 to −4 MILLISECOND** signature (one statement, `publishedAt: new Date()` evaluated just before the DB default). ⚠️ So docs/116 §8's premise `published_at = created_at` is LITERALLY FALSE and a query asserting equality finds nothing. CONTROL: an approved campaign is **+3 days 23:22:22**. [VERIFIED five ways incl. two falsifiers that did NOT falsify - a `LIKE` over `details::text` for the ids (docs/142's guessed-key trap) found only `campaign.auto_drafted`/`campaign.submitted`/collaborator events, and zero `%status%` rows]. ⚠️ My own first aggregate said `have_published_audit=14` and read as a CLEAN BILL - it counted `DISTINCT target_id` across ALL campaigns, so it **could not have failed**. ⛔ `published_at=NULL` is not optional (docs/131's page predicate), and `active -> under_review` is ABSENT from `ALLOWED_TRANSITIONS` so the admin route could not do it. **The invariant now holds: `published_live=8, approved_by_person=8`**, and `/campaigns` reads "8 active campaigns · Each one reviewed before going live" - true for the first time. Rollback: `_review_gate_backup_20261029`. ⚠️ §A.4 an UNEXPLAINED transient 404 on TWO APPROVED campaigns, NOT reproduced (12/12 and 8/8 all 200 in two bursts, one on deliberately expired entries) - docs/43's rule is that an unresolved lookup is 5xx and NEVER 404, so it is recorded open. **PART B: ⛔ `areaServed` was REMOVED, not relocated** - it said `United States` while [VERIFIED by live POST, with the M-Pesa route's `WRONG_PAYMENT_RAIL` as the discriminating control] `create-checkout` answers **503** for every USD campaign, i.e. it asserted service in the one country where NOBODY CAN GIVE. Listing six regions = six claims no gateway reaches; listing Kenya alone says we do NOT serve the rest. **Absent asserts nothing** - docs/76's `sameAs` precedent verbatim. The regional emphasis (Africa, Asia, South America) went into `description`, which is positioning, not coverage. Also three single-currency claims fixed, the `$5.00`/`$100,000.00` bounds now DERIVED from `CURRENCIES`, and both rails named on `refund-policy` (permitted: it is in `PROCESSOR_NAME_ALLOWED`). ⚠️ §B.3 the sweep found a FIFTH instance that is NOT a defect - `createIntentSchema`'s USD literals are deliberate per its own comment, and the premise VERIFIED (two importers, both Stripe; and the parse at `:31` really does precede the currency guard at `:124`, so an API-only KES request below 500 minor is refused NAMING DOLLARS). Exempted WITH A TRIPWIRE on its premise. ⚠️ §B.4 TWO holes in my own new test, both found by injection: the anti-vacuity control asserted `/description:/` over the WHOLE FILE where `metadata` and `openGraph` each carry one, so renaming the Organization's key satisfied it (row 8 DID NOT FIRE); and the tripwire matched the bare NAME, reporting two files that only mention it in a COMMENT. ✅ **§B.5 TWO OF THE THREE COMPANY FACTS SETTLED by the owner 2026-10-29**: `foundingDate` and `llms.txt`'s `- Founded:` are now **`2026`** (they said **2024** on a domain [VERIFIED by `.org` RDAP] registered **2026-03-20** - a founding date two years before the domain existed, in two surfaces crawlers republish and no human reads); a BARE YEAR deliberately, because `2026-03-20` would publish the DOMAIN's registration as the COMPANY's founding. And `- Jurisdiction: United States` is REMOVED from `llms.txt` - [VERIFIED] the ONLY jurisdiction claim in the product, `/terms` has no governing-law clause at all, so there was no second jurisdiction to relocate it to. Guarded by `src/app/company-claims.test.ts` (7 tests), whose rules are NOT about the year: two surfaces asserting one fact must AGREE (they drifted together, so nothing would have caught them drifting apart), a founding year may not predate the domain registration (a FLOOR not a pin, so the owner can correct it without touching the rule), no jurisdiction claim while `/terms` establishes none (DERIVED both ends, relaxes on its own - docs/127's shape), and no United Kingdom claim in either surface, because a PLANNED registration is not a fact and the intention being written down is exactly when somebody adds it to a page. All 9 injections fire incl. row 1 (the real production state) and **row 9, the premise tripwire** - giving `/terms` a governing law fails the premise assertion so somebody re-reads the decision. ⛔ **STILL OPEN, OWNER-ONLY: the published "United States" postal address** in the footer AND `/privacy` - a country with no street, untouched because the owner did not answer it.** |
| `149-CARD-GOAL-IN-THE-READERS-CURRENCY.md` | **Owner decision: wire the EXISTING display-FX layer into the surfaces a visitor browses. ⛔ `docs/102` built the whole thing - `convertMinor`, `ApproxMoney`, `LocalAmount`, a daily cron, a 48h staleness REFUSAL, licence attribution and an import allowlist - and `docs/104` fixed its reader bug in a real browser, and then it was wired to **EXACTLY ONE FIGURE** (the goal on `campaigns/[slug]:639`). Every card a visitor browses carried NO local equivalent, so a Kenyan reading a dollar appeal could not size it on a platform whose only working rail is M-Pesa. ⚠️ **A comment in that file said the task was impossible** - *"this codebase has no viewer-locale detection. When one exists, this is where it goes"* - sitting directly above `<LocalAmount>`, the component that does it. ⛔ **A PROP, not a server-rendered node**: `CampaignGrid` builds cards IN THE BROWSER after Load more (`docs/145`), so a server-rendered figure would have converted page 1 and silently not page 2 - the exact `docs/115` shape. [VERIFIED in a browser: 12->14 cards, 12->14 conversions.] The GOAL not the raised figure, because every live campaign has `raised_amount=0`. The homepage reads it INSIDE `unstable_cache` (300s) - `docs/144` forbids caching a FUNCTION (an icon component), and an `FxSnapshot` is plain JSON ([VERIFIED] 2,769 bytes, 151 rates); `/campaigns` is dynamic so its read is per-request. ⚠️ **SEQUENTIAL, and PROVEN not read**: the existing page states the `docs/87` constraint in a COMMENT; injection 7b moved the homepage read into its `Promise.all` and the fanout ratchet FAILED, so "a 4th concurrent is illegal" is now verified by execution. ⚠️ **§5.1 MY OWN RULE MATCHED BOTH THE FIXED AND BROKEN VERSION**: row 1 renamed `<LocalAmount` to `<LocalAmountXX` - the production state in effect - and DID NOT FIRE, because `/<LocalAmount/` still matches as a SUBSTRING. Gate 4's named trap verbatim; now `/<LocalAmount\b/` with both the faithful deletion and the substring trap as separate rows. All 11 injections fire. ✅ **PAIRED browser verification** (`docs/104`'s lesson - a missing rate renders as nothing, so one arm proves nothing): Nairobi 12 cards -> 12 "about Ksh" and 6 -> 6 on the homepage; **New York 0 and 0**, because `LocalAmount:80-91` refuses a same-currency conversion; 0 dangling "Goal is" (the `docs/107` §8.2 class - `label` is a prop INSIDE the component). ⚠️ §5.4 mobile cost measured as a PAIR from one build: **+52px per card, +624px over 12**, 0px horizontal overflow (`scrollWidth-clientWidth` with `isMobile:false`, per `docs/128` §5). 32 of those 52px are the ATTRIBUTION on every card; `hideAttribution` exists, NO call site uses it, and it would pass the ratchet - **deliberately NOT used**, because attribution is a LICENCE term and suppressing it on the busiest surfaces is the erosion the pin prevents. Owner's call, recorded in §5.4. ⚠️ A run-together `"649,162at the"` in `innerText` is a LINE-WRAP ARTIFACT, not a visual defect (`figTop=490`, `attrTop=506`, `sameLine:false`) - nearly reported as one. ⛔ DELIBERATELY EXCLUDED with reasons: the CHARGE amounts in both donation forms (an approximate figure beside the exact sum leaving someone's phone is `docs/42`'s family and needs its own decision), `DonorFeed`, `/transparency` (per-currency totals that must never be summed), the sidebar and sticky bar. ✅ `ProgressBar` needed nothing - it renders no money at all.** |
| `150-FLOAT-ALERT-AND-A-COUNTRY-WITH-NO-STREET.md` | **⚠️ CORRECTS `docs/147` §11.3 AND MY OWN REPORT: the float check ALREADY EXISTED.** `health/route.ts:111` has read `getWalletBalance` for weeks with a threshold of `LOW_FLOAT_COLLECTIONS = 25` (= **KES 222.50** at the measured flat KES 8.9); I claimed twice that nothing read it, repeating `docs/147` without running one grep. So this was never "build monitoring" - the verdict reached only whoever fetched the endpoint plus a `console.error`, and [VERIFIED] `fly.toml:289` points Fly's own probe at `/api/v1/live`, so **nothing escalated**. Owner raised the line to **KES 500** and asked for an email. ⛔ ONE PREDICATE, not a second threshold: the fee, the line and the verdict moved to `src/lib/payhero-float.ts`, read by BOTH the health route and the new hourly `cron/payhero-float` (`docs/146`'s rule; `docs/138` found a third hand-written cron list for want of it). The threshold is stored in KES - the unit the decision was made in - and the collection count is DERIVED. ⛔ **THE UNIT IS THE 100x TRAP**: `available_balance` is a MAJOR-unit decimal (`2027.6` = KES 2,027.60) while every amount COLUMN here is minor units, so a `* 100` would move the alert to a hundredth of the balance and it would never fire - guarded by arithmetic (`450` low, `45_000` not) plus a text rule, and the email converts through `majorToMinor` per `docs/118` §10. ⛔ **THE CADENCE IS DERIVED**: cooldown (6h) MUST be less than threshold / drain rate (~9h at the one measured ~55 KES/hour), or the first alert is the only one; the check is hourly so the COOLDOWN governs volume, not the cadence. ⛔ **AMENDED 2026-11-03: that invariant was NECESSARY AND NOT SUFFICIENT, and the gap took the alert out in production.** A second invariant was missing - **the cooldown's anchor must be an event that happens ONLY when an email is sent**. It read `severity IN ('warning','error')` while the job writes a row EVERY run, so each hourly low run re-stamped the 6h window before the previous stamp expired: [VERIFIED] **20 alert-severity runs produced ONE email**, 18 carrying `"already recorded within 6h"`, while the balance fell **496.8 -> 372.0 KES** over nine hours. Given an observation-anchored cooldown, "cadence shorter than cooldown" INVERTS from a feature into total suppression. Now anchored on delivery (`(details->'emailed') > to_jsonb(0)`, jsonb-to-jsonb so a missing value reads NULL rather than raising; verified across all 124 production rows, and the emitted SQL read from a statement log per `docs/130` shows the column comes out QUALIFIED). ⚠️ **TWO tests held it in place** (`docs/109`'s shape, third time): one asserted a failed reading DOES start the cooldown and called it a trade-off, and `payhero-float.test.ts` asserted `1 < 6` AS THE DESIRED PROPERTY - correct derivations from a false premise about what the cooldown reads. ⚠️ EMAIL ONLY and that is a decision - every `NotificationType` value is campaign, donor or verification shaped, and a new pgEnum value means a migration on a live money database; `sendEmailOnly` now RETURNS whether Resend accepted it, because `emailed: 2` when both sends failed would be false in the one row somebody checks. Writes a row EVERY run (`docs/123`, and `docs/136` §10 measured the cost of the opposite at 22 rows per 288 dispatches) - also because nobody has ever had the float's history: 2,239 -> 182.9 -> 2,027.6, all three known only from hand probes. ~~`severity` is load-bearing: the cooldown reads it, so a healthy `info` run cannot mute an alert.~~ **FALSE since the amendment above** - the cooldown no longer reads `severity` at all; the row still carries one for an operator to scan, but it anchors nothing. 14 unit + **12 integration tests against real Postgres** (the cooldown is SQL, and `docs/124` §5.1: a mock cannot prove a query), **14/14 injections fire**. ⛔ The existing ratchets caught THREE things I got wrong: the lock was never released, a SECOND release path the text rule could not see (an early return holding the lock), and three separate registries that each failed until named. **PART B**: the footer and `/privacy` published `LastDonor.org / United States / <email>` - a country with no street, the last `United States` claim in user-facing copy after `docs/148`, sitting one sentence below `/privacy`'s own admission that there is nothing to publish. Removed (owner). ⛔ NOT the CAN-SPAM address - that is `MAILING_POSTAL_ADDRESS`, read only by `email-shell.ts:222`, still unset, still open. The guard DERIVES its country names from `docs/103`'s 254 ISO codes via `Intl.DisplayNames` and AUTO-RELAXES once a street line (any digit) is present; 8/8 rows behave, including a DIFFERENT country firing and a real address PASSING. |
| `151-DONOR-ON-A-PHONE.md` | **The donor's own path at 390px in Nairobi's timezone - the donor this platform actually has, since M-Pesa is the only rail that has taken money. Nobody had walked it: `docs/141` was desktop. ✅ The surface is SOUND where it was measured - **0px horizontal overflow on all five routes**, so `docs/128` §5's admin-table finding does not extend here, and the donation form has **no tap target under 24px at all** (308x56 pay, 308x50 inputs). `docs/149`'s conversion renders at phone width and the figure moved overnight (649,162 -> 649,450), so the daily FX refresh works. ⛔ **THE FINDING: the pay button names the donor's amount back to them and refuses.** Driven one input at a time: amount chosen -> "Send M-Pesa request for Ksh 100.00" DISABLED; + phone -> still DISABLED; + email -> ENABLED. At the middle step it reads ready and does nothing, with no message naming what is missing - `canSubmit` (`:109-110`) demands `donorEmail.includes('@')`. And the markup said the OPPOSITE of the design: all three inputs `required=false` with no `aria-required`, while the field directly above reads **"Your name (optional)"** - so the visual contrast carried the information and the accessibility tree contradicted it. ⛔ The **footer newsletter email on the same page is `required=true`**, so the attribute is this codebase's convention and its absence here was an oversight. Fixed with TWO ATTRIBUTES and ⚠️ it changes no behaviour and no pixel, which is what makes it the whole fix: [VERIFIED] there is **no `<form>` element** in the component and the button is `type="button"`, so native validation never runs, and **no `:invalid`/`:required` rule exists** in any stylesheet. The rule DERIVES both ends - it reads the submit predicate, maps each input to its `value={…}` binding, and requires exactly those; ⛔ the optional name field is the ANTI-VACUITY CONTROL (marking every input would otherwise satisfy it), plus a TRIPWIRE that fires if anyone wraps the fields in a `<form>`. 8/8 injections behave, incl. the production state and a must-PASS comment-only row. ⚠️ **TWO of my own readings were WRONG and are recorded**: a suspected unnamed 16x16 input is the "Give anonymously" checkbox WRAPPED IN A LABEL (refuted), and a probe took **the last wide button on the page** and read the **footer newsletter's "Subscribe"**, reporting `disabled=false` as the pay button - `docs/135` §5 for the third time; the replacement pins the button by its own two labels. ⛔ Reported NOT fixed: `DonationForm` (Stripe) has the same gap and its own comment at `:940` says the email is required, but its button gates on AMOUNT ONLY so the shape differs and that rail 503s anyway; `/donate` carries **2,218px of chrome below the pay button** (2.6 screens); and the stock-photo question of `docs/141` §5 is now VISIBLE - the "Danielle Sutton" card shows a male doctor with a stethoscope. §7 lists what was not checked, including that no screen reader was run and the pay button was never pressed.** |
| `152-REFUND-POLICY-NAMED-THE-WRONG-RAIL.md` | **Continues `docs/151` onto the donor's NEXT screen. ⛔ `/refund-policy` told every donor *"the refund is submitted through Stripe and may take 5 to 10 business days to appear on the original payment method"* - one return path, named for a rail that has never refunded anybody here. [VERIFIED 3 ways, each able to give the other answer]: the refund route branches on `provider !== 'stripe'`, calls **NO gateway** on that branch and answers `manualRefundRequired: true` ("the money must be returned to the donor manually"), with the route's own `docs/122` comment saying the Stripe wording *"would be false here"*; production holds **3 donations, all `payhero`/KES, ZERO Stripe ever** (`docs/125`: Stripe collects from nobody, so it has refunded nobody); and production served the sentence verbatim. ⚠️ **The file CONTRADICTED ITSELF**: `:91-92` already said *"Card payments are processed by Stripe, and M-Pesa payments by PayHero"* - `docs/148` §B's own correction - and the sweep that fixed it did not reach the refund paragraph 50 lines down. `docs/109`'s lesson verbatim, second time live. ⚠️ **Why no rule caught it**: `PROCESSOR_NAME_ALLOWED` exempts this page from `fee-claims.test.ts` (correctly - naming a sub-processor on a policy page is a compliance disclosure), and the exemption says a processor MAY be named; **nothing said the one named had to be the right one**. An allowlist entry is a hole, and what falls through it is not always what the exemption was for. ⚠️ **MY FIRST SUSPICION WAS WRONG**: I thought the donate form's *"or fails verification after you give"* was unsubstantiated - `:111` carries it verbatim, and my grep missed it because that bullet says neither *refund* nor *money back*. ⚠️ **A SECOND refuted**: the bulk cancel path does NOT carry `docs/122` §2's defect - a PayHero refund is marked `failed`, `applyRefundInTx` is SKIPPED (`if (result.status !== 'completed') continue`), the batch reports `partial_failure` and the admin gets a non-zero failed count, so the ledger is not corrected and the donor is correctly not told. ⚠️ **A THIRD held and set the fix's shape**: `:169`'s Stripe-only dispute paragraph is CORRECT (*"If a dispute is opened through a bank or card issuer"*) - a chargeback is a card-network mechanism and M-Pesa has none - so the rule is SECTION-scoped and a control pins that paragraph, because a page-wide rule's obvious fix would be to name PayHero in a paragraph about card chargebacks. ⛔ No turnaround is quoted for the hand-settled return (`docs/78`; `docs/116` §5: do not substitute another number). 6 rules deriving the gateway set from `CURRENCIES` and the prose per `<section>`; ⚠️ rule 4 (the two sections must AGREE) is what catches naming NEITHER rail, which rule 3 passes by design. ⚠️ **The slicer COLLAPSES whitespace and that is load-bearing** - my first rule 5 matched the literal `bank or card issuer`, which JSX stores with a newline inside it, so it could never fire. ⚠️ **Row 6 first read "DID NOT FIRE" and that was MY ANCHOR**: a flat search string against JSX-wrapped prose changed nothing, and **an injection that does not apply reports exactly like a rule with a hole in it** (`docs/134`) - the harness now refuses to score a row whose file sha did not change. 9/9 rows behave. ⛔ Reported not fixed: nothing OBLIGES an admin to process the M-Pesa refunds a cancellation leaves `failed`, so a donor can stay untold (latent: 0 cancellations, 0 refunds ever). **§4a THE SWEEP, done in the same pass because the siblings share the exemption: THREE MORE surfaces credited Stripe with all collection** - `/terms` (*"**All** donations are processed by Stripe"*), `/fund-release-policy` (*"Stripe processes donations and handles card, wallet, subscription…"*) and `/privacy` (*"handled **entirely** by Stripe"*), all three confirmed served live. ⚠️ **And four Stripe-only mentions are CORRECT and must not be touched** - [VERIFIED] `createTransfer` has exactly ONE caller on `@/lib/stripe-connect` and `withdraw/route.ts:223` refuses any currency but `PLATFORM_PAYOUT_CURRENCY`, so **Stripe really is the only way money LEAVES; collection and payout are different questions and only one has two answers**. ⛔ `/terms` also carried a FOURTH single-currency bounds claim (`$5.00`/`$100,000.00 USD`) while `/refund-policy` already derived the same fact from `CURRENCIES` - two policy pages disagreeing about one number, `docs/148` §B's shape again; now derived. ⛔ **`/privacy` disclosed a company that receives NOTHING and omitted two facts**: it listed *"Vercel: For application hosting"* ([VERIFIED 3 ways] production answers `server: Fly/…`, `via: 2 fly.io`, `fly-request-id` with no Vercel header; `fly.toml` is the target while `vercel.json` is inert per `docs/65`; the codebase's own comments say `VERCEL_ENV` is UNSET on Fly) while omitting **PayHero**, which receives every donor's phone number - **disclosing a recipient that receives nothing is as wrong as omitting one that does, and it did both at once**; and its "what we collect" list omitted the stored phone number itself ([VERIFIED] `phone_e164` and `msisdn_sent` are both `.notNull()`, production holds 5 rows carrying both since 2026-10-21). `src/app/collection-rails.test.ts` sweeps every public page/component (admin+dashboard excluded per `docs/110` §4) matching a COLLECTION PHRASE, never a processor name, so the payout and dispute copy is invisible to it. ⚠️ **The qualifier must PRECEDE the claim**: *"Stripe processes donations and handles **card**, wallet…"* contains *card* TRAILING, so an anywhere-in-the-sentence test passes the live defect - a real hole in the first draft. ⚠️ **A heading is not a sentence and an inline tag is not a boundary**: `<h2>Payment Processing</h2>` carries no full stop and merged with the bullet below, so the first run reported CORRECT copy as a defect - but stopping at every tag would split `<strong>Stripe:</strong> For card payment processing` into a claim naming nobody, which is the exact line that was wrong; only BLOCK closers terminate. ⚠️ **Row 5 exposed a hole in my own rule WITH the mutation applied**: "names every gateway" was tested against the WHOLE PAGE, so deleting the PayHero recipient did not fire - the name survived in the security paragraph. **A page that mentions a processor in passing has not disclosed it as a recipient.** 10 injections all behaving, each asserting its anchor matched exactly once before being scored. ⛔ **§4b A DEFECT I INTRODUCED IN THE SAME TURN, caught by LOOKING at a screenshot**: `consentRecord` stamps `TERMS_VERSION` onto every campaign submission, so it is the platform's answer to *which document this organiser agreed to* - and `docs/113` §10.2 had written *"bump `TERMS_VERSION` in the same commit that edits `/terms`; nothing enforces it, and a stale value attests to the wrong document"*. **I edited `/terms` and did not bump it, in the turn I read that warning.** There were already TWO answers: the constant said `2026-10-25` while the page's own line said **April 1, 2026**, six months stale, and the visible half was the wrong one. **A human step that is only written down is a step that gets skipped.** `/terms` now RENDERS `termsVersionLabel()` so the page can never be the stale half. ⚠️ **The UTC trap is pinned because the naive one-liner has it**: `new Date('2026-10-30')` is UTC midnight, so `toLocaleDateString` in a negative offset renders **October 29** - a terms page claiming a date earlier than the record attests to (injection row 6 reproduces it). ⛔ The rule CANNOT tell whether somebody bumped the constant when they should have (that needs git history, and such a rule fires on every unrelated commit); it stops the PAGE being a second drifting answer. ⚠️ `campaign-rules` and `campaign-verification-policy` still read April 27 2026 and are deliberately untouched - they were not edited, and re-dating a policy nobody changed is the same false statement in the other direction. 7 injections all behaving. ⛔ Reported not fixed: the REST of the sharing list is unaudited - Cloudflare, Sentry, Didit (receives government ID), Africa's Talking and OpenRouter are all absent, and a legal disclosure list is an owner decision, not an audit's to rewrite; and no retention period is stated for the stored phone (the `docs/140` PART B shape).** |
| `153-THE-WIZARD-REFUSED-WITHOUT-SAYING-SO.md` | **The ORGANISER on a phone (390px, Nairobi) - the other half of `docs/151`'s donor. The wizard had only ever been benchmarked at DESKTOP (`docs/75`-`77`). ⛔ **THE FINDING: both navigation gates refuse silently.** `goNext()` and `handlePreviewLaunch()` are each `if (!validateStep(…)) return;` - a bare return - and `validateStep` ends at `setErrors`, which renders each message beside its own field with nothing moving the person to it, while the action bar is PINNED to the viewport bottom so the person is always at the page end when they press. [VERIFIED 3 ways] source; execution (review screen **2,093px** vs an **844px** viewport: pressing *Preview & submit* with no photo rendered *"A campaign photo is required"* at **y=386** while the visible band was **1249..2093** - **863px above the top of the screen** - with no toast, no scroll and `modal opened? 0`); and the screenshot, indistinguishable from the one before. CONTROL: the same press on screen 1 (1,380px) puts its message at y=197, `inViewport: true`. ⚠️ **The wizard INVITES it**: screen 3 offers **"Skip for now"** and `validateStep(2)`'s own comment says *"no required fields; photo is validated at Review"* - so the product tells the organiser to skip the photo, then three screens later refuses because they did. Fixed at the ONE function both gates pass through (wiring the callers would be two chances to forget): `FieldError` gives every message an id, a `data-field-error` marker and **`role="alert"`** (17 sites, each keeping its own className so no pixel moves), and `revealFirstError` scrolls the topmost marked message to centre and focuses its control, after TWO `requestAnimationFrame`s because React has not rendered when `setErrors` returns. [VERIFIED after] `scrollY 1213 -> 0`, `inViewport: true`. ⚠️ **FOUR suspicions REFUTED first** - (1) the goal-bounds divergence was measured against **the wrong schema**: the per-currency bounds are the ADMIN route's, while the wizard posts to `createUserCampaignSchema`, whose flat minor-unit range matches the wizard's major-unit range EXACTLY and is documented as deliberate; (2) the two `<h1>` are a hidden responsive duplicate; (3) the sub-24px tap targets ALL pass WCAG 2.2 2.5.8's **spacing** exception, and `/donate` reports the same list, so size alone was never a finding; (4) the 536px FAQ on all six screens is a recorded decision that was already measured and collapsed. ⚠️ **THE RULE WAS WRONG FOUR TIMES, each caught by an injection refusing to fire**: a 700-char slice ran past the end of `FieldError` into `revealFirstError` so the NEXT FUNCTION satisfied it; a count of `marked < reds` can never fail (the marker appears ~3 times however many elements wear it); a tag match then flagged `FieldError`'s own `<p>`, the one place the marker belongs; and `[^>]*` **stops at the first `>`, which JSX routinely has inside `onClick={() => …}`**. What survives is a COUNT - the marker may appear exactly twice - which none of the four failures can defeat. 8 injections all behaving. ⚠️ **Probe failures that each read as a result**: the first error probe selected `[role="alert"], .text-destructive, [id$="-error"]` and the messages are `text-red-500` with no id or role, so it reported `errors: []` for the subject AND the control; and `pkill -f "next start"` killed its own shell (`docs/139` §11), leaving the OLD server on port 3100 serving the OLD build's HTML against a rebuilt `.next` - a `ChunkLoadError` and an error boundary that looked exactly like my change breaking the wizard (`docs/144` §5.2). ⛔ Reported not fixed: **the currency selector defaults to USD for an organiser in Nairobi** - `docs/103`'s `detectLocale` already exists and `docs/149` already uses it, but a campaign's currency is immutable once money arrives (`docs/92`), so the default is a product call and `docs/118` §10.6 records the adjacent question as owner-only.** |
| `154-A-PIXEL-NOBODY-COULD-SEE.md` | **The organiser's DASHBOARD on a phone, and it CLOSES `docs/128` §5's [UNKNOWN] root cause. ⛔ Tailwind's `.sr-only` is `position: absolute` 1x1px, every admin table renders one as its last `<th>` ("Actions"), and the scroll wrapper was `position: static` — so that span's CONTAINING BLOCK was the INITIAL containing block, not the wrapper. An abs-positioned box whose containing block lies outside a scroller is NOT clipped by it, and it extends the scroll area of ITS OWN containing block, which is `html`, never `body`. [VERIFIED 3 ways] the span's `right` EQUALS `html.scrollWidth` on all three overflowing pages (463/436/479); hiding that one span → 0 while hiding a different 1x1 box leaves it unchanged; `position: relative` on the wrapper → 0. ⚠️ It explains every observation docs/128 could not reconcile, including the two that made it look unexplainable: the span is 1x1 and that scan skipped sub-2px boxes — **my own first probe had the identical skip** — and its minimal reproduction had no `.sr-only` in it, so the browser never was at fault. ⛔ docs/128's "control" was NEVER structurally different: `/admin/campaigns` has the same span and its table is merely narrow enough that it lands 32px inside the viewport; `/admin/blog`'s margin is **1px**. Fixed with `relative` on all 40 hand-rolled scrollers (⚠️ `ui/table.tsx` already had it — the library was right all along), proven safe first: 7 abs/fixed boxes inside a scroller across 33 pages and **0 are anything but `.sr-only`**. Also ⛔ THREE dashboard surfaces handed out 404s — `/dashboard`'s "View", and on `/dashboard/supported` and `/dashboard/subscriptions` the title, the thumbnail and a **"Donate Again"** button pointing at a campaign that cannot take a donation — while `/dashboard/campaigns` was correctly gated: `docs/109` fixed "the dashboard View button" and `/dashboard` had its OWN, same label, same template. The existing ratchet's rule 1 matches only `` link:`/campaigns/${ ``, so a JSX `href` was invisible to it. ⚠️ Rule 3 was DEFEATED TWICE before shipping (a leftover import; then a line count that four injections walked past), so hand-written campaign hrefs are now forbidden OUTRIGHT in the dashboard. Read §3.3, §4.2 and §6 before touching campaign links or any scroll wrapper.** |
| `155-A-MODAL-THAT-TRAPPED-NOBODY.md` | **The KEYBOARD journey — the first execution pass over this product's keyboard behaviour. ✅ `docs/100`'s radiogroup fix is VERIFIED BY EXECUTION, 7 of 7 (one tab stop, ArrowRight moves focus), which is what `docs/153` §8 asked for — and the two `selectOnMove:false` review editors read DIFFERENTLY (focus moves, selection does not, group survives), so the probe is measuring the handler and not an artifact. Controls: the native group `docs/100` points at renders only with a Connect account and there are NONE in the fixture or in production, so a native group was INJECTED to prove the probe can press arrows. ⛔ THE FINDING: the wizard's two hand-rolled `role="dialog" aria-modal="true"` dialogs kept NONE of their three promises — [VERIFIED 3 ways, with a Radix sheet in the same product as the control] focus never moved in, Tab left after 27 presses, and Escape did nothing because the file had NO Escape handler at all; a hit test showed the focused control was PAINTED UNDERNEATH THE OVERLAY. ⛔ And the focus trap was DEAD CODE rather than broken code: an overlay-level React `onKeyDown` only fires for keydowns bubbling from INSIDE, so one missing line (initial focus) disabled the mechanism written to contain it. One file away, `FundraiserPreviewModal` did all of it correctly — three dialogs, one correct, two with none of it. Fixed by lifting that implementation into `useModalKeyboard` (one decider); Radix `Dialog` recorded as the better end state and rejected for this pass. ⛔ **§4 THE SECOND-ORDER DEFECT ONLY THE BROWSER FOUND**: `button:not([disabled])` matches a `<button role="radio" tabindex="-1">`, and every radiogroup here uses ROVING tabIndex, so `last` was an option Tab can never reach and the trap could not fire — inherited VERBATIM from the modal that "worked", invisible there because it holds no roving group. The selector says what MIGHT take focus; `tabIndex >= 0` says what Tab will reach. ⚠️ §5.1 my own rule had `docs/153` §5's `[^>]*` trap one day later; ⚠️ §5.2 my injection harness did not restore cleanly (two edits to one file overwrote the pristine backup AND the recorded sha, so the assert compared the polluted state with itself) — `docs/120` §11.1 in my own tool. ✅ §6 SEVEN nameless admin controls found and FIXED - 5 per-row action menus and a filter select on `/admin/campaigns`, and the event filter on `/admin/audit-log`; [VERIFIED 3 ways: axe, source, and Playwright's own name computation reporting 6+1 nameless against 55+44 NAMED as the control; 0 nameless after]. ⚠️ The audit-log one is the instructive case: it renders the visible text "All events" and was STILL nameless, because for `role="combobox"` the contents are the VALUE not the label. Row menus are named PER ROW, since five identically-named buttons barely beat five nameless ones. ✅ §6.4 RESOLVED by `docs/156` - and ⚠️ AMENDED BY IT: it was **19**, not 23. All FOUR native selects were ALREADY NAMED by a wrapping `<label>` (three through a local `<Field label>` component), so a ratchet shipped on this count would have demanded an `aria-label` that OVERRIDES a visible label - a WCAG 2.5.3 failure. Its line numbers are also wrong (the scanner collapsed multi-line comments, losing the count); the file names are right. Read §3.3, §4 and §7 before touching any dialog or focus trap.** |
| `156-TWENTY-THREE-WAS-NINETEEN.md` | **Closes `docs/155` §6.4: every select and menu trigger in `src/` now has an accessible name, gated with NO allowlist. ⚠️ THE POINT IS THE PRECONDITION: §6.4 said the detector was validated only in the negative direction and needed a false-positive check first - and that check CHANGED THE ANSWER. It is **19**, not 23; all four native `<select>`s were already named by a wrapping `<label>`, three of them through a local `<Field label>` that wraps `{children}` ([VERIFIED in a browser] `combobox "Currency"`, `"Rail"`, `"Which organisation?"`) - so satisfying the rule would have meant putting an `aria-label` on a control that already shows a visible label, which **overrides** it: a WCAG 2.5.3 Label-in-Name failure, green tests, four screens worse. ⛔ THREE defects in my own detector: it collapsed multi-line comments to one space so **every reported line number after the first comment was wrong** (docs/155 §6.4's site list came from that output); it knew THREE naming mechanisms and there are FOUR (a label that wraps the control, including across a component boundary); and it accepted text content for BOTH triggers, where text names a `DropdownMenuTrigger` (role=button) and **not** a `SelectTrigger` (role=combobox, name-from-content PROHIBITED) - docs/155 §6's own finding, unencoded by the detector written in the same turn. Three methods agreed at **15 nameless nodes** (static 19 sites, ariaSnapshot 15, axe 15), with controls both ways: the three CONTROL routes report 0 while naming their comboboxes, and 44-62 NAMED nodes on every flagged route. ⛔ THE MECHANISM IS NOT UNIFORM - `aria-label` would have been wrong for five: **Shape A (5)** had a visible `<Label>` already, fixed with `htmlFor`+`id`, and `BlogEditor`'s `htmlFor="category"` **already dangled on an id nothing carried**, so the page looked labelled and was nameless (`CampaignEditor:217` next door does it right); **Shape B (11)** are filter rows whose SIBLING search input already carries an `aria-label`, so that is the house convention (docs/151's reasoning); **Shape C (3)** are named per row. ⚠️ Exactly ONE offender existed outside `components/admin/` (`/notifications`' page-size select, a user-facing page), and that single number is what let the rule cover ALL of `src/` instead of a scope boundary that is an allowlist in disguise. 13 tests, 46/46 named, 15/15 injections fire incl. the real production state and the role distinction; two rows MUST PASS (a comment quoting the shape, and the `aria-label` WORDING changing - so the rule checks the property, never today's copy). ⚠️ §4.2 my own scanner control asserted the wrong symptom: the naive `[^>]*` regex DOES match, it matches a TRUNCATED tag - truncation is the trap, and docs/155's version read as a non-match only because its sample required an attribute after the arrow. ⚠️ §6 `pkill -f "next start"` matched ITS OWN SHELL (docs/139 §11, recorded then walked into) and then `pgrep -f next-server` returned changing pids that read exactly like a respawn loop - they were my own successive shells; the free port was the one measurement that could not be self-referential, two commands before I killed the harness's process group. §7: five sites are static+tsc only (seeding a news item and a topic did NOT surface two of them), `TrustedInstitutions`' select is [INFERRED] from source, and NO screen reader was run.** |
| `157-CI-WENT-RED-BECAUSE-UNICODE-MOVED.md` | **⛔ CI was RED ON `main` and the failure looked like a money bug: five assertions in `world-currencies.test.ts`, the file whose own header says *an exponent wrong by one is a money figure wrong by a factor of ten*. Nothing was wrong with the table. ⚠️ THE DEFECT IS IN THE TEST: it compared `WORLD_CURRENCY_EXPONENTS` - a snapshot **pinned at cldr-core@46 and committed to the repo** - against **whatever CLDR the ambient runtime's ICU happens to carry**. Two independent release trains coupled by nothing, so it could not tell *our table is wrong* (a defect) from *this runtime ships a newer CLDR* (a fact about the runtime), and it reported the second as the first. `docs/97` §5.1 one layer down: that was CI on a Node nobody used, this is CI carrying DATA nobody has, with no version anywhere in the repo recording which vintage the assertion assumes. [VERIFIED 3 ways it was not the change under test] not in the diff and 171/171 locally on ICU 77.1; **fetched cldr-core@46 and @48 `currencyData.json` from jsDelivr and diffed `_digits`** - across all 152 codes exactly **COP/HUF/IDR/PKR 2->0 and RSD 0->2**, the same five CI named, in the same directions; and `main` at `dd6f7ac` fails the IDENTICAL five (5 failed / 8160 passed vs the branch's 5 failed / 8173, the +13 being docs/156's tests). Cause: `NODE_VERSION: '22'` floats and the runner's Node moved to an ICU carrying CLDR 48. ⛔ BLAST RADIUS IS DISPLAY ONLY AND PINNED AS SUCH: `USD` and `KES` are absent from CLDR's `fractions` table (both default to 2) so neither moved, none of the five is collectable, and a new test forbids any recorded code becoming collectable - with a control that the record is non-empty and neither collectable currency is in it, since an empty record would otherwise satisfy it. FIX: `exponentVerdict` (a PURE function) plus `CLDR_REVISIONS_AFTER_PINNED_VINTAGE`, a dated record of changes UNICODE made carrying BOTH values; an unrecorded divergence, a record that no longer matches the table, and a THIRD vintage all still FAIL. ⛔ The record is NOT an allowlist. ⚠️ §4.1 THE JUDGEMENT HAD TO BE PURE because **the branch that matters is unreachable on a CLDR-46 machine** - a test driven only by the ambient ICU exercises `agree` and nothing else, and passes with the whole record deleted - so the fix carries a **CLDR-48 SIMULATION** built from the fetched @48 values, which is what proves it works where it broke. ⚠️ §4.2 ROW 1 OF THE INJECTIONS MUST PASS, and that is the finding: restoring the original assertion verbatim DOES NOT FIRE locally; row 2 deletes a record entry, is also green via the `agree` short-circuit, and fires ONLY through the simulation. 11/11 rows behaved. ⛔ §6 NOT FIXED, OWNER-ONLY: whether to regenerate at cldr-core@48 (it would display HUF/IDR/PKR/COP with 0 decimals and RSD with 2 - a product call, and it would invert which runtime the test breaks on), and whether to pin `NODE_VERSION` to an exact patch (a four-file change against `ci-node-version.ratchet.test.ts`, and dev machines still drift). Neither is needed for green. ⚠️ §7 the E2E seed CANNOT DELETE A USER who verified an institution - FK `trusted_institutions_verified_by_users_id_fk`, failing BEFORE the first test so it reads as a webServer start failure; the FOURTH instance of the fixture-cleanup omission in `docs/121`/`docs/123`/`docs/139` §8, and `docs/136` §8 proves a row is not hypothetical. ✅ §8 VERIFIED ON THE RUNNER THAT BROKE IT: run 41055329834 is green on all EIGHT jobs - unit **8189 passed / 16 skipped** (identical to local, so the five codes PASS rather than skip and the divergence branch really executed on a CLDR-48 ICU), integration 326, E2E 83+83 passed / 24 skipped / **0 flaky**. That also gave `docs/156` its first runner verification, since this very failure had gated `build`/`integration`/`e2e` off.** |
| `158-NOTHING-HAS-BEEN-CHARGED-WAS-A-GUESS.md` | **The FAILURE journey on money-in: press the pay button and make it fail each distinct way (`docs/151` walked this form and recorded that the button was NEVER PRESSED; `docs/125` probed the API and never saw the page). ⛔ THE FINDING: `classifyInitiationFailure` put a **timeout** in the same bucket as a gateway that ANSWERED, so the route told the donor *'We could not reach M-Pesa just now and **nothing has been charged**. Please try again in a moment'* - a statement about somebody's money on the one branch where NO RESPONSE ARRIVED, with a 20s deadline on a call the client's own comment says *'reaches Safaricom synchronously'*. `docs/121` settled this on the way OUT (*'the unknown branch is the one where the money may actually have moved'*); this is the way IN. ⛔ Traced, not assumed: the row is inserted BEFORE the call and PayHero's reference recorded only ON SUCCESS, the catch writes `failed` + `settledAt` (terminal), `settlePayHeroRequest` answers `unverifiable` for a reference-less row and only ever claims `pending` ones, and NOTHING sweeps that table - so a collection that happened would be invisible while the donor was told it had not. ⚠️ SEVERITY STATED HONESTLY: [VERIFIED from production] it has **never fired** - 3 succeeded / 2 failed, and both failures read *'PayHero reported the payment as FAILED'*, which is the SETTLEMENT path; the initiate catch has produced no row ever. And whether a lost response can leave a collection is **[UNKNOWN] and unprovable here** (it would mean initiating a real push and cutting the response). FIX: `unknown` is its own kind - `transient` means PayHero ANSWERED 5xx/429 and may say nothing was charged; `unknown` means no response and may NOT - answering a new `PAYMENT_OUTCOME_UNKNOWN`, recording `'Initiation outcome UNKNOWN… a collection may exist and cannot be verified'` instead of agreeing with its own `failed` status, at audit severity `error`. ⚠️ **§4 MY OWN FIX OVER-REACHED AND EXECUTION CAUGHT IT**: v1 classified everything that was not a `PayHeroApiError` as unknown, and the real server produced `kind=unknown providerMessage="callbackUrl must be https."` - **our own pre-flight guard refusing to send anything**, one of EIGHT bare `throw new Error` sites in `initiateStkPush`. So it told donors we might have charged them for requests that never left: the original defect mirrored. Fixed with `PayHeroRequestNotSentError` -> `configuration`. I had read that as a network block and was WRONG; the audit row's `providerMessage` corrected me. ⛔ **§5 THE SECOND FINDING**: the walk measured `payStillEnabled: true` on EVERY refusal - including the one whose copy ends *'Please do not send it again until you have checked'* - an instruction and its opposite in one viewport (`docs/119` inverted). That code now LATCHES the pay button shut behind a named checkbox, and ONLY that code: latching on the cap refusal would confirm-gate donors whose money was never touched. ✅ §6 verified by execution with the A/B pair as the discriminating control (the SAME lab condition gives a DIFFERENT answer after §4) and the row read back carrying the UNKNOWN wording with `ref=(none)`. ⚠️ §6.1 TWO probe failures that read as results: walks B and C first measured nothing because the credential gate sits ABOVE validation (all three returned the identical refusal - the sameness was the only tell), and *'walk B: unusable phone'* never was one (`0700000000` is well-formed). Guard DERIVES both ends by executing the classifier then brace-matching the route's branch for that kind; ⚠️ its own v1 failed on correct code by matching the audit severity ternary. 12/12 injections, row 1 = the real production state. ⛔ §8 NOT checked: the card rail's refusal copy, and the waiting/polling screens - which is the path both production failures actually took.** |
| `159-THE-POLL-THAT-NEVER-STOPPED.md` | **The WAITING journey on money-in, which `docs/158` §8 named as the next thing to walk. ⛔ THE POLL LOOP HAD NO STOP CONDITION. The server already computes one - `status/route.ts:194` answers `keepPolling: !expired` from the row's real age, precisely so the browser can stop - and the client read the field and used it ONLY to set a message; the effect's cleanup depends on `phase`/`reference`/`poll`, none of which change, so the 5s interval ran for as long as the tab stayed open. The donor sat under **"Waiting for your confirmation · 28s"**, then 48s, then 847s, told to check their phone for a prompt that could no longer be there - no outcome, no instruction, no way out. And each tick is an OUTBOUND call: the row is still `pending`, so `settlePayHeroRequest` claims it and calls `getTransactionStatus` (`payhero-settlement.ts:105`), **which has no age guard**, once per 5s per open tab. [VERIFIED 3 ways: source; 5 polls in 26s after the stop signal in jsdom; the same 5 in a real browser at 390px.] ⚠️ THE FALSIFIER FAILED TO FALSIFY and that set the fix's shape: settlement has no age guard AND **no try/catch anywhere in the file**, so an unreachable PayHero throws to the route's outer catch and answers **500** - and a 500 carries no `keepPolling` to obey, so obeying the server is necessary and NOT sufficient. ⚠️ [VERIFIED from production twice] it has **never fired** - 3 succeeded / 2 failed / **0 pending**; both failures settled through the FAILED path where PayHero answered. Armed, not exercised. FIX, two halves: `keepPolling === false` ⛔ **not `!keepPolling`** (stopping is an INSTRUCTION; absence is an unexpected shape, not a stop - and THREE pre-existing tests whose mock returns an initiate payload proved the distinction is real), plus a **DERIVED** ceiling `ceil(PROMPT_LIFETIME_MS / POLL_INTERVAL_MS) + 12`, whose invariant is that the client ceiling MUST outlast the server prompt lifetime or it abandons a donor still typing their PIN. `PROMPT_LIFETIME_MS` moved to `src/lib/payhero-prompt.ts`, a module importing NOTHING (`docs/139` §7 - it lived in `payhero-abuse-guard.ts`, which imports `@/db`). The counter is a `useRef`: state would re-create `poll`, re-run the effect and re-arm the interval. ⛔ The new `unresolved` phase is NOT a failure - the row stays `pending` and PayHero may yet settle it - so the screen claims nothing (`docs/158`'s rule), warns against paying twice, and offers **"Check again"** because [VERIFIED] nothing sweeps `payhero_payment_requests`: **the donor's own poll is the ONLY path by which a late settlement is ever discovered**, which is also why a server-side age guard was REJECTED. ⚠️ **§5.1 MY HARNESS MEASURED SIX ROWS AGAINST A POLLUTED TREE** - it backed up two files, row 6 mutated a third, and the restore check passed because it hashed only the two it knew about; the tell was a COMMENT-ONLY edit failing with `expected 18 to be 36`. `docs/120` §11.1 and `docs/155` §5.2 for the THIRD time, in a harness written after reading both. ⚠️ **§5.2 TWO OF MY OWN RULES WERE WRONG and the harness said so**: the derivation test PINNED 36, and its relational half (`ceil(x/y)+12 > ceil(x/y)`) was arithmetically always true - **a check that cannot fail**; and the screen was identified by its PROSE, so rewording the heading failed three tests. Now `MAX_POLL_ATTEMPTS` is exported and asserted against a requirement derived from the shared constant, and the screen is found by its CONTROL. ⚠️ **§5.3 the honesty test covered half the screen**: injection 14 planted "nothing has been charged" in the FALLBACK message and DID NOT FIRE, because the test only drove the expiry path, which supplies a server message. Both paths now. **14/14 injections behave**, rows 1-2 = the real production state, rows 5/6/11/12 MUST PASS. ⚠️ §6 CORRECTS `docs/158`'s OWN FILE: `payhero-settlement.ts:92-102` said a reference-less row means *"nothing was charged"* - the exact belief `docs/158` had superseded the day before. ⛔ Reported not fixed: `abandoned` is written by nothing (`docs/129`), and `row.failureReason` is selected at `status/route.ts:72` and read ZERO times. §8: the FAILED screen's copy is still unread, and that is the path both real failures took.** |
| `160-AN-OUTCOME-WE-COULD-NOT-VERIFY-WAS-REPORTED-AS-ONE-WE-COULD.md` | **The FAILURE journey's second half, which `docs/158` §8 and `docs/159` §8 both left open. The dominant FAILED path is CORRECT and is pinned as such; the branch beside it was not. ⛔ `settlePayHeroRequest` answers `unverifiable` when it CANNOT establish what happened, and the status route reported that as **`state: 'failed'`** - whose screen heads *"Your donation was not completed"* and then appends, **outside the `??`** so unconditionally, *"That usually means the prompt was cancelled, it timed out before the PIN was entered, or there was not enough in the M-Pesa balance"*, then offers **Try again**. Three invented causes for an outcome the sentence above has just said cannot be determined. ⛔ On the amount-mismatch path the platform's OWN `severity: critical` audit row reads *"Money moved but no donation row was written"* - so that balance sentence would be addressed to somebody just debited. ⚠️ The ROUTE was careful and the CLIENT undid it: the honest message was rendered by a screen that claims an outcome before the message is read; the author's comment reasons correctly for the genuine FAILED path it was written for, and `unverifiable` was routed through it later (`docs/159`'s shape). ⚠️ **SEVERITY IS LOW and an earlier draft of mine said otherwise**: [VERIFIED] 0 mismatch audit rows, all 5 payment requests carry a reference, and a read-only PayHero `transaction-status` probe of all five real transactions returned **5/5 amount MATCH, 0 nulls**, external reference echoed each time - so the guard is against behaviour never observed. ⚠️ **THE FALSIFIER HALVED THE CLAIM**: there are TWO `unverifiable` returns and only one is donor-reachable - [VERIFIED from `initiate/route.ts:257-275`] the route writes `payheroReference` BEFORE returning the reference the client polls with, so a donor can never poll a reference-less row and `:106` is reachable only by the callback, which renders nothing. FIX: `settled('pending', …, false)`. ⛔ **`pending` is not a softer word for failed, it is TRUE** - [VERIFIED] both returns happen BEFORE the claim at `settlement.ts:227`, so nothing is written and PayHero may still settle it; the route had been reporting a state the row was not in. And because `docs/159` shipped hours earlier the client ALREADY renders `pending`+`keepPolling:false` as the `unresolved` screen, so **no client change was needed**. ⛔ `settled()` derives `keepPolling` from the state, so `'pending'` alone would send `true` and reinstate the endless poll. ⚠️ **§3.1 A DUPLICATION NEARLY SHIPPED**: the reused message opened with the screen's OWN heading, rendering *"We could not confirm this payment**We could not confirm this payment.**…"* - `docs/112`'s og:description rule - caught by LOOKING at the render, not by an assertion. Paired A/B: all four indicators flip. Guard DERIVES the claiming states from the CLIENT and forbids them in the route's branch; **8/8 injections**, row 1 = the real production state, and ⚠️ **row 6 proves the derivation** - making the CLIENT claim with `'pending'` fires the rule with no literal in the rule changing. §6 records THREE things checked and found NOT to be defects (the dominant FAILED copy, the `docs/158` latch surviving a retry, and one donation lacking an audit row - ⚠️ which I first phrased as though a donation were missing; all three exist and the money is right).** |
| `161-THE-PROBE-WATCHED-A-ROUTE-THE-FORM-NEVER-CALLS.md` | **The CARD-RAIL donor journey (`docs/158` §8's named next step). The refusal COPY is sound; what was not is a belief written into the E2E suite as fact, with THREE skipped tests resting on it. ⛔ `e2e/donate-button-e2e.spec.ts` recorded *"submitting a valid form does NOT call `create-intent` at all. The request never fires - a route interceptor recorded `null` - and the form instead shows 'Card payments are unavailable'. **That is correct behaviour, not a bug.**"* Everything after the first clause is FALSE, and the reason is the probe: **this form has never called `create-intent`** - it calls `create-checkout` (`DonationForm.tsx:651`), and BOTH routes exist on disk, so an interceptor watching `create-intent` records `null` however the form behaves. **It could not have produced any other answer** (Gate 4; `docs/135` §5). Counting BOTH in one run: `create-intent 0`, `create-checkout 1 -> 503`, and the message shown is the ROUTE's, not the component's. So the form SUBMITS and the SERVER refuses - the donor picks an amount, types an email, presses Donate, and only then learns the platform cannot take it. ⚠️ The two messages are nearly identical and differ only in their TAILS (*"Please try again later or email"* vs *"so we can help you give"*), which is what let it sit. ⚠️ §1.1 the live test PASSED FOR THE WRONG REASON - it clicked through the form then matched that sentence in the server's 503 body, while its name claimed it pinned the form's upfront refusal (`docs/104`'s class). ⛔ §2 the component's own honest notice was UNREACHABLE: it lived inside `CheckoutStep`, which renders at `step === 'payment'`, reached only AFTER `create-checkout` returns a client secret - and that route 503s (`docs/83`'s shape, a working screen with no door). [VERIFIED from production] all **8** publicly reachable campaigns are USD -> Stripe, the only KES one has `published_at NULL` so it has no public page, and all 8 have `real_raised=0` so the `docs/101` cap does not fire first - **every donor who reaches a campaign page is on the dead rail**. [VERIFIED live: real campaign **503**, fabricated id **404** as the control.] ⚠️ TWO independent blockers, either sufficient - no publishable key in the build AND a secret key that cannot authenticate; **0 key-shaped matches across 34 production chunks**, with controls proving the sweep works (`donor-email` and the dead-end copy ARE present; the one `pk_` is Stripe's own `/^pk_test/` regex). ⛔ The dead credentials stay OWNER-ONLY. FIX: refuse BEFORE collecting, using the signal the component already holds. ⛔ **The implication runs ONE WAY**: no publishable key proves the rail cannot work; a key present proves NOTHING (the secret may still be dead, which the server's 503 still covers) - so the gate can refuse too rarely and can NEVER refuse wrongly. ⛔ **§4.1 A SECOND FINDING, found by LOOKING at the screenshot**: `submitError` renders directly beneath the ledger, so after a refusal the donor read **"Total charged today $25.00"** 95px above *"nothing has been charged"* - [VERIFIED by execution on TWO independent refusal paths, the 503 AND the `docs/101` raise cap, both inside the 844px viewport]. The cap path is reachable INDEPENDENTLY of the Stripe outage, so that half survives the key being fixed. ⚠️ The falsifier CHANGED the fix: blanking the figure is wrong (a donor who retries wants their amount), so only the TENSE was - the box's own comment says *"the figures are the donor's own arithmetic, not a claim"*. Paired before/after: warned-before-typing no->yes, email/amount/ledger present->absent, donation API calls `["create-checkout"]`->**`[]`**, M-Pesa control untouched. **10/10 injections**, rows 1-2 = the real production state. ⚠️ **§6.1 THREE of my own rows were wrong**: rows 8 and 10 FIRED when they had to pass, because my tests pinned the exact label and headline - `docs/160` §5.2 one day later, in tests written after reading it; both now identify their subject structurally. And row 9 was VOID because my anchor contained BACKTICKS, which the shell ran as command substitution. ⚠️ §6.2 the key is stubbed per file in `vi.hoisted`, ⛔ deliberately NOT in `test/setup.ts` - a global stub would make every test render a form production never shows, which is how this hid. ⚠️ §7 two page-level tests broke on the first full run: legitimate dependents I had NOT enumerated at Gate 6 (I listed `<DonationForm` render sites and missed tests that render the PAGE). ⛔ **§7.2 THE DEPLOY "COMPLETED" AND PRODUCTION SERVED BOTH VERSIONS FOR 35 MINUTES**: Fly REPLACED the app machine instead of updating it and left the old one `started`, so two machines in process group `app` - one on **167**, one on **166**, **both 1/1 passing** - sat behind the same proxy and traffic was load-balanced across them. Measured on the live donate page: **8 of 14** requests v167, **6** v166. ⚠️ No signal normally checked can see it - the health check answers 200 on both images, and `fly status`'s single-line `Image` field names only the newest release, so it AGREED with the deploy while half the traffic disagreed. Stale machine destroyed on the owner's explicit instruction after a two-call id/version re-read; re-measured **14/0**, one machine on 167, 0 orphaned release machines, three routes 200, sitemap 8 campaign URLs twice. ⚠️ Whether v164-v166 left the same duplicate is **[UNKNOWN]** - nothing recorded the machine count then.** |
| `162-THE-THANK-YOU-THAT-THANKED-NOBODY.md` | **The SUCCESS journey on money-in - the fifth and last phase of `MpesaDonationForm`, and the only one never read (`docs/147` §11.5: *"every outcome in §11 is read from the database and from PayHero and NEVER FROM THE PAGE"*). ⛔ THE FINDING: `settlePayHeroRequest` looked up whether a donation row resulted (`:281-285`) and returned **`{ kind: 'recorded' }` UNCONDITIONALLY** at `:294` - the answer it had just fetched was thrown away (`docs/119`'s `_hasCampaigns` shape, on a money path). `recordGatewayCharge` books nothing when the campaign has COMPLETED, which it can do while the donor enters a PIN (`payment-service.ts:835`, whose own comment names that window); it writes `donation.manual_refund_required` at **critical** and returns at `:881`, ABOVE both the donation transaction (`:889`) and `handlePostPaymentEffects` (`:893`) - and `sendDonationReceipt` has exactly ONE production call site, inside that block (`:400`). So the donor read **"Thank you - your donation is in … we are sending one by email too"** with no donation, no receipt, the campaign total unchanged, and the platform's own record saying a person must return the money by hand on a rail with no refund API. ⚠️ **THE FALSIFIER NARROWED THREE PATHS TO ONE**: the composite FK `payhero_requests_campaign_currency_fk` makes `request.currency === campaign.currency` a DATABASE GUARANTEE so the currency-mismatch return is unreachable, and the `campaign_id` FK kills "campaign not found". ⚠️ **LATENT, stated plainly** - [VERIFIED from production] **0** `manual_refund_required` rows ever, all **3** succeeded requests carry a donation, **0** completed campaigns, nearest active campaign at **0.05%** of goal. VERIFIED FOUR WAYS, the fourth being the cleanest: the terminal-row branch answers from our own row with NO gateway call, so two seeded rows (`succeeded`+linked vs `succeeded`+`donation_id NULL`) exercise the real route with no money - and returned **BYTE-IDENTICAL** payloads, with a foreign reference's 404 as the discriminating control. ⛔ **THREE branches claimed success, not one** (the terminal-row early return, `case 'recorded'`, `case 'already_settled'`), all reading `status` alone, so a rule pinning any one would pass against the other two. FIX: one decider - `claimForSettledCollection` in `payhero-prompt.ts`; `recorded` now carries its `donationId` so even it routes through; new `collected_unrecorded` state and its own screen, claiming nothing (no thanks, no receipt, no *"nothing has been charged"* - `docs/158` with its sign flipped - no refund, no date, and NO "Check again" because the row is terminal). ⚠️ **§5.1 A HOLE IN MY OWN RULE: text cannot see which way a branch points.** Injection 6 INVERTED the decider and passed EVERY structural rule, so the judgement is now a PURE FUNCTION executed on all three inputs (`docs/157` §4.1's cure) and the route's branch is replaced by a `Record` KEYED BY THE CLAIM - no condition left to invert, and a swap makes a key disagree with the state it answers. ⚠️ **§5.2 then my own rule FAILED ON CORRECT CODE** - it sliced a FIXED 400 chars before the answer looking for `donationId`, which fitted the ternary and not the table (`docs/153`/`docs/116`'s fixed-slice trap); the tell was that every injection's failure count rose by exactly ONE and both MUST-PASS rows fired, which is a dirty baseline rather than twelve defects. **14/14 injections behave**, rows 1-2 = the real production state at each layer. ⚠️ §6 THREE probe failures that each read as a result: `pgrep -f "next build"` matched ITS OWN SHELLS (every match was `bash`, including the checking shell) and reported *"STILL BUILDING (621s)"* for a finished build - `docs/139` §11 / `docs/156` §6 after reading both, now waited on with a MARKER FILE; a FAILED server held the port and answered the 500s I was reading (`docs/144` §5.2, and `ss -lntp` reports no pid here so the holder was found by scanning `/proc/*/comm`); and invented fixture columns (`description`, `story`) passed vitest and failed `tsc`, because **vitest does not typecheck** - caught by `next build` only because I had left two stray `lab-*.ts` files in the typechecked project root. ⛔ Reported not fixed: the CARD rail shares `recordGatewayCharge` and makes the same two claims, left alone because that branch AUTO-REFUNDS through Stripe, its screen is reached from the client's own flow, and the rail 503s to everybody (`docs/161`); and `emailDonationReceipts === false` still makes the receipt line false for one donor, which `DonationForm.tsx:311-318` records as a deliberate trade-off.** |
| `163-THE-LAST-65-PIXELS-NOBODY-COULD-REACH.md` | **The campaign DETAIL page at 390px - the page `docs/151` §7 names as NOT walked ("Only five routes... `/campaigns/[slug]`... were not walked at 390px"), and the page where a donor decides. ⛔ THE FINDING: `StickyMobileDonateBar.tsx:45` is `fixed inset-x-0 bottom-0 z-50 … lg:hidden` and **nothing reserved space for it**. A fixed box is out of flow and **you cannot scroll past the end of a document**, so the last ~65px of every page carrying it were PERMANENTLY behind it - and it is mobile-only, so the phone was the only place it mattered. What was down there: the footer's copyright line and the **"Switch to dark mode" button**, a control a donor could see and never press. VERIFIED 3 WAYS: geometry (`elementFromPoint` returns the bar for exactly those two nodes, `bodyPaddingBottom: 0px`, `atBottom: true`); **a real click, PAIRED** - BLOCKED (timeout) on the campaign page, `clicked` on `/campaigns` AND `/about`, which render no bar, so a probe that simply cannot click would have failed all three; and source (ONE fixed bottom overlay in the app, ONE render site, zero `pb-*`). ⚠️ **The falsifier partly HELD and narrowed the claim**: `Navbar.tsx:407-409` has a second toggle inside the mobile Sheet, so a phone user is NOT locked out of dark mode - what is true is that the footer's control is dead there and the tail of the document is unreachable. ⚠️ **§3 MY FIRST REPORT WAS WRONG, ON ONE SAMPLE**: the first load showed a 502 on one chunk, `text/plain`, a `ChunkLoadError` and **"Something went wrong"** - the error boundary inside a 200 (`docs/88` F9) - and I reported it as a live defect. The chunk answers 200 `application/javascript` directly, 20/20 concurrent asset and 10/10 page requests are 200, **5/5 repeat loads are clean**, and the machine had not restarted. Cause [UNKNOWN], not a finding; I should have repeated the load before reporting, which is Gate 3 broken in the direction of alarm. FIX: the bar reserves its own space as a bottom padding on `document.body`, MEASURED from its own box and removed on unmount. ⛔ A hardcoded `pb-20` is the obvious fix and is a number that DRIFTS (the bar's height is content-driven: one line unfunded, a progress bar plus a line funded). ⛔ It lives in the component, not the page (`docs/146`). ⚠️ **§4.1 MY FIRST FIX DID NOT WORK AND THE A/B PROVED IT**: v1 rendered an in-flow spacer inside the component and the A/B reported the IDENTICAL `coveredCount: 2` and BLOCKED click at 65px AND at 0px - because the component sits in the page's content column while **the FOOTER is rendered after the page by the root layout**, so a spacer there reserves room at the end of the PAGE and the document still ends with the footer. Had I measured only the fixed state, that would have read as "worse than I thought" rather than "wrong place". ✅ PAIRED A/B, one build one session: body padding **65px -> 0px**, `scrollHeight` **2,969 -> 2,904 (exactly 65 less)**, covered **0 -> 2**, toggle **clicked -> BLOCKED**. ⚠️ **§5.1 THE ANTI-VACUITY ROW CAUGHT MY OWN SWEEP**: it matched `(?:className|cn\()[^\n]*` and found **ZERO** overlays - including the subject - because `className={cn(` and the class string are on different LINES (`docs/153` §5's `[^>]*` trap in a new costume); the two substantive rules PASSED vacuously over the empty list and only the anti-vacuity row failed. ⚠️ **§5.2 TWO of my own rows were wrong**: row 9 FIRED when it had to pass because my control pinned the literal copy "Be the first to donate" (`docs/160` §5.2, minutes after loosening another rule for that reason - it now pins the PROPERTY: the bar still links to donate and still states a figure); and row 6 DID NOT FIRE and my EXPECTATION was wrong - removing `lg:hidden` shows the bar on desktop but the padding still matches it, so the overlap does not return, so it is now a PREMISE TRIPWIRE (`docs/148` §B.4). The measurement rule was also loosened to accept `offsetHeight`/`clientHeight`. **9/9 injections behave**, row 1 = no reservation, **row 2 = my own mislocated fix**. §7 records FIVE things checked and found NOT to be defects, incl. `client.tsx:38`'s hand-written donate href (refuted: `page.tsx:757` gates the sidebar on `isDonatable`, exactly the statuses the donate route accepts) and a `__privateStripeMetricsController` iframe on the M-Pesa donate page (Stripe's SDK metrics frame, `visibility: hidden`, 390x1 - an observation, not a card form).** ⛔ **§9 THE DEPLOY LANDED AS A PARTIAL ROLLOUT, and a split deployment BREAKS LOADS rather than merely skewing versions.** v169 read `complete` with a 1/1 passing machine and production ran **THREE** `app` machines, one on **v168** - [VERIFIED 3 ways: the machine table read twice; **two** distinct `page-<hash>.js` over 20 HTML loads (11 v 9); and fetching each chunk, where only `6b447671…` contains `paddingBottom`+`getBoundingClientRect`, which is what makes the hash split evidence rather than coincidence]. ⚠️ **The CAUSE is in the deploy's own log**: `This deployment will: * create 2 "app" machines` then **`No machines in group app, launching a new machine`** - CLAUDE.md's blind-`machine list` warning (`docs/159` §7.2) escalating from a confusing readout to the cause of an outage; the deploy an hour earlier on the same `fly.toml` read `Updating machine config for 83779ef7797d48`, so it is per-deploy, not configuration. ⛔ **A Next chunk name is CONTENT-ADDRESSED, so each version's assets 404 from the other version's machines** - measured `200=7/404=17` and `200=17/404=7` over 24 requests each - which in a browser is a `ChunkLoadError`: **5 of 9 loads at 390px rendered NO donate bar**, the client component never mounting. So a partial rollout is a live outage for ~half of visitors, not a cosmetic skew to clean up later. The cheap check needs no Fly access: count distinct `page-<hash>.js` over ~20 loads. ✅ Resolved as a Gate-8 action with the owner choosing **back to ONE machine** (the stale v168 *and* the duplicate v169 Fly added "for high availability"), because `docs/26` §5 says ISR here has no shared cache handler, so two instances serve stale HTML silently and reopen the chunk-404 window on every rolling deploy. After: 1 machine, v169, 1 hash over 20 loads, v169 chunk 200x12 against the v168 chunk 0x12 as the control, **65px/0 covered on 6/6 browser loads**, and the toggle click **BLOCKED -> clicked** with the bar still 65px - a fix that merely hid the bar would score the same on the click and fail that column. ⚠️ §3's 502 is explicitly NOT explained by this (a 502 is not a 404, and there was no split at 09:15); §9.5 keeps *why flyctl went blind* [UNKNOWN].** |
| `164-NULL-IS-NOT-UNDEFINED-AND-THE-TAB-NOBODY-LIT.md` | **`/blog` at 390px, one of the three routes `docs/151` §7 names as never walked. ⚠️ `/search` turned out to have NO SCREEN - a pure param forwarder, [VERIFIED live] `307 -> /campaigns?q=medical -> 200` - so it is answered rather than walked. ⛔ ONE EXPRESSION, TWO DEFECTS: `CATEGORIES.find((c) => c.value === params.category)?.value` against a list whose first entry was `{ label: 'All', value: null }`. An absent param is `undefined` and **`null === undefined` is FALSE**, so (1) `isActive` compared `undefined === null` and **the All tab was highlighted on NO URL AT ALL** - the default, landing, `index, follow` state - and (2) `find` also returns `undefined` for an UNRECOGNISED value, indistinguishable from no filter, so `/blog?category=anything` served EVERY post with no tab active and nothing saying the filter was dropped. [VERIFIED 3 ways on production: `/blog` 0 active pills, `/blog?category=news` **1** and `?category=campaign_story` **1** as the CONTROLS that make the zero evidence, and `?category=garbage-not-real` served with 0 active and no notice.] ⛔ (2) is forbidden IN WRITING by the module next door - `browse-params.ts`'s own header says *"never silently widen the result set"* (`docs/45`) - a rule decided for `/campaigns` and never swept to `/blog` OR `GET /api/v1/blog`, which carried the identical defect. ⚠️ SEVERITY STATED PLAINLY: (1) is live today, (2) is LATENT - `blog_posts` holds 0 published rows ever (`docs/123`), so it arms itself the day that owner-only switch is flipped. ⛔ Also found: **EIGHT hand-written copies of a three-value database enum** across 7 files, none derived from `blogCategoryEnum` - and `/blog/[slug]`'s was `Record<string, string>`, which COMPILES WITH A HOLE and would have rendered the raw enum value to readers, while `BlogCard`'s `Record<BlogPost['category'], string>` 160 lines away DOES enumerate (`docs/144`). FIX: a DISCRIMINATED result (`all` | `category` | `unapplied`), because the root cause is that one value had to mean two things - `BlogCategory | null` reintroduces it. ⚠️ `All` is active for BOTH `all` and `unapplied`, which is honest rather than convenient: in both states the unfiltered list is what is on screen. ⚠️ **GATE 4 FOUND A HOLE IN MY OWN TEST**: the first guard read the tab strip as TEXT, which cannot see which way a branch points (`docs/162` §5.1, proven the day before), so both judgements were extracted into PURE FUNCTIONS and are EXECUTED - **injection row 6 inverts the active test and fires**, and against the text version it would not have. 14 rows all behaving, rows 13-14 MUST PASS. Also §4.1: the empty state said *"No posts published yet"* under a category filter - a claim about the WHOLE BLOG, false the moment another category holds a post. ⚠️ §7 THREE probe failures that each read as a result: `next start` 500'd on `CRON_SECRET`/`STRIPE_WEBHOOK_SECRET`, which `docs/99` §6 does not list; then 500'd again from the FAILED server still holding the port (`docs/162` §6 verbatim - a process that dies in startup never gets the name `next-server`, so a `/proc/*/comm` scan finds nothing); and an `awk` `strtonum` that does not exist here reported `socket inode: none`, which would have "proved" nothing held a port `EADDRINUSE` had just proved was held.** |
| `165-THE-TENTH-LISTING-A-SWEEP-COULD-NOT-SEE.md` | **Closes `docs/145`'s last open line, and ANSWERS IT NO. ⚠️ CORRECTS `docs/145`: it said the category page's escape hatch *"leads back to the same wall"* - that wall was `/campaigns`' own 12-cap, **which `docs/145` itself removed**, so the sentence was true when written and false by the end of the same commit. [VERIFIED by execution on 15 seeded campaigns in one category] the crawler path EXISTS: category page 12 of 15 + **`View all` -> `/campaigns?category=medical`** -> 12 cards with **`rel="next"`** -> `?page=2` serves the remaining **3**. ⛔ And adding `?page=` there would COST more than it buys: that page exports `revalidate = 300` with `generateStaticParams` for all 23 categories, and CLAUDE.md's own rule is that a page reading `searchParams` must not export `revalidate` - so it would turn 23 prerendered crawler-facing pages dynamic to reach rows a crawler already reaches. ⛔ **FINDING A: `/completed-campaigns` showed the platform's own general fund as an appeal, with a 404 link.** Its query filtered `COMPLETED_STATUSES` alone - no fund exclusion, no `published_at` - and `api/v1/campaigns/route.ts:48-49`, the Load-More continuation, had the IDENTICAL predicate with a comment saying it *"must match the page's first query exactly (docs/147)"*: it did. **They agreed, wrongly.** [VERIFIED 3 ways: source; execution, where the fund seeded `completed`+`published_at NULL` as production holds it rendered **1** href among 12 cards on `?sort=newest` against **0** on the default sort as the control; and the destination, 404 against a real completed campaign's 200.] ⚠️ **WHY `docs/147`'s SWEEP COULD NOT SEE IT**: its rule 1 asks *"who names the raw ACTIVE status?"* and a listing filtering on `completed` names nothing it searches for - **the gap is the shape of the question, not the length of the list**, so the fix is a second question asked the same absolute way, not a tenth allowlist entry (`docs/152`'s lesson one level out). ⚠️ SEVERITY LATENT behind two deliberate acts: [VERIFIED] `completed=0` in production, and the fund cannot auto-complete because `KES.unverifiedCapMinor = 5_000_000` against its `goal_amount = 10_000_000` - collection stops at HALF the goal. ⚠️ A falsifier nearly closed it and did not: `ALLOWED_TRANSITIONS` admits `completed` only from `active`/`last_donor_zone` and reaching those stamps `published_at`, so "a completed campaign always has a page" LOOKED airtight - it is not, because the fund was inserted DIRECTLY as `active` with `published_at NULL` (`docs/147`), [VERIFIED by my own query] still so today. ⛔ **FINDING B: the THIRD surface to silently widen a filter** - `page.tsx:104` was `VALID_CATEGORIES.includes(x) ? x : null` over its OWN 23-entry copy, so `?category=garbage` served everything in silence AND there was no ALIAS table: [VERIFIED live] `/campaigns?category=disaster-relief` returns **1** card and this page returned **12** unfiltered. Fixed with the EXISTING `resolveCategory` + `<FilterNotice>`. ⛔ **THE FIX TOUCHES FIVE CALL SITES AND `docs/146` FORCED IT**: the predicate that COUNTS a group must be the predicate that LISTS it, so excluding the fund from the listing alone would have made the `/campaigns` tab read "Completed 1" over an empty page - the exact defect `docs/146` was reported for. One `completedCampaignFilter()` composing a new `excludePlatformFunds()`. ⚠️ **A GUARD DISAGREED AND THE GUARD HAD DRIFTED**: `completed-statuses.test.ts` rule 4 asserted the LITERAL `COMPLETED_STATUSES` in each file - it named a MECHANISM where the property is *one definition* - so 4 tests failed against a change that STRENGTHENS that property; it accepts either spelling now, with a new test closing the hole (the shared function must itself read the constant and carry both predicates). That inventory also found `/transparency` MISSING from its site list. ⚠️ **GATE 4 FOUND A HOLE IN MY OWN SWEEP: row 2 DID NOT FIRE**, two ways at once - `FilterNoticeDisabled` CONTAINS `FilterNotice` as a substring (`docs/149` §5.1's trap, written the day after reading it) and bare `unapplied` matched the local VARIABLE DECLARATION, so a surface that computes the list and never renders it would have passed (`docs/119`'s `_hasCampaigns` shape satisfying the rule meant to catch it). Each pattern now requires a RENDER or a CALL. 13 rows all behaving, rows 1 and 6 the real production state, rows 12-13 MUST PASS. ⚠️ The SQL was RENDERED not reasoned about (`docs/130`): columns come out QUALIFIED so `docs/101`'s trap does not apply, and `listedCampaignFilter()` renders BYTE-IDENTICAL so none of the nine active surfaces moved. ⛔ Recorded NOT fixed: `/completed-campaigns:187`'s `nextCursor = String(PAGE_SIZE)` is the constant cursor `docs/145` fixed on `/campaigns`, correct ONLY because page 1 is the only page - it arms itself the moment anybody paginates there.** |
| `167-THE-URL-QUOTED-BACK-ASKED-TO-BE-INDEXED.md` | **Started by the owner asking what the "category 'garbage-not-real' is not one we recognize" box means, and what the effect of such words is on a site like this. The words are the VISITOR'S — `docs/45`'s rule quotes the URL back — and answering it found two defects. ✅ FIRST, WHAT IS NOT WRONG, established before anything else: no script runs (`<img src=x onerror=alert(1)>` → **0 dialogs, 0 page errors, 0 injected elements**, rendered as literal text) and the value reaches NOTHING a crawler or chat app quotes — enumerated rather than grepped, **7 occurrences in the whole document**: canonical ×2, router state ×3, the notice ×2, with `<title>`/`description`/`og:*` all fixed. ⚠️ One of my own probes sliced at `</head>` and reported **0 in head**, which reads like containment — `docs/142` in person: `</head>` is at byte 7,536 and the canonical at **27,422**. ⛔ **DEFECT 1, AND A CAP IS NOT THE FIX**: [VERIFIED live on v171 at 390px with a 500-char value] `/campaigns` **4,520px** of horizontal overflow, `/completed-campaigns` **239px**, `/blog` **36px**, against 0px for a short value and 0px with no param. **So the caps I wrote in `docs/164` (40) and `docs/165` (60) were HALF-FIXES** — a flex item defaults to `min-width: auto`, so one unbroken word sets the row minimum however short. Both halves needed: `reportedValue` (ONE cap, in `src/lib/reported-value.ts`) **and** `wrap-anywhere` + `min-w-0` where it renders. ⚠️ `wrap-anywhere` not `break-words`: only `overflow-wrap: anywhere` contributes to min-content sizing. The cap is 40 because it must EXCEED the longest recognisable value (`first-responders`, 16) or a near-miss is truncated — DERIVED from the live category list. ⛔ **DEFECT 2: any string minted an indexable URL.** `?category=garbage-not-real` answered **`index, follow` with a canonical pointing at ITSELF** over the UNFILTERED listing — byte-identical to `/campaigns`, declaring itself a separate document, so anyone can mint unlimited indexable URLs on this domain each rendering a string of their choosing inside our own warning panel, on a site whose public pages name real people. Fixed with `campaignsCanonicalHref(resolved, page)`, which takes RESOLVED params so an unapplied value cannot structurally reach it; it also closed an alias duplicate (`?category=disaster-relief` and `?category=disaster` both self-canonical). ⛔ `campaignsPageHref` KEEPS the raw value deliberately — injection row 9 is the **vacuity attack**: dropping it everywhere satisfies the canonical rule and deletes the notice on page 2. ⛔ **THE SIBLING DEFECT, found verifying the fix**: `q`/`location` are free text so nothing is reported, but they are echoed into the active-filter CHIP at a 100-char cap — an unbroken 100 made that button **898px wide at a 390px viewport** and slid the page **524px** (`?location=` 532px). A chip TRUNCATES, never wraps; now 358px with the clear × reachable and the full value in `title` and the search box. ⚠️ **GATE 4 FOUND THE HOLE IN MY OWN RULE: rows 6, 7 and 8 DID NOT FIRE** — the wrap rules searched the whole file, and the comments I had just written explaining that those classes are load-bearing QUOTE them, so three injections that deleted the class from the markup passed. `docs/116` §4 and `docs/165` §3 both state this and both were read before the file was written. Comments stripped now, with row 15 (class stays, comment stops naming it) and an anti-vacuity row that fails if the stripper stops removing anything. 18 rows, rows 1/2/16/18 the real production state. ⚠️ **§8 TWO MEASUREMENTS WERE VOID**: `pkill` matched its own shell, `ss` is NOT INSTALLED here (so every `ss \| grep :PORT \|\| echo none` printed "none" regardless), the next server died with `EADDRINUSE` into an unread log, and the OLD server answered 200 with `.next` rebuilt underneath it — the browser reported **0 buttons and 0 inputs** on a listing page, which read as "0px overflow, fixed". The tell was the control: the chip was missing on the subject AND the control.** |
| `166-AN-EMPTY-PAGE-THAT-ASKED-TO-BE-INDEXED.md` | **Closes `docs/146` §9.2, which reported this against its own work and recorded the fix as BLOCKED. ⛔ An out-of-range listing page was served **`index, follow` with a self-referencing canonical over zero cards** - and it was WIDER than reported: production has **8** campaigns against `PAGE_SIZE 12`, so there is ONE page and therefore **every page above 1** was an indexable self-canonicalising empty URL, not an exotic `?page=99` probe. [VERIFIED live on v171, with `/settings`'s `noindex, nofollow` as the control proving the extractor can see a noindex.] ⚠️ **THE STATED BLOCKER WAS ANSWERABLE BUT MY FIRST DESIGN WAS WRONG, AND ONLY A QUERY LOG COULD SHOW IT**: `docs/146` said the total would be a FOURTH concurrent query (`docs/87`), so I shared one React `cache()`d count between `generateMetadata` and the page - the pattern `campaigns/[slug]/page.tsx:152` already uses, with a comment asserting it dedupes. With `log_statement='all'`, ONE unfiltered request ran the **ZERO-ARGUMENT cached function THREE times** from three backends inside 2ms (metadata once, the page's two call sites once each - two of them in the SAME `Promise.all` in the SAME render), and the filtered path hit **4 queries**, over the cap. ✅ `cache()` DOES dedupe on `/campaigns/[slug]` (its lookup appears exactly once); the discriminator is **[INFERRED] ISR vs dynamic** and the mechanism is **[UNKNOWN]** - so nothing in the fix depends on it and no comment claims it does. ⛔ **THE FIX ADDS NO QUERY**: `matched` became a THIRD `count(*) FILTER` over the SAME scan as the two tab counts, so the page body went 3 -> 2 and `generateMetadata` spends the freed slot - [VERIFIED by query log] **3 per request on every path, down from 4**. ⚠️ `count(*) FILTER` takes any boolean expression, so the old comment that the filtered count *"keeps its own query because its predicate is built from the request"* was a choice, not a constraint. ⛔ The predicate MOVED rather than being duplicated (`src/db/browse-conditions.ts`, in `src/db/` so the integration suite can EXECUTE it - `docs/107`/`126`/`130`'s move), and the judgement is a PURE function `paginationRobots` because text cannot see which way a branch points (`docs/162` §5.1). ⛔ **`follow` is NEVER withdrawn** (`docs/145` built this pagination so a crawler could WALK it) and **a REAL page keeps `index`** - the blanket *"noindex anything above page 1"* needs no query, is the obvious shortcut, and de-indexes exactly the pages `docs/145` exists to expose; injection rows 2 and 4 fire on both. ✅ Verified by execution against 17 campaigns (two real pages): `?page=2` **index, 5 cards** (THE CONTROL a blanket rule fails) and `?category=medical&page=9` **noindex** (proving the total is FILTER-AWARE, which a total from the unfiltered count fails). 11 injections all behaving, rows 10-11 MUST PASS. ⚠️ **TWO of my own probes/rules were wrong**: the caller-count rule matched `browseCounts\s*\(` and found THREE because `async function browseCounts(` matches too - it was counting the definition as a caller; and the first query-count probe reported **0 for everything** because postgres-js uses the EXTENDED protocol, so the log line is `execute <unnamed>: select` not `statement: select` (Gate 5: the zero was the probe, not the code). ⚠️ **§6 SIX TESTS FAILED AND THE FIXTURE HAD DRIFTED, NOT THE ASSERTIONS**: `page.test.tsx` MOCKS DRIZZLE as a FIFO queue, so it encodes the query SHAPE, which changed from `[rows, tabCounts, count]` to `[rows, counts]`; `mockDb` was updated and NOT ONE assertion changed (`docs/124` §5.1 in person). ⛔ And `matched` now DEFAULTS TO `active` in that mock as FIDELITY: unfiltered, the real aggregate reduces to the listed count, so leaving it 0 would be a result Postgres could never produce (`docs/128` §6).** |
| `168-DENOMINATION-IS-NOT-THE-RAIL.md` | **✅ DEPLOYED v173 2026-11-02 AND IT HAS TAKEN REAL MONEY — receipt `UK2JG0GO0Z`, a donor charged Ksh 650.00 and the USD campaign `keisha-wallace` credited $5.00. The first cross-currency donation here, and the first donation EVER to one of the 8 live campaigns. ⛔ Reported by the owner as "card payments are not available" and it was wider than one page: [VERIFIED] all 8 live campaigns are USD with 0 raised, the card rail answers **503** on dead Stripe credentials and the M-Pesa rail answered **400 WRONG_PAYMENT_RAIL**, so **not one live campaign had a working way to receive money** (KES fund succeeding as the control). Root cause: `CURRENCIES[campaign.currency].gateway` decided TWO questions at once - what the appeal is denominated in, and who may collect it. The rail settles the second itself: [VERIFIED] `payhero.ts:503` sends `amount` with **no currency field at all**, so M-Pesa charges KES as a property of the channel. Fixed by Stripe's presentment/settlement split with GoFundMe's direction of entry, researched not invented. `payhero_payment_requests` now records BOTH legs - `currency`/`amount` are the CHARGE, `credited_*` the CREDIT - and ⛔ **the composite FK MOVED rather than being given up**, from `(campaign_id, currency)` to `(campaign_id, credited_currency)`: the guarantee that a campaign is only ever CREDITED in its own currency is unchanged, only the column carrying it moved. Two properties made it cheap: the amount-match guard needed NO change (it compares charge against charge), and `recordGatewayCharge` is handed the CREDIT so its `critical donation.currency_mismatch` guard still bites. ⛔ **MARGIN IS 0 BPS and that is not timidity**: the platform promises "We take 0%... we receive no part of that fee" in FIVE live surfaces including the share-card image and the Organization JSON-LD on every page, and PayHero performs no conversion of its own, so any spread would be LastDonor revenue and would make that false - raising `FX_MARGIN_BPS` is a COPY change first (market reference: Wise 0%, Stripe 1%, PayPal 3-4.5%). ⛔ **THE FX BOUNDARY IS CROSSED DELIBERATELY AND TIGHTENED**: `fx-quote.server` is listed in `FX_MODULES` (leaving it out would evade the mechanism rather than satisfy it) and rule 2 went from "no FX importer writes money" to "a file that sees a rate and writes money must PERSIST the quote"; staleness now REFUSES the charge instead of skipping a display; rule 3 is untouched - `payment-service.ts` still may not import FX, because re-reading the rate at settlement would move the credit after the donor agreed. ⚠️ **TWO REJECTED ALTERNATIVES worth not reopening**: converting the 8 campaigns to KES (MY recommendation, and WRONG - it destroys the global denomination the FX layer exists for; the owner rejected it correctly), and converting at capture with no schema change (blocked by the amount guard - the row would claim USD 0.38 while PayHero reported 650, so **every converted donation would be rejected unrecorded**). And "just convert 50 KES": KES 50 = **$0.38**, below USD's $5.00 floor, so that exact donation is refused before FX is reached - a Kenyan donor needs ~KES 650 to meet the USD minimum, which is how Stripe behaves too. ⚠️ **GATE 4 FOUND TWO HOLES IN MY OWN RULE, both known traps read the same session**: `includes('fxRateMicro')` did not fire against `fxRateMicroX` (substring, `docs/149` §5.1) and the route's own COMMENT names the key so deleting the property would also have passed (`docs/116` §4). ⚠️ A currency ratchet disagreed and **its premise had drifted, not the code** - it required `currency={currency}` on every `<Money>` on the grounds of "a form that only ever collects a non-USD currency". ⛔ **§10 CORRECTS docs/92 AND docs/147: PayHero's fee is BANDED, not flat.** [VERIFIED across **1,075 paired collections**] 8.90 for 50..472, **12.90 for 500..900**, 17.90 for 1,000..1,300, up to 82.90 - this test cost 12.90. So `payhero-float.ts`'s `PAYHERO_FEE_PER_COLLECTION_KES = 8.9` OVERSTATES remaining capacity above ~KES 472 (reported 154 collections where the 12.90 band gives 106); the alert fires late, not never. Reported NOT fixed. Read §4, §5 and §10 before touching currency, the FX boundary or the float monitor.** |
| `169-DISCOVERY-WAS-NEVER-THE-BLOCKER.md` | **✅ DEPLOYED v174 2026-11-03 (owner overrode the standing do-not-deploy). [VERIFIED live after release] sitemap **50 -> 33** (category 23 -> 6, campaigns 8 unchanged, and the 6 are exactly those holding campaigns); `origin.`/`fly.dev` serve `noindex, nofollow` while **the apex and `www` serve NONE** (the control); key file 200 with exactly the key against a fabricated file's 404; `/donate` still renders its M-Pesa form; de-advertised category pages still **200**; ONE app machine on v174 updated IN PLACE, 0 orphans - no partial rollout. ⚠️ Deployed WITH `--prerender` and that mattered: `deploy.sh` closed with `sitemap: 8 campaign URL(s)`, the discriminator proving the BUILDER reached the database - without it this change bakes **19** URLs, not 42. ✅ **§8 THE KEY VALIDATES AND THE 200 PATH HAS EXECUTED** (2026-11-03, same day) - **this row used to end "key validation is [UNKNOWN] and only Bing Webmaster Tools can show it", and both halves were wrong.** The first post-deploy probe really was VOID (real key 202, wrong-key control 202) but the cause was that it ran from the SANDBOX, not that the API cannot discriminate. Re-run from the production machine with the key as the only variable: real key **200**, wrong key **202**, real key + foreign URL **422** *"not related to your **verified domain**"* - so **200 is the discriminator, 202 carries no information** (a fabricated host that does not even resolve also answers 202). Stable 200/200/200, key file 200 with the exact key. ⚠️ Why the earlier probe saw 202 is [INFERRED] - likely async key-file fetch on first sight, ~40 min apart - and nothing depends on that. ⛔ **Verified WITHOUT publishing a production campaign, deliberately**: the queue holds 15 `under_review` and **12 have `creator_id NULL`** (machine-written appeals about real named people, the `docs/116` §8 class `docs/148` retracted), and which of those goes public is an editorial call, not an audit's. Instead a LOCAL production-mode build (`next start`, so the `NODE_ENV` guard does not short-circuit) with a seeded `under_review` campaign **on an already-live slug** (`tuan-nguyen`), so the hardcoded `INDEXNOW_ORIGIN` submits real live URLs. Real route, real admin session, `PATCH {"status":"active"}` -> 200 -> `seo.indexnow_submitted` `outcome: "submitted"` `detail: "HTTP 200"` `submittedCount: 3`. ⛔ **With the gate's CONTROL, because "fires on approval" is also satisfied by "fires on everything"**: the same campaign driven `active -> draft -> active` wrote two `campaign.status_changed` rows, preserved `published_at`, and left the `seo.%` count at exactly **1**. ⚠️ `NODE_ENV` was NOT readable from `/proc/<pid>/environ` (Next assigns it in JS, and two worker pids disagreed - `docs/156` §6's moving-pid trap); settled behaviourally from `docs/64` instead - the dev CSP adds `'unsafe-eval'` + `ws://localhost` and the local `script-src` carried neither, identical to production's. ✅ **§8.4 AND IT HAS NOW RUN IN PRODUCTION, on a real approval** (11:32:45Z) - the owner named the campaign (`help-maksym-…`, the one queue row with a real organiser and a substantial story; the 12 with no organiser are untouched), and the deployed route wrote `seo.indexnow_submitted` `outcome "submitted"` **`detail "HTTP 200"`** 601ms after `campaign.published`, so §8.1 holds on the deployed path too. `live_published` 8 -> 9, `under_review` 15 -> 14; page **200** (fabricated slug 404 as the control), `index, follow`, self-canonical, on `/campaigns`; organiser notification `email_sent: true` with a link that resolves (`docs/118` holding on a live row). ⚠️ **The admin session was MINTED on the machine with its own secret, not signed in** - the standalone image bundles `next-auth` into its chunks and pulling `NEXTAUTH_SECRET` into a sandbox would have been a credential exposure to run a test; pure-Node HKDF-SHA256 + `dir`/A256CBC-HS512 with `kid` omitted, and ⛔ **the encoder was proven BEFORE use** by round-tripping it through the real `@auth/core/jwt.decode` with a wrong salt and a wrong secret as controls (both `JWEDecryptionFailed`), with the drive script refusing to PATCH unless `/api/auth/session` said `role=admin` and sending a cookie-less PATCH as a control (**401**). ⚠️ **Two ISR surfaces lag and neither is a defect**: the route revalidates the slug, `/campaigns` and `/` - NOT the sitemap (3600s) or the category page (300s); the sitemap still read `33/8/6` at +2min while the category page **healed at +5m30s**. So IndexNow announces a page the sitemap has not caught up with, by design. ✅ **§8.5 FIRST LIVE INSTANCE OF THE §5 FLAPPING, now OBSERVED** - `family` was one of the 17 empty categories dropped and now holds one; the predicted `35/9/7` was recorded before measuring and read exactly that at 11:56Z. ⚠️ **Read 1 of 4 still said `33/8/6`** - stale-while-revalidate served the expired entry and only SCHEDULED the refresh, so a single read would have reported "the sitemap never updated" (`docs/119`'s two-request rule). ⚠️ The lag was **~24 min, not ~60**, because the ISR clock runs from when the cache ENTRY was generated (around the v174 deploy), not from the data change. Invariant checked BOTH ways with the sum as the control: all 9 advertised campaign URLs **200**; all 7 advertised category pages 200 and non-empty, cards summing to exactly **9** (= the live count, `medical` 3 + six 1s); and the de-advertised `education`/`memorial`/`first-responders` **200 with 0 cards** - advertisement moved, rendering did not. ⚠️ My own first count was wrong: `grep -c` counts LINES and this HTML is minified, so it reported `cards=1` for every category including `medical`. ✅ **§8.6 A SECOND PRODUCTION APPROVAL, so the key finding has TWO independent confirmations on the deployed path** - `help-john-recover-after-a-car-accident` (12:06:29Z), `outcome "submitted"` `detail "HTTP 200"` 821ms after `campaign.published`. `live_published` 9 -> **10**, `under_review` 14 -> **13**. `/campaigns` reads **"10 active campaigns · Each one reviewed before going live"** against **10** rendered cards, so `docs/146`'s count-equals-listing and `docs/148`'s approved==published invariants both hold at 10/10. ⛔ **ONE human row was deliberately LEFT in the queue**, and that is recorded rather than silently skipped: `name-the-person-and-what-happened` is a TEST row - its title is the create wizard's own field prompt verbatim and its body is *"Tell their story"* ×24 (375 chars) - and §2.3's finding is that Google crawled four REAL pages and indexed none, so adding placeholder text to the sitemap and announcing it to IndexNow is the opposite of the remedy. It stayed **404** after the approval, which is also the control proving one row was approved and not both. ✅ The sitemap reached the predicted **36/10/7** at 12:57Z (all 10 advertised campaign URLs 200; the placeholder absent from the sitemap AND 404 on its page across all five reads - the control holding on both ends). ⚠️ **Read 1 of 5 was stale AGAIN - the THIRD time in one day**, so treat a single sitemap read as worthless. ⚠️ TWO of my own probes failed first and both read as ABSENCE: `<script.*</script>` is greedy and swallowed the whole minified document, so the tab counts and the empty-state check came back empty for the subject AND the control; redone non-greedily in node, and the tab BADGES remain unverified (the header count is what was read). ⛔ STILL OPEN: only the 200 path was ever executed; whether Bing indexes anything is [UNKNOWN] - `submitted` means received. ⚠️ CORRECTS MY OWN DIAGNOSIS FIRST: I reported that Google had never discovered this site because nothing submits the sitemap. Wrong - `robots.ts:131` emits `Sitemap: https://lastdonor.org/sitemap.xml` and Google reads that directive out of robots.txt unprompted, so **the channel always existed**; the hand-submission gave us the REPORT, not the channel, which is why it showed all 50 URLs instantly. ⛔ **CORRECTED 2026-11-05 (`docs/173`): this row used to say "Google knows **60 URLs** and has indexed **ZERO**", and that was a MISREADING of the Page Indexing screen — 60 is the NOT-INDEXED count and **26 URLs ARE INDEXED** (known = 86). The seven-reason breakdown below is unchanged and still correct; the framing was wrong, and it propagated to NINE places.** [VERIFIED from Search Console] **54 of the 60 not-indexed URLs are ones we never wanted indexed** (18 noindex, 8 robots-blocked, 6 canonical duplicates, 2 redirects, 20 stale 404s), and of the **4** real pages it read, it indexed none. So nothing technical blocks indexing (robots allows, meta is `index, follow`, canonicals self-reference, 50/50 sitemap URLs 200+indexable over 100 fetches): **Google crawled and declined**, which is the profile of a new domain with no inbound links and thin inventory, not a defect in code. ⚠️ 8 of the 20 404s are nameable and all correctly gone (`docs/116` §8's five, `docs/148`'s sixth, `/campaigns/category`, the general fund) - ⛔ and must STAY 404, never 410, because an `under_review` campaign can still be approved. ⚠️ Googlebot-rate-limiting REFUTED: the middleware matcher covers only `/dashboard`, `/notifications`, `/profile`, `/admin`, `/api`, so no public page is rate limited. **BUILT: IndexNow** (`src/lib/indexnow.ts`), reaching Bing/Yandex/Seznam/Naver/Yep - ⛔ Google does NOT participate. ⚠️ **The first endpoint probe was VOID**: a bare GET to ANY path on `api.indexnow.org` answers 400 including a fabricated control (`docs/135` §5); with full parameters it discriminates and **`/submit-bulk`, which a widely-copied guide recommends, is NOT a real endpoint** (Edge HTML 400, identical to the control) while `/indexnow` answers a JSON API error. The POST field names are confirmed BY THE SERVER - a well-formed body with a bad key reaches key validation (403) while one missing `urlList` is rejected at parse (400, *"The urlList field is required."*). ⛔ **THE KEY APPEARS IN THREE PLACES AND ALL THREE MUST AGREE** (filename `public/<key>.txt`, its contents, the payload field); any divergence is a 403 with NO symptom on this site, so rule 1 reads the file off disk. ⛔ One foreign URL loses the WHOLE batch to a 422, so the builder FILTERS. ⛔ NO feature flag (`docs/123`'s nine silent days), only `NODE_ENV`; every production attempt writes an audit row (`docs/136` §4.1); `submitted` means RECEIVED, never indexed. **BUILT: `noindex` on `origin.lastdonor.org` and `lastdonor.fly.dev`** (`docs/142` §7, open since 10-29) - ⛔ headers not a redirect, because `docs/66`'s cron Worker targets `fly.dev` and `origin.` is grey-clouded on purpose; `www` deliberately left indexable. ⚠️ Next's `has.value` semantics were read from ITS SOURCE, not its docs (which only say "a regex like string"): `prepare-destination.js:104` is `new RegExp("^" + value + "$")` - **anchored**, host lowercased and port-stripped. [VERIFIED BY EXECUTION across 8 hostnames] the apex and `www` get NO header while both duplicates, their uppercase and ported forms, get `noindex, nofollow` - **the apex row is the control that makes the rest mean anything**, since the blast radius of a wrong pattern is de-indexing the whole site. ⛔ **§5 ALSO BUILT, AND IT REVERSES A RECORDED OWNER DECISION** (`docs/46`, re-affirmed `docs/144`): empty category pages are no longer advertised. I first proposed it without reading `homepage-categories.test.ts:216-228`, which recorded *"the owner's instruction was explicit... keep the 23 in the sitemap"* and called dropping them "the obvious tidy-up" not to do; I halted on that and the owner reversed it explicitly. `docs/46`'s four reasons are PRESERVED in `sitemap.ts` because none was refuted - they were outweighed by 17 of 23 categories being empty (⛔ the "60 URLs known and ZERO indexed" half of that premise was the misreading corrected above — **26 are indexed**; the decision stands on the category half, which was verified independently), and **the flapping cost is accepted, not solved**. ⛔ The PAGES are untouched - `generateStaticParams` still builds all 23 and each answers 200. ⛔ NOT paired with `noindex`, which would be the sitemap contradiction `campaign-visibility.ts` names. ⛔ **The invariant**: an advertised category renders >=1 campaign - the sitemap's test (`LIVE_SITEMAP_STATUSES` + `published_at`) is STRICTLY NARROWER than the page's (`listedCampaignFilter()`), so it can under-advertise and never advertise an empty page, and a `completed`-only category is correctly dropped; a new test DERIVES both status lists from source so either drifting fails the build. ⛔ **`campaignsLoaded`, never `newestByCategory.size`**: an empty map means 'no live campaigns' when the read succeeded and 'we never asked' when it failed, and collapsing them drops all 23 on any DB failure - `sitemap.test.ts` ALREADY had a test *"keeps every category landing page"* on failure, so three signals agreed before a line changed. [VERIFIED live across 23 pages] **6 hold campaigns, 17 empty**, and the 6 sum to exactly the 8 live campaigns (the control); predicted sitemap **50 -> 33**. ⚠️ **I predicted ONE test would break and FOUR did** - three asserted the editorial-date fallback on entries that no longer exist, and reading them CHANGED my design for the empty-database case. Injections 10/10. ⚠️ Injections 12/12 and 6/6 - **one row of each was initially misread**: the IndexNow row was VOID not a hole (it mutated a TYPE union member and **vitest does not typecheck**, `docs/162` §6, so the anchor matched and the sha changed while nothing a runtime assertion sees moved), and the hosts row FIRED where I predicted green because **my expectation was wrong** - `^.*origin\.lastdonor\.org$` really does match `xorigin.lastdonor.org` (`docs/163` §5.2's shape).** |
| `170-A-STRANGERS-FACE-UNDER-A-REAL-NAME.md` | **✅ DEPLOYED v175 2026-11-04 AND VERIFIED LIVE (§10): every `<img>` on four pages classified by unwrapping `/_next/image?url=` — `/campaigns` 10 images = 2 organiser + 8 panel + **0 third-party**, and the two reported cases (`keisha-wallace`, `danielle-sutton`) now render *Essential Needs* and *Medical* panels. ⚠️ A crude `grep -c unsplash` on the same page reports **7 and that is NOT a defect** — `CampaignHeroImage` is a client component taking the raw column as `src`, so the third-party URL is serialized into the RSC flight as a hydration INPUT; it is never a rendered `src`, never in the sitemap, never in the share card. **Count the `<img>` elements; a string search cannot tell an input from an output.** ⚠️ The two organiser photos were SUSPECTED (one is a car crash, which looked like a news image laundered into our bucket, defeating a predicate that infers provenance from hosting) and REFUTED two ways: there is **no upload path anywhere in `src/lib/news/` or the crons**, and both are `campaign-photos/<uuid>.jpg` on exactly the two slugs `docs/169` §8.4/§8.6 recorded as the only campaigns with a real organiser. ⛔ 8 of 10 published campaigns rendered a photograph of somebody who is NOT the person named beside them** — 7 Unsplash stock, 1 generic SVG, against 2 real organiser photos — with the person's name in the `alt`. Two opened at full size: a **toddler holding a toy camera** under *"Keisha Wallace Fights to Keep Her Four Kids Off Atlanta Streets"*, and a **male doctor, arms folded** under a woman's MS appeal. Not an accident: `CampaignHeroImage` carried a **curated pool of 115 stock photos** documented as *"emotionally matched to category"*. `docs/141` §5 raised it and left it open; `docs/151` noticed the doctor in passing. ⚠️ **STARTED FROM A WRONG PREMISE, which is the transferable part**: the owner asked for better brand images *for the Google Images tab*, and ten generated illustrations could never have appeared there — [VERIFIED] they were on no page at all (⛔ this row also said "zero pages are indexed" — corrected 2026-11-05, **26 are**; `docs/173`), and a brand-name image search returns images whose PAGE is about the brand. Asking *what will Google actually show* is what found the live defect. ⛔ **THE FIX HAD TO MOVE INTO THE RENDER PATH**: the stock fallback ran in `onError`, which executes **only in a browser**, so the pool was invisible to crawlers AND every stock URL Google would index came straight from `hero_image_url` — changing what the error handler falls back to would have changed **nothing** about what is indexed while looking correct on screen. Owner decision: a campaign with no photograph **from its own organiser** shows a designed brand panel depicting nobody. One decider, `src/lib/campaign-hero.ts`. ⛔ The predicate can only fail toward the panel, never toward a stranger's face — **do not invert it into a denylist of stock hosts**. ⚠️ The **alt moves with the image** (a panel captioned with a named person's crisis is the same inaccuracy one layer down), so the resolver returns both. 23 panels at 8–12KB (vs 40–53KB), rastered in Chromium at dsf 2 and downsampled — **not** SVG (`system-ui` + an emoji glyph is what the old ones used, the `docs/95` trap) and **not** per-request (`docs/112` §7's 502, twelve times per listing). ⛔ The share card had it too: `resolveHeroSrc` answers a FORMAT question and passes Unsplash happily, so provenance is decided in `ogCardModel` **before** it, returning `null` not the panel (a `.webp` panel would reintroduce the 502). ⚠️ **Nothing asserted `heroSrc` at all** — that change passed 19 existing tests because none looked at it. ⚠️ A test was **holding the defect in place** for the third time (`docs/109`, `docs/150`): its first assertion was *"renders the original image source on initial load"*. 4 injections all behave, incl. row 3 (resolution back in `onError`, 28 failed) and a MUST-PASS comment row. The 115-image pool and its generator are **deleted**, not orphaned. ⛔ **This does NOT get anything indexed** — and the blocker is **External links: Total 0** (Google's own Links report), not "zero indexed pages", which was the misreading `docs/173` corrects.** |
| `171-BRAND-EXPLAINERS-AND-AN-IMAGE-SITEMAP.md` | **✅ DEPLOYED v175 2026-11-04 AND VERIFIED LIVE (§10): all three rules hold on the running site — 8/8 explainers **200 `image/webp`** (fabricated slug 404 as the control), 3/1/2/1/1 figures rendered on the five routes with 0 broken and `/privacy` at 0 as the control, and 8 explainer `<image:loc>` inside 18 total. §10.2 closes the 390px gap this doc left open: **0px horizontal overflow on all five** (measured `isMobile: false`, `docs/128` §5), heights 6,165 / 5,695 / 4,645 / 4,097 / 1,854px. ⚠️ §10.3: **Next emits `<image:loc>` RAW with no XML escaping** (`resolve-route-data.js:111`), so one `&` in a hero URL invalidates the WHOLE document and Google rejects every URL in it — checked by PARSING the live XML (18 locs, 0 bare `&`, 0 pointing off our hosts) with a control proving the parser rejects a malformed copy; and it is unreachable from our uploader, since `getPublicUrl(path)` with no options builds no query string and a transform would use a `render/image` path that fails the prefix. **Eight square explainer graphics ABOUT the company** (how giving works, how a campaign is reviewed, what the fee is), the sibling of `docs/170`: that one answered *what picture stands in for this appeal*, this one answers *what does a search for the brand show*. ⛔ **THE CONSTRAINT EVERYTHING FOLLOWS FROM: an image on no page is never indexed** — Google Images indexes images on pages it has CRAWLED, so a `.webp` in `public/` reaches nobody. Three rules enforce it: every entry names a route that EXISTS on disk, that route actually RENDERS `<BrandGraphicsFor>` for itself, and that route is IN the sitemap. ⚠️ `<BrandGraphic>` is a SERVER component deliberately — `docs/170`'s lesson, where a decision in a browser-only `onError` path was invisible to Google while looking correct on screen. ⛔ A REGISTRY (`src/lib/brand-graphics.ts`), not eight `<Image>` tags: the component, the sitemap and the tests need one answer, and alt text in JSX beside a sitemap building its own list is the `docs/138`/`docs/146`/`docs/165` drift shape; the generator asserts at run time that its design set matches the published set. **1200×1200, not the OG card's 1200×630** — a share card gets a fixed-ratio slot from the platform showing it, while a Google Images result is a TILE IN A GRID where a square carries more pixels at the same width, and unlike an OG card these are opened and read (verified legible at 180/240/320px). ⛔ **FOUR CLAIMS DELIBERATELY ABSENT**: payment by card (503 on dead Stripe, `docs/161`); any completed payout — *we send the money*, *reaches the family* — because [VERIFIED] 0 withdrawals and 0 Connect accounts, so the release GATE is drawn and the payout is not; a percent-plus-fixed rate, ours or a competitor's (`docs/116` §5 — an image lives outside `fee-claims.test.ts`'s glob so the rule is RESTATED rather than left to the gap, and a comparison graphic was dropped for it); and donors receiving impact updates (0 rows, `docs/142` already deleted it from `llms.txt`). ⚠️ **TWO ACCURACY ERRORS I WROTE AND CAUGHT BY RE-READING THE CODE, neither catchable by any rule**: *"give with your phone number alone"* is false (`canSubmit` demands an email, `docs/151`), and *"both ways a campaign can be created"* is false AND stale (`docs/116` §4 found a third) — a claim can be wrong without being dramatic, and the check is reading the code again, not the sentence again. **IMAGE SITEMAP**: `images` on pages with graphics (paired by DERIVING from the registry) and on EVERY campaign URL, closing the owner's second ask — ⛔ resolved through `resolveCampaignHero`, NOT `hero_image_url`, because that column still holds the third-party photograph the page no longer shows, and advertising it would point Google at somebody else's domain; ⚠️ it costs NO extra query (`heroImageUrl` added to the select that already runs, keeping `docs/87`'s cap). 6 injections all behave incl. a MUST-PASS comment row; ⚠️ every forbidden-claim rule is a `not.toMatch` so an empty haystack satisfies all of them (`docs/163` §5.1) — there is an explicit anti-vacuity control. ⚠️ Three self-inflicted defects recorded: a BACKTICK in a comment inside a template literal ended the string (`docs/138`'s trap one layer over), the headline orphaned a word, and an import landed INSIDE a multi-line import because the insertion rule took the last line starting with `import ` (a bare `import {`). ⛔ **This does NOT get anything indexed** — and the blocker is **External links: Total 0**, not "zero indexed pages" (corrected 2026-11-05, `docs/173`).** |
| `172-SUPABASE-SENT-NOINDEX-ON-EVERY-UPLOAD.md` | **Started by the owner asking how we ensure every uploaded campaign image has a lastdonor URL that gets indexed. The answer was WE DID NOT, and establishing why found a defect neither half of the question predicted: ⛔ **Supabase Storage stamps `X-Robots-Tag: none` on every public object** — Google's own definition of `noindex, nofollow`, and the mechanism it documents for blocking IMAGE indexing — while `sitemap.ts:388` advertised organiser photos by their raw Supabase URL. So every campaign photograph was announced to Google at an address Google is told to ignore. [VERIFIED 3 ways: live headers on both real uploads; source; and Google's published spec], with two controls proving the probe reports absence (our own panels and explainers carry no such header). ⚠️ **THE FALSIFIER HELD AND NARROWED THE CLAIM**: `/_next/image` does NOT forward the header, so the PAGE was always fine — `lastdonor.org/_next/image?url=…`, our domain, indexable. Only the SITEMAP pointed at the forbidden URL, and that is recorded rather than inflated. `docs/142`'s shape again (a rule on another surface silently negating what we publish). FIX: a `/media/[...path]` route handler plus a first-party path from `resolveCampaignHero`; the sitemap needed NO change because `absoluteImage` already prefixes a relative path. ⛔ A route handler NOT a rewrite — a rewrite proxies the upstream response and **the entire defect is a header**, so every header here is written explicitly. ⛔ OUTSIDE `/api/`, which robots.txt disallows for every agent group bar `/api/v1/og/`. ⛔ The mapping is TOTAL over what `isOrganiserPhoto` accepts, because `/api/v1/upload` takes a caller-supplied folder and a mapping knowing only `campaign-photos/` would let such a hero quietly keep its Supabase URL. ⛔ It FAILS TOWARD THE PANEL (traversal, `verification-documents/`, `info-request-responses/`), preserving `docs/170`'s direction. ⚠️ NO new bandwidth — the optimizer already proxied these bytes, which is exactly why the header is absent on row 4. ⚠️ **THREE tests were holding the old URL in place** and were REPOINTED not deleted (`docs/109`, third instance), and ⛔ the sitemap fixture had **no `heroImageUrl` field at all**, so no sitemap test had ever exercised a campaign with a real photograph — which is how this went unnoticed. ⚠️ My own first test expectation GUESSED the fixture UUID instead of reading it, and the test caught me. 5 injections all behave incl. the real production state measured by both the resolver and the sitemap rule, sha256-verified restores.** |
| `173-SIXTY-WAS-THE-NOT-INDEXED-COUNT.md` | **⛔ CORRECTS A NUMBER NINE SURFACES REPEATED. `docs/169` §2 read Search Console's Page Indexing screen as *"Google knows 60 URLs and has indexed ZERO"*. **60 is the NOT-INDEXED count; 26 URLs ARE INDEXED** (known = 86). ⚠️ The misreading is instructive: the seven-reason table beneath the tiles breaks down ONLY the 60 and sums to exactly 60, so **the breakdown corroborated the headline and made it look like a total** — a table that adds up is not evidence it covers everything; the missing check was reading the other tile. ⚠️ The screenshot reads **"Last update: 23/10/2026"**, predating the 11-03 reading, so the 26 was on screen then too — a misreading of the same data, not a change in it. ⛔ **It overturns half the premise of `docs/169` §5**, which REVERSED a recorded owner decision (`docs/46`/`docs/144`) citing that number; the decision is **left standing** because its other half (17 of 23 categories empty) was verified independently, but every surface now says so rather than being quietly repaired. **THE REAL PICTURE: 26 indexed, and only 4 pages in "Crawled – currently not indexed" — the sole genuine declination.** 56 of the 60 are correct by design or correctly dead. ⛔ **THE BINDING CONSTRAINT IS `External links: Total 0`** (Google's own Links report) — crawling is NOT the problem and must stop being investigated as one: **1.88k crawl requests in 90 days**, robots.txt valid, sitemap read Success. ⚠️ **The report is 13 days stale**, so 26/60 predate v174, v175 and both approvals; the sitemap was last read 3 Nov showing 50 discovered against 36 served today. ⚠️ `www.lastdonor.org` answers **200 with no redirect** (deliberate, `docs/169` §4) which is the 6 "Alternative page with canonical" — and the `www` URLs in the Links report are NOT us emitting them: all three listing pages emit **0** absolute `www` URLs and `src/`+`public/` contain none, so [INFERRED] they are links Google found while crawling `www` itself. ⛔ **THE DEFECT: `/newsletter` was never advertised** — 200, `index, follow`, self-canonical, 318 words, linked from the footer on EVERY page (**36 internal links, tied with the homepage as the most-linked URL on the site**) and absent from the sitemap since 2026-10-29, with no mention in `sitemap.ts`. Root cause is `staticPages` being a HAND-WRITTEN list nothing compared to reality — `docs/119`/`124`/`144`/`146` make that a class, so the fix is a rule. ⛔ **The guard EXECUTES the route** (empty fake DB ⇒ `sitemap()` yields exactly the static section) rather than regex-matching the array literal, and has **NO hand-written exclusion list** — a route is exempt only if `robots.ts`'s own `PRIVATE_PATHS` disallows it or its page **or any ancestor layout** declares `index: false`. ⛔ **The ancestor walk is load-bearing**: `/login`, `/login/reset-password` and `/register` inherit it, so a page-file-only check calls correct code broken. ✅ **The predicate was validated against production BEFORE becoming a test** — all 76 static routes fetched live, and the 8 served `noindex` are precisely the 8 it flags among 200s, **zero false positives** (`docs/156`: a guard that models a property incompletely enforces the opposite). 4 mutations all behave, and **the production state is itself the mutant**. ⚠️ **TWO mutation rows were void and neither looked it**: an anchor miss, and `Tests no tests` — a COLLECT failure, which `docs/124` §5.1 and `docs/138` §6.1 both record as reading like zero failures; the harness now refuses to score a row whose file sha did not change. ⚠️ **FIVE external index probes were VOID and four would have read as "nothing is indexed"** — WebSearch has no `site:` operator, Bing (HTML, RSS and via WebFetch) returned results **uncorrelated with the query**, DDG bot-blocked with HTTP 202. ⛔ **Only the FABRICATED-domain control exposed it** (it returned word games); a positive control was necessary and NOT sufficient, because a garbage engine answers that plausibly too. Read §1.2 before citing `docs/169` §5, and §5 for what is still [UNKNOWN] — including WHICH 26 are indexed.** |
| `174-ROUND-UP-AT-THE-MOMENT-OF-GIVING.md` | **✅ DEPLOYED v177 2026-11-05 AND VERIFIED LIVE (§5)**: in-place `Updating machine config` on the baseline machine id, ONE app machine on v177 read twice, 0 orphans, and **20 loads of `/donate` giving one chunk hash** that differs from the baseline — a check that genuinely discriminates here, unlike `docs/165` §10.1's server-only change. Driven in Chromium at 390px: `650` offers **"Round up to Ksh 700.00"**, taking it sets the field to `700` and the pay button to **Ksh 700.00**, and all six KES preset tiles are silent **including the Ksh 50 floor** — against `101 → Ksh 200.00` as the control that stops "silent" passing by being blanket, and 0px overflow. ⚠️ `'Round up'` is **0 in the `/donate` HTML** and that is expected, not a failure: the control is conditional, so the copy is in the client chunk (present exactly once, with a fabricated string as the absence control). ⚠️ **My floor-tile control DID NOT RUN and nine assertions passed around it** — the tiles render `Ksh 50`, not `Ksh 50.00`, because `<Money>` drops cents on a round figure, so the selector could never match; **an unrun control is not a pass**. ⛔ Still unchecked: **the pay button has never been pressed on a rounded figure**, so no money has moved through it. **The owner asked for Acorns-style round-ups (accumulate spare change in a LastDonor balance, distribute algorithmically). **One quarter shipped**; the other three are recorded with the reason each is not built. ⛔ The idea needs FOUR mechanisms and [VERIFIED] three are absent and one is a stub: no transaction-data vendor exists (`payhero.ts` exports only `initiateStkPush`/`getTransactionStatus`/`getWalletBalance`); no donor balance table among the 38; `fund_pool_allocations` holds **2 rows, both pending, 0 targeted, 0 disbursed**. ⚠️ **THE FALSIFIER CHANGED THE CLAIM**: I was forming "there is no recurring collection at all" and `payment-service.ts:130-158` REFUTED it — subscription-renewal handling is real and complete. The narrowed statement is that **all of it is Stripe and Stripe is down**, while on the working rail `validators/payhero.ts:20-23` says *"an M-Pesa STK push is a single authorised debit, not a mandate"*. ⚠️ **THE OWNER CORRECTED MY FRAMING and was right**: LastDonor never takes possession, money sits with the PSP. Checking it refined the PayHero half — [VERIFIED `docs/92`:254-255] collections settle to the **National Bank paybill**, `payment_wallet` **404s** so the only readable wallet is the fee float (which is DEBITED), and that channel is on an account **shared with BETWOIN LTD**. So there is no per-user wallet primitive to accumulate into. ⛔ **THE FEE STRUCTURE DECIDES THE DESIGN**: [VERIFIED `docs/168` §10 across 1,075 collections] the fee is per COLLECTION and BANDED, so a standalone KES 50 round-up costs 17.8% and needs its own PIN — the friction-free accumulation the model is named for is exactly what M-Pesa cannot do — while rounding an EXISTING donation 650→700 stays inside one band and moves the fee not at all. ⚠️ *Nearly* free, not always: 450→500 crosses a band, which is why **no fee claim appears in the UI**. ⛔ **IT ROUNDS THE CREDIT, NEVER THE CHARGE** — rounding the charge takes more from the donor and credits the campaign the same, i.e. a spread, which falsifies the "we take 0%" promise in five live surfaces (`docs/168`); a mutation pointing the control at `billedMinor` fails the cross-currency test. ⛔ **THE FLOOR TILE IS NEVER OFFERED A ROUND-UP** — found by a test that expected every preset to be silent and was not: KES 50 is not a multiple of KES 100, so the bare arithmetic offered to DOUBLE the smallest gift the platform accepts, aimed at the donor who chose the cheapest tile. Correct arithmetic, bad behaviour; withheld below one full step, a rule derived from the step rather than an invented percentage. ⚠️ **A GATE-4 PROBLEM IN MY OWN MODULE**: the maximum guard **cannot fire** through `roundUpOffer` today (both maxima are whole multiples of their step), so a test driven only through the public function would pass with it deleted — the arithmetic was split into `nextRoundFigure(amount, step, max)` to make the branch reachable, with the divisibility fact pinned. ⚠️ **TWO of my own test expectations were wrong, not the code** ($4.30 is below USD's $5.00 floor; the floor-preset case). 24 unit + 4 DOM tests; **7 + 4 mutations, all behaving**. Read §1 before reopening recurring donations and §2.1 before touching the control.** |
| `175-THE-LEDGER-CLAIMED-A-CHARGE-THAT-HAD-NOT-HAPPENED.md` | **✅ DEPLOYED v178 2026-11-05, with ALL TEN refusal states driven against it (§6.1): 0 of 10 assert a charge, 0 of 10 render without a message, and `outcome-unknown` is the only one that latches the pay button — the discriminating control proving the probe reads ten states rather than rendering one thing ten times. ⛔ Nothing reached the money rail: each state was injected at the browser boundary with the route's own verbatim envelope. ⚠️ **The page chunk hash did NOT change and that is not a failed deploy** — the form lives in a SHARED chunk (`3832-e74ceda7023c6169` → `3832-156d455ba476b09c`), which is `docs/165` §10.1 restated and reached for anyway. ⚠️ **And `grep -oc` counts LINES, so on minified JS it can only return 0 or 1** (`docs/169` §8.5, second time); both counting mistakes made a working deploy look like it had not landed. ⚠️ **The message count in this doc was SIX and is NINE** — seven in the route, two in the client; the undercount was a case-sensitive grep missing three refusals that open with a capital *"Nothing has been charged"*. Found by looking at a screenshot (the fifth such catch after `docs/121` §10.1, `docs/139` §7, `docs/152` §4b, `docs/160` §3.1), and ⚠️ raised in conversation only — never written into `docs/174`, which is why that doc now carries the pointer.** ⛔ `MpesaDonationForm`'s ledger said **"Total charged today — Ksh 650.00"** with its refusal **36px below** saying *"…and nothing has been charged"*. This is `docs/161` §4.1 **on the other form**: that doc measured the identical contradiction at 95px on the CARD form and fixed only that one — so the fix landed on the rail that cannot take a payment at all, while the rail that has collected every shilling this platform holds kept the defect (`docs/109`/`docs/150`/`docs/152`'s shape). [VERIFIED 3 ways] source (`</dl>` `:875`, `error` `:877`, button `:901`, and the figures key on `withinBounds` not on `error`, so they never blank); **six** reachable messages say *"nothing has been charged"* (four in the initiate route, two in the component); and execution **paired** on live v177 — refusal present at 36px against a CONTROL reading `null`. ⛔ **No request reached production**: the initiate call was aborted in the browser, firing the component's own `catch` at `:379`. FIX: `Total charged today` → **`Total to pay today`**; the figure is deliberately NOT blanked (`docs/161`: a donor who retries wants their amount) and there is no monthly variant, because an STK push is a single debit not a mandate. ⛔ **The guard is a SWEEP over every `*DonationForm.tsx`**, because `DonationForm.ledger.test.tsx` already pinned this property and could never have caught it — it renders ONE component. ⚠️ **Gate 4 found TWO holes in my own rules**: rule 3 asked whether the ledger renders *any* money and each ledger has **three** `<Money>` elements, so blanking the total left two and it passed; rule 4 asked whether the file contains `role="alert"` **anywhere** and both forms carry others on their waiting/failed screens. Both now check the property — the **total row's own `<dd>`**, and a refusal **positioned between the ledger and the pay button**. 9 mutations all behaving (row 1 = the real production state, row 2 = `docs/161`'s regression, rows 7-8 MUST PASS so the rule checks the property not today's copy). ⚠️ **TWO tests held the old copy in place** (the fourth instance after `docs/109`/`docs/150`/`docs/170`) — and `money-currency.ratchet.test.ts:272` is the instructive one: `indexOf` returned **-1**, so `slice(-1)` silently became the single character `'\n'`; it failed loudly this time, but a different label length could as easily have sliced a region that passed. Both now find the row structurally.** |
| `176-A-HASH-CANNOT-PROMISE-THREE-DIFFERENT-PICTURES.md` | **✅ DEPLOYED v179 2026-11-06 AND VERIFIED LIVE (§11): `/campaigns` renders **8 treated plates, 0 old flat panels, 0 third-party**, 2 organiser photos untouched; all **69** plate files 200; three detail pages 200 with a plate, the panel `alt` and a share card **200 image/jpeg** (no `docs/112` §7 502). In-place `Updating machine config` on the **baseline machine id**, one app machine on v179 read twice, 0 orphans, and `--prerender` closed with `sitemap: 10 campaign URL(s)` proving the builder reached the database. ⛔ **The decisive control is a DELETION**: the old `medical-panel.webp` now **404s**, which a deploy that added files without carrying the removals would serve 200 — that is what proves the image set was REPLACED. ⛔ **§4's collision is now OBSERVED, not computed**: the three live `medical` cards render `-1`, `-1`, `-3`. ✅ And cross-surface stability held on live data — `danielle-sutton` is `medical-panel-1` on its card AND its detail page. ⚠️ I GUESSED a detail-page slug from its title and got 404 on the page and its share card, which reads exactly like the deploy breaking both; the real slugs are short (`keisha-wallace`) and reading them from the listing gave 200 on every one — **a fabricated URL and a broken feature return the same status code**.** Owner: the site looks "newbie-like" - can we use stock images, and edit them? Yes to both, with `docs/170`'s line intact: a stock photograph may be the TEXTURE on a brand plate, never the PICTURE OF A NAMED PERSON. ⚠️ THE COMPLAINT WAS ABOUT THE FIX, NOT THE DEFECT: [VERIFIED by classifying every rendered `<img>` on the live `/campaigns`, unwrapping each `/_next/image?url=`] **0 third-party photographs** - `docs/170` held - but **8 near-identical teal rectangles, three of them byte-identical** (`medical` x3), and a flat rectangle at the 112px phone thumbnail reads as a failed image load because nothing in it is an image. ⛔ **THE LICENCES SETTLE MORE THAN PERMISSION**: Unsplash grants *"download, copy, modify, distribute, perform, and use"* and Pexels *"Be creative and edit them as you like"* (both read 2026-11-06, attribution not required) - and Pexels also says *"Identifiable people may not appear in a bad light"* and *"Don't imply endorsement of your product by people or brands on the imagery"*, **so the portraits `docs/170` removed were never licensed for that use either**; the trust reason and the licence reason agree, which is why the no-person line is absolute. ⚠️ Three candidates were REJECTED for people the contact sheet was too small to show (boats, a figure on a rock) - **the zoom is the check, not the sheet** - and a hospital shot for Spanish wayfinding (*"PISO 1"*, *"BANCO DE SANGRE"*) still legible through the duotone. ⚠️ The pool is SHARED across categories, not per-category: a picture that tries to DEPICT the category is what drags in the signage and the specifics; the category is carried by the WORD. ⛔ **THE FINDING - THE FIX IS PARTIAL AND MEASURABLY SO**: `plateVariant` is FNV-1a over the campaign TITLE (no runtime seed, so server and client agree) mod `PLATE_VARIANTS` (3), which keeps one campaign on one plate across its card, detail page, two dashboard lists and the sitemap - and [COMPUTED against the eight real live panel cards] the three `medical` cards give **2 distinct plates, not 3**. Three items into three buckets collide **78%** of the time and **no hash fixes that**; raising variants lowers the odds and never reaches zero (5 -> 52%, 13 -> 22%). The only guarantees are page-local de-duplication, which breaks the cross-surface stability, or a stored column, which is a migration on a live money database for a cosmetic property. **So: variants reduce repetition, they do not eliminate it** - three identical rectangles became two photographs and one repeat among ten cards. ⛔ `PLATE_VARIANTS` stays 3 (69 files, 2.1MB vs the flat set's 288KB); the trigger for raising it is the **category page**, which serves 12 cards from at most 3 pictures. ⚠️ **`object-cover` CROPS, so testing by resizing is the wrong test**: `CampaignCard.tsx:91` keeps **56%** of the width at `aspect-square w-28` and 90% at `sm:aspect-[16/10]`, which is why composition is centred inside `SAFE_WIDTH=620`, the label is measured against the real font and the run THROWS rather than ship a cropped one - the footer is measured too, because a disclosure whose ends are cropped no longer says what it meant. ⚠️ **`.normalise()` IS THE OBVIOUS FIX AND IS A NO-OP HERE**: [MEASURED on four sources] all already span grey 0..255, normalising leaves the standard deviation unchanged to one decimal and moves the mean pixel by **1.6/255**. I wrote a comment claiming it rescued a near-invisible backdrop and the measurement refuted it; the line is deliberately ABSENT with the reasoning beside it, because the flatness is the SCRIM (the legibility guarantee), not the photograph. ⚠️ **GATE 4 FOUND MY OWN GUARD ASSERTING THE WRONG PROPERTY**: the generator refuses a pool that repeats a photograph within one category, I wrote the error as *"widen MOOD_POOL so it is coprime"*, and the injection **did not fire** - because with pool 3 and 3 variants every category gets three DISTINCT photographs and **the same three site-wide**. Two different failures at two different pool sizes (distinct-within needs pool >= variants; different-across needs coprime), now asserted separately and each proven by shrinking the pool to the size that breaks it. **An assertion that happens to hold can still state a false reason, and a reader will act on the reason.** ⛔ `PLATE_VARIANTS` is exported from `campaign-hero.ts` and **IMPORTED by the generator**, so a 24th category or a 4th variant cannot be half-introduced - whichever lands first fails the on-disk test. ⚠️ sharp does the duotone and Chromium only sets the type, because `out = dark + (light-dark) * grey/255` can be read and checked while a CSS `mix-blend-mode` depends on headless Chromium reproducing a blend mode; `toColourspace('b-w')` is load-bearing, since `greyscale()` alone leaves THREE equal channels and a one-byte-per-pixel read then walks three times as fast as the image. **8 mutations all behaving**, sha256-verified restore after each, row 1 = the real production state (4 failed) and row 2 = the vacuity attack `plateVariant = () => 1` (3 failed), which is what justifies the anti-vacuity row - without it a constant satisfies stability, the on-disk sweep AND the shape regex. ⚠️ Its fixture is the REAL live titles, not strings picked to spread. The hash itself is PINNED by hand-recorded outputs, because changing it moves every campaign's picture at once. ⚠️ **A DEPENDENT I FAILED TO ENUMERATE**: `CampaignHeroImage.test.tsx` went red with **27 tests** on the full run after the targeted ones passed; repointed not deleted (`docs/109`, `docs/172`), and repointing exposed its own hole - every row used ONE title, so a component that dropped the variant key would have passed all 27. ⛔ NOT deployed (standing owner instruction) and **no browser**: Postgres is not running here and the production host does not resolve from this sandbox (`docs/116` §8), so the plates were composited at the exact crops read from `CampaignCard.tsx:91` and the live grid reproduced from the real `/campaigns` HTML - which answers the layout question and does not exercise `next/image`.** |
| `177-THE-CARD-PAINTED-THEM-SIDEWAYS.md` | **Reported by the owner: the share card showed a father and his son LYING ON THEIR SIDE, and `$5 raised` was the largest text on it. Two unrelated defects in one image. ⛔ **A — THE TWO VIEWERS DISAGREED ABOUT EXIF.** [VERIFIED by fetching the live object] the stored photograph is **3264x2448 with EXIF orientation 8**, while `/_next/image` serves **2448x3264 with the tag ABSENT** - it bakes the rotation in - and Satori fetches the `<img src>` URL and paints the bytes, reading no EXIF at all. **The campaign page was never wrong; only the card.** The falsifier (*"maybe the page is sideways too"*) FAILED TO FALSIFY and is what sharpened the claim: the asymmetry IS the defect. Fixed in `src/lib/og-hero-image.ts` - the route hands the renderer **PIXELS, never a URL**. ⚠️ `.rotate()` with NO ARGUMENT applies the EXIF orientation and strips the tag; ⛔ `.rotate(90)` is a DIFFERENT function that turns every image a quarter turn whether it needs it or not, and most photographs carry no tag, so that mistake breaks the common case to fix the rare one. ⛔ **NOT fixed at the upload, deliberately**: normalising on upload cannot reach the photographs already stored, and re-encoding somebody's original is a write-path change on a live system for a rendering bug; §2.5 records it as an open owner decision rather than making it silently. Also [MEASURED] **1,685KB in, 44KB out** - Satori used to fetch the full-resolution original to fill a 456x630 box. ⛔ **B — THE MONEY OUT-SIZED THE TITLE.** `fitTitle` steps the TITLE down through `TITLE_SIZES` while the money line was a fixed 52, and nothing compared them: [VERIFIED by running the real fit over the ten live titles] **3 of 10 inverted** (`david-nwosu` 48, `marcus-delgado` 48, `help-maksym-…` **42**), confirmed by measuring ink bands in the live JPEG - the money band is **45px** against 39/31/30 for the three title lines, and **36px** after. ⛔ **A CONSTANT CANNOT HOLD THE INVARIANT**: `TITLE_SIZES` floors at 24, so for ANY fixed money size there is a title long enough to be drawn smaller than it - lowering 52 to 42 fixes today's ten campaigns and rearms on the eleventh. `moneyLineSize(renderedTitlePx)` derives it from the title AS RENDERED. The new ceiling 42 is `cardPx(MIN_EFFECTIVE_PX, WORST_DOWNSCALE)`, so the owner's *"keep the amount, shrink it"* is encoded as a DERIVATION, not a number; `headline` left `PRIMARY_KEYS` because a primary floor is 50 - **leaving it listed would have made the owner's decision fail this file's own rule, which is the signal working**. ⚠️ **A CORRECTION TO MY OWN WORKING, and §3.3 is the lesson**: an intermediate run reported **1 of 10** and I nearly wrote it down as a correction to a TRUE figure - because **I had typed the ten titles out of the ten slugs instead of reading them**, and short slugs gave short titles that all fitted at 60px. A fabricated input produces a confident, precise, wrong number indistinguishable from a real one. ⚠️ **§5 FOUR THINGS THE TESTS COULD NOT DO**: dimensions cannot see the rotation (the resize is to a FIXED box, so the output is 456x630 either way) and neither can the EXIF tag ([MEASURED] re-encoding drops all metadata by default, so it is absent either way) - so the fixture is a left-red/right-blue landscape with orientation 8, which [MEASURED] rotates to a HORIZONTAL split and otherwise stays a VERTICAL one: two different pictures from one input. ⛔ **§5.1 A HOLE IN MY OWN TEST**: the non-200 case served an EMPTY body, so deleting `if (!res.ok) return null;` left it GREEN - sharp cannot decode an empty buffer either, so the catch answered null and it passed for the wrong reason. It now serves a VALID JPEG with a 403, which is a CDN placeholder and the only case where `res.ok` does the work. **A refusal test whose fixture would be refused anyway tests nothing.** ⚠️ §5.2 one row read VOID not as a hole - the module's header comment quotes BOTH `.rotate()` and `.rotate(90)`, so the anchor matched twice. **13/13 mutations behave**, rows R1 and R3-R6 being the real production state layer by layer. ⚠️ `CARD_VERSION` 2 -> 3 changes the `og:image` URL but does NOT force a re-scrape (`docs/112` §9.2), so the already-cached sideways cards are not healed by this. ⛔ NOT DEPLOYED, and §7 lists what was not checked - no platform was asked to re-scrape, nine of the ten campaigns were not re-rendered, and the share-card DESIGN discussion the owner opened is not answered here.** |
| `178-THIRTEEN-REFUTATIONS-AND-A-LOG-THAT-DID-NOT-EXIST.md` | **A shared campaign link rendered NO card in WhatsApp - bare domain as the title, the URL as the description, no image. ⚠️ That is not a STALE card and the distinction drove everything: a stale cache shows the OLD card (`docs/177`'s sideways photo), while domain-plus-URL-plus-nothing is what WhatsApp renders when it holds NO Open Graph data at all. **THIRTEEN hypotheses measured against production, every one REFUTED**: tags at byte **5,627** (Meta's real limit is **1 MB**, not the 300 KB the blogs cite); no `cf-ray` so Cloudflare is not in the path; TTFB **0.25-0.65s** against a ~10s budget; identical output to four crawler UAs **and to none**; **gzip 22,587 / deflate 22,575** both honoured (a Meta HARD requirement nobody had checked); `og:title` at byte 5,627 **for every UA** with no `__next_metadata_boundary__`, killing the Next 15 streamed-metadata/`htmlLimitedBots` theory; `Range` **ignored**, which is exactly what Meta permits; the card **cold 0.69s**; DNS AAAA `2a09:8280:1::1b6:984b:0` **= Fly's dedicated IPv6 exactly**; SSL Labs grading the **IPv6 endpoint A+**. ⚠️ **THREE of my own claims were WRONG and are corrected**: the first TLS read was **VOID** because this sandbox MITMs TLS (`CN = Egress Gateway … Anthropic`) so I inspected the proxy, not production; the duplicate-og-tag "refutation" rested on an **untested assumption** that nextjs.org's previews work; and the `?x=1` cache-bust was unsound because `og:url` carries the CLEAN url - and the share sheet stripped the parameter anyway, so that test never ran. ⛔ **THE GAP WAS OURS: there is no access log**, so "Meta fetched us and rejected it" and "Meta never fetched us" are indistinguishable - `docs/123`'s shape. BUILT `src/lib/crawler-log.ts`, called from both OG routes. ⛔ **It observes the CARD fetch, not the PAGE fetch**, and that limit was checked not assumed: `/campaigns/[slug]` is ISR so its component does not run per request, and the only per-request hook above it is the middleware - which is `export default auth(…)` and calls `checkRateLimitAsync` FIRST, so widening its matcher would put a session decode AND rate limiting on the busiest public route (`docs/169`: no public page is rate limited today). ⛔ **NO personal data by construction**: no IP is read (a test forbids `getClientIp` and the three IP headers - `docs/140` PART B's reasoning, which binds harder on a public route), and a user agent is written ONLY after a known bot matched, so an ordinary visitor produces no line at all - control flow, not a promise. `console` not an audit row, because an unbounded write on a crawler-callable route fights `docs/87`'s three-query cap. ⛔ **THE BUG IT FOUND IN ITSELF**: Telegram identifies as **`TelegramBot (like TwitterBot)`** - it CONTAINS `twitterbot` - so with twitter ordered first **every Telegram fetch was recorded as Twitter**. The test uses REAL agent strings rather than invented ones, which is the only reason it was caught: **a substring matcher is an ORDERED matcher whether or not its author meant it to be**, and I had already reasoned about that exact trap for WhatsApp/facebookexternalhit before walking into it with another pair. ✅ Verified live on v183 with the CONTROL: three crawlers logged and correctly attributed (`telegram`, not twitter) while the same card fetched as `Chrome/131` produced **0** lines - a logger that recorded everything and one that recorded nothing would each pass half of that. 9/9 mutations behave. ⛔ **§4 INCIDENTAL, found reading logs for crawler evidence**: they were flooding with `[ai] qwen/qwen3-coder error (402)`, dozens per run. A new OpenRouter key fixed that (**dozens -> 0** in a paired log comparison), and validating it exposed a SEPARATE defect the key does not fix - `FALLBACK_MODEL` had rotted to a **404**, with OpenRouter naming its own paid replacement slug. ⛔ **Taking that suggestion would have been WRONG**: the free rungs exist so a primary outage cannot spend money and `openrouter.test.ts:69` pins `:free`, so the paid slug would have turned the safety net into a bill **with every test still green**. Took instead the promotion the file's OWN header prescribed on 2026-10-18 (`dots-studio/dots-3-note-preview:free`, *"the next candidate if one of these rots"*), re-measured rather than trusted. ⚠️ And a prediction was REFUTED BY EXECUTION: the key reports `is_free_tier: true` with `usage: 0`, so I expected the paid primary to 402 - it answered **200** and billed $0.000006. ⚠️ Spend is now UNBOUNDED (no credit limit, ~$0.70/day at the documented $0.0146 per `fetch-news` run) - an owner action on OpenRouter's side. ✅ **§5 RESOLVED 2026-11-09 — META DOES FETCH US** (`docs/179` §6.3): a share of a never-before-seen slug produced `[crawler] whatsapp og-card subject=danielle-sutton v=3 ua="WhatsApp/2.2642.101 W"` while Cloudflare recorded the same client taking **both the page and the card at HTTP 200**, so the thirteen refutations were refuting the right things and the failure is **downstream of our origin**; what the preview then RENDERED is the open question. ⛔ **§6's experiment table was WRONG and is corrected in its new §6.1**: *"nothing → Meta never reached the card"* had a second reading it omitted — Meta caches per URL (`docs/142`, `docs/112` §9.2), so an empty log after a RE-SHARE is expected and proves nothing. Only a never-shared slug discriminates, which is why the `keisha-wallace` re-share settled nothing and `danielle-sutton` settled it.** |
| `179-THE-PROXY-WAS-REVERTED-AND-NOBODY-WROTE-IT-DOWN.md` | **The Cloudflare proxy is back on the APEX, and the reason it was off is a finding in its own right. ⛔ `docs/105` §7's status line was not merely stale as `docs/142` §7 concluded — it was TRUE and then UNDONE: the apex `A`, apex `AAAA` and the `www` CNAME all carry `modified_on` inside **0.82 seconds** of `2026-10-24T21:02:06Z`, about **6h20m after** the v96 deploy that completed that cutover, and a grep of the whole `docs/` tree finds **no record of anyone turning it off**. Three records in under a second is one deliberate action, not drift. ⚠️ `modified_on` says *when* a record changed and never *what*, so that is [INFERRED]; what makes it near-certain is that the value is now `False` while docs/105 read back `true`. **Why it was reverted is [UNKNOWN], and that is the one standing risk** — if it was turned off because it broke something, that reason still applies. ✅ **Zone settings survived untouched**, which is what made re-flipping cheap: `ssl=strict` still carries docs/105's own `12:28:10.428808Z` **to the millisecond**, and the WAF ruleset still holds exactly one enabled `skip` rule (`last_updated 12:37:43.38884Z`) covering all four signed webhooks including **`/api/v1/donations/payhero/callback`**. So the revert touched three `proxied` flags and nothing else. ⛔ **Four preconditions verified BEFORE the flip**, because doing this wrong keys every visitor behind one Cloudflare datacentre into a single bucket and locks real users out of login: the resolver read from the **RUNNING MACHINE's** config and not `fly.toml` (`CLIENT_IP_SOURCE='cf'`, `TRUSTED_PROXY_HOPS='1'` — reading the file would state what the *next* deploy would apply, the `docs/119` `_hasCampaigns` shape); the pinned ranges diffed against a freshly fetched `cloudflare.com/ips-v4`+`ips-v6` (the project's OWN gated live contract test, **not a hand-rolled diff** — `CF_IPS_LIVE_CONTRACT=1 npx vitest run src/lib/cloudflare-ips.contract.live.test.ts`, 15/15 IPv4, 7/7 IPv6, **etag `38f79d050aa027e3be3865e495dcc9bc` unchanged since 2026-10-24**, so Cloudflare has not republished the list at all); `ssl=strict`; and the WAF rule expanded by id. ⛔ **The pinned-range diff is the one that decides safety, and docs/105's "staleness fails SAFE" is only half true** — safe for the *security* property (an unpinned range reads as direct, so no forged header is trusted), **not** for *availability*, where an unpinned datacentre means edge-keyed buckets, i.e. the lockout. ⛔ **§3.1 I HAND-ROLLED THAT CHECK, THE REPO ALREADY HAD IT, AND MINE WAS WRONG**: `src/lib/cloudflare-ips.contract.live.test.ts` has existed since docs/105 and does exactly this job; I noticed it only when it showed up as `4 skipped` in the unit output afterwards. My shell diff reported a published-but-unpinned range — **a false alarm in the one direction that should stop the change** — because `cloudflare.com/ips-v4` ends **without a trailing newline**, so `cat` welded `131.0.72.0/22` onto `2400:cb00::/32` (21 against 22). Caught by printing the raw files beside the diff; redone with a newline guard and two mutation controls that both fire. The repo's test also compares the **etag**, which no diff of mine could. ⚠️ The `docs/150` lesson verbatim — there the float check already existed and I asserted twice that nothing read it. **Look for the instrument before building one**; a `↓ (n skipped)` line is where gated ones announce themselves. ⛔ Flipped `A` and `AAAA` **together** (a split gives dual-stack clients either path at random), **apex only as asked**, read back from a separate list call rather than trusting the PATCH responses. ✅ **Verified live**: two DoH resolvers agree the apex answers `104.21.11.165`/`172.67.149.150`, **both inside** Cloudflare's published space; `cf-ray` present on the apex and **absent** on `www`/`origin.`/`fly.dev`; `/definitely-not-a-page` → **404** as the control proving the status column can fail. ✅ **The money path reaches the app, not a challenge page** — all four signed webhooks answer with our own JSON (`payhero/callback` `{"ignored":"no external reference"}`, `donations/webhook` 400 `Missing stripe-signature header`, didit `{"ignored":"no session id"}`), against a fabricated path's **401** default-deny as the discriminating control. ✅ **And a proxied request keys to the VISITOR, not the edge** — docs/105 §7.4's method re-run: exhaust a 5-per-60s bucket direct at `lastdonor.fly.dev` (401×5 then 429), then the same path through the proxied apex → **429** with our own `{"code":"RATE_LIMITED"}` and `x-ratelimit-remaining: 0`; a 401 there would have been the lockout. ⚠️ The third-request control is not decoration: direct again → 429 proves the sandbox's egress IP did not move mid-test, without which a void measurement reads as a failure. ⚠️ **§5.4 TWO OF MY OWN PROBES WERE BROKEN AND ONE READ AS A PASS**: the lockout measurement first reported `200` — not one of my three written-down outcomes, which is what made me look instead of interpret — because `curl -D -` prints this sandbox's HTTPS-proxy `HTTP/1.1 200 Connection Established` CONNECT line **before** the site's status line and `grep -m1` took it; the site had answered `HTTP/2 429` all along. ⛔ The same pattern **silently voided the per-hostname status column**, which read `status=200` for all four hosts and would have read 200 for a 500. Third instance this session of one class — a measuring tool reporting a plausible number about the wrong subject (`grep -oc` on minified JS in `docs/175`, `cat` welding files in §3.1, now a CONNECT line) — and the cure each time was a control that could fail, not more care. ✅ **§5.5 the `docs/178` crawler log still fires through the edge** with the UA intact (`[crawler] whatsapp og-card subject=keisha-wallace v=3`), against a `Chrome/131` control producing **0** lines; card **200 `image/jpeg` 57,177 bytes**, sitemap 8,522 bytes, robots 200, all with `cf-ray`. ⚠️ `cf-cache-status: DYNAMIC` on homepage, API route and probe path alike — confirming `docs/104`'s prediction that proxying buys this site **no caching**; the flip is for observability, not speed. ✅ **§6 THE INSTRUMENT `docs/178` §3.1 DECLINED TO BUILD NOW EXISTS FOR FREE**: Cloudflare's GraphQL analytics exposes `userAgent` and `clientRequestPath` per request group, so it sees the **PAGE** fetch — which the application log structurally cannot, because `/campaigns/[slug]` is ISR and the only per-request hook above it is the middleware that rate-limits as its first statement. `scripts/cf-crawler-reach.sh` wraps it, proven by positive control on **both** surfaces (a WhatsApp card fetch and a `facebookexternalhit` **page** fetch, both found). ⛔ **§6.2 THE FIRST VERSION OF THAT SCRIPT SILENTLY DROPPED THE ROW THAT MATTERS**: asking for a third dimension (`edgeResponseStatus`) returned **15 groups / 1 crawler** where two dimensions returned **17 / 2**, run back to back on the same window at the same instant — more dimensions yielding **fewer** rows, backwards from how a GROUP BY behaves — and the row it dropped was the `facebookexternalhit` page fetch. Had it shipped it would have reported "no Meta fetch" for a window in which Meta demonstrably did fetch. Caught only by running a simpler query beside it and noticing the counts disagreed; the script now carries an **anti-vacuity guard** that refuses to answer on zero groups (verified: a 2027 window exits **3** with a warning, the real window exits 0 with both rows). ⚠️ Analytics **ingestion lags over two minutes** (absent at +12s, +33s and +132s, then present), so read it twice — `docs/119`'s ISR rule and `docs/169`'s three stale sitemap reads in one day. ⛔ **It cannot answer retroactively**: analytics begins at `13:41:48Z`, so the share that prompted `docs/178` is not in it; this answers the NEXT share. ✅ **§6.3 THE INSTRUMENT ANSWERED ITS QUESTION, AND GAVE ME THE WRONG ANSWER FIRST.** Meta fetches us end to end: a 2026-11-09 share of `danielle-sutton` (a URL Meta had never seen) was recorded by TWO independent systems — the application log (`[crawler] whatsapp og-card … ua="WhatsApp/2.2642.101 W"` at 00:50:39Z) and Cloudflare, which shows the same client taking **both the page and the card at HTTP 200**. That closes `docs/178`'s question after thirteen refuted hypotheses: **the failure is downstream of our origin.** ⛔ **But I reported "still no Meta fetch" first, because this very script truncated**: the broad pass used `limit: 200` with `orderBy: count_DESC`, a crawler fetch has `count: 1` so it sorts LAST and the limit cuts it FIRST — 200 groups reported 0 fetches where the real window held **982 groups containing 4**. ⚠️ **The only tell was that the group count equalled the limit I had chosen**; nothing said "truncated". Same class as §6.2, so **two independent silent-undercount defects in one 60-line script**, both producing confident precise negatives. ⛔ **§6.4 AND THE FIX INTRODUCED A THIRD: `userAgent_like` IS CASE-SENSITIVE.** Measured by paired query: `%whatsapp%` → **0** groups / `%WhatsApp%` → 2, `%googlebot%` → **0** / `%Googlebot%` → 5. The targeted pass shipped with lowercase tokens, so 11 of 12 matched nothing — which reads exactly like "no preview crawler came" — and the ONE that worked, `facebookexternalhit`, is genuinely lowercase in the real agent and **masked the cause**. ⚠️ **The guard added for §6.3 is what caught it**: nothing else in the run would have, both numbers were plausible, and the lower one was the one I was predisposed to believe. The script now runs a broad pass (with a **truncation guard** that refuses to answer when groups reach the limit) against a **server-side targeted pass**, and the two cross-check directions have DIFFERENT exit codes because they mean different things — *targeted finds what broad missed* is the §6.3 failure mode and refuses to answer (5), while *broad finds what targeted missed* is only a casing error and warns (0). All guards proven to fire: `CF_BROAD_LIMIT=200` exits **4**, an empty window exits **3**, a crippled broad regex exits **5**. ⚠️ Group counts depend on the dimensions requested (2 groups under `{path userAgent}`, 1 under `{userAgent}`) — aggregation, not a discrepancy. ⚠️ **§6.5 the experiment `docs/178` §6 prescribed is CONFOUNDED on a re-share** — Meta caches per URL (`docs/142`, `docs/112` §9.2), so an empty log on an already-shared URL is expected; only a never-shared slug discriminates, and `?x=1` cannot substitute. ⛔ **§7 THE OPEN QUESTION IS NOW "DID THE PREVIEW RENDER", and only the owner can answer it** — ask first next session: card renders → the defect was only Meta's stale cache of the already-shared URLs and the fix is a re-scrape, not code; card still blank → Meta reads a 200 page and a 200 JPEG and renders nothing, a far narrower problem. A re-scrape needs `FACEBOOK_ACCESS_TOKEN`, **not among the 32 secrets on Fly**, so `facebook-rescrape.ts` has never run. Also still open: `www` left grey, long routes never driven past the 100s edge ceiling, and every platform but WhatsApp untested.** |
| `180-PALPLUSS-GATEWAY-ADR.md` | **A SECOND M-Pesa rail, BUILT AND TESTED BUT NOT ROUTED — no currency names `gateway: 'palpluss'`, so nothing in production calls it; the flip is one line. ⚠️ CORRECTS ITS OWN PREMISE: the work was asked for as "payhero was disabled" and it is NOT — [VERIFIED twice, 20 min apart] production health reports `payhero: ok`, and that check calls `getWalletBalance` + `assessFloat`, so the credential authenticates and the wallet answers. Replacing a working rail that 102 files reference and that is the only one which has ever taken money is a migration, not an outage fix, so Palpluss was added ALONGSIDE (owner decision after being shown the reading). ⛔ **THE TENANT IS SHARED AND LIVE**: the supplied key's own ledger carries callbacks to `invest254-api.fly.dev` and `printpesa.com`, references `Invest254`/`TamuTraders`/`Madolar`/`66Investors`, and successful collections up to KES 500 from ~15 third-party numbers — `docs/86`'s shared-`elopis` and `docs/92`'s BETWOIN problem again; owner decision is LastDonor gets its OWN tenant. ⛔ **A BLANK TRANSACTION ID RETURNS THAT LEDGER, HTTP 200**: `GET /v1/transactions/` collapses onto the LIST endpoint and answers 200 with 20 rows, as does `../transactions`, while a malformed NON-empty id correctly 400s — so the dangerous input is exactly what an `undefined` variable produces (PayHero's trap #2 in a new costume), and the guard requires the UUID SHAPE before a URL exists. ⛔ **THE TWO ENDPOINTS OF ONE FLOW DISAGREE ON CASING AND ON NAMES** — initiate is camelCase (`transactionId`, `phone`, `accountReference`) and status is snake_case (`transaction_id`, `phone_number`, **`external_reference`**); both conflicting doc claims were right about one endpoint each, so `pick()` is LOAD-BEARING and proven so by injection in both directions (snake-only fails 1 test, camel-only fails 11). ⛔ **HTTP 200 + `success: true` + `resultCode: "0"` IS NOT PAYMENT** — [VERIFIED by a real KES 1 push] all three signals were present on a transaction that settled `FAILED`/`1038` 29s later. Also: the real error code is nested at `error.details.code` (`error.code` is the HTTP status restated); `error.message` is a STRING on some failures and an **ARRAY** on others; the fee is prepaid, flat KES 3 at ≥10, **0 at KES 1 and 0 on all 26 failed rows** (the published page says failures are still charged — the ledger contradicts it) with ⛔ NO float monitor for this rail; and Palpluss throttles **2 pushes per phone per minute** reported as `result_code: "17" "Rule limited."`, so ⚠️ `payhero-abuse-guard.ts`'s `RETRY_COOLDOWN_MS = 20_000` permits THREE a minute and is too permissive here — `MIN_PUSH_INTERVAL_MS` is DERIVED with a tripwire. ⚠️ **§5 A TIMING SIDE-CHANNEL IS INVISIBLE TO EVERY FUNCTIONAL TEST**: replacing `timingSafeEqual` with `a === b` passed all 71 tests, because the comparison stays functionally correct — so that property is asserted STRUCTURALLY with an anti-vacuity control (the mirror of `docs/162` §5.1: there execution was needed because text could not see a branch; here text is needed because execution cannot see the property). ⚠️ Callbacks arrive **UNSIGNED** until `lastdonor.org` is registered as a webhook domain (signing is per-domain) — survivable only because a callback body is never the outcome (`docs/81`/`docs/92`: read one id, re-ask the gateway). 22 injections all behaving, 2 MUST-PASS; ⚠️ one row was the real hole above, two were harness bugs, and the corrected run was briefly measured against a DIRTY baseline because `import.meta.url` is not a `file:` URL here and threw during COLLECTION, printing `Tests no tests` with no failure line (`docs/124` §5.1 / `docs/138` §6.1's trap) — use `path.resolve(__dirname, …)`. ⚠️ The live probe ran against the RAW API, not `initiateStkPush`, because KES 1 is below `minDonationMinor` and probing a contract must not weaken a donor-facing floor; it settled by POLL with no callback route in existence. Read §2, §3 and §7 before touching either M-Pesa rail.** |
| `181-PALPLUSS-CALLBACK-AND-SETTLEMENT-ADR.md` | **Three of the six items docs/180 §7 left open: the `palpluss_payment_requests` table (`migrations-v2/0014`), the settlement path and the callback route. ⛔ STILL NOT ROUTED **and still not reachable** — the INITIATE route is deliberately not in this change, so nothing writes a row for this settlement to settle; it is exercised by 23 integration tests on hand-seeded rows (docs/162's method) and by no donor. ⚠️ A happy accident: when initiate is written the raise-cap ratchet catches it with no edit, because it discovers money-in routes by searching for `initiateStkPush(` and this client's function shares PayHero's name. ⛔ **THE LOOKUP KEY IS THEIRS, NOT OURS** — `GET /v1/transactions/{id}` accepts only Palpluss's UUID, so `palpluss_transaction_id` is the resolution key AND the isolation boundary (a foreign tenant's id matches no row and is refused before any network call). ⚠️ **AMENDED 2026-11-24 by docs/182: it said NOT NULL and that was WRONG.** The column is now NULLABLE. Palpluss mints the id, so NOT NULL forces the API call to happen BEFORE the row exists — and a crash in that window loses the campaign, the donor, the amount and the FX quote for a collection that may already have succeeded. The docs/158 argument was imported from PayHero, where a reference-less row really is unverifiable forever; here [VERIFIED] `GET /v1/transactions` returns `external_reference` on every row, so the reference leads back to the transaction. UNIQUE is unchanged. ⛔ **SEVEN STATUSES COLLAPSED BY A PURE FUNCTION** (`classifyPalplussStatus`) because docs/162 §5.1 proved by injection that text cannot see which way a branch points — and **`REVERSED` is deliberately NOT folded into `failed`**: both decline to book and look identical to a donor, but money moved and came BACK, which is a movement on the service account and, for an already-booked collection, a refund nobody asked for (own audit event at `error` vs `info`). An **unrecognised** status is left PENDING, never read as a failure. ⛔ **A SOUNDNESS HOLE IN MY OWN docs/180 CLIENT, CLOSED**: the status was a CAST (`as PalplussStatus`), so an unrecognised value compiled as a known one — `TransactionSnapshot` now carries `rawStatus` and the settlement classifies THAT (injection 18: pointing it at the narrowed field fails 12 of 23). ⛔ **THE CALLBACK IS SIGNED AND STILL NOT BELIEVED** — a signature authenticates the SENDER, not the OUTCOME, and docs/180 measured Palpluss itself answering `success: true`/`resultCode: "0"` on a transaction that settled FAILED 29s later. `unsigned` is PROCESSED (signing is per-domain and `lastdonor.org` is unregistered, so every delivery is unsigned today) while `invalid` is REFUSED with 401 before any lookup — ⚠️ injection 20 shows that "tightening" it to `!== 'valid'` breaks today's real traffic. Verification is over `request.text()` RAW BYTES, since a parse-then-restringify would make every check fail with no symptom but refusals. ⚠️ **§4.2 TWO REAL HOLES IN MY OWN TESTS, found by injection**: every fixture was same-currency so swapping CREDIT for CHARGE changed nothing and PASSED (docs/168's entire subject, untested by 21 green tests — closed with the real KES 650 → $5.00 figures), and the lost-race path was unreachable so returning the STALE `request.donationId` passed (docs/162's false claim with its sign flipped; forced by having the gateway stub do what the winner would do). ⚠️ §4.3 my classifier tests asserted `'success'` was unrecognised in one table and normalised in another — one file, both halves of a contradiction (docs/109). ⚠️ §4.4 a fixture `phaseAtTime: 'active'` that Postgres refused, reading like a code defect (docs/128 §6). ⚠️ §4.1 `ALTER TYPE ADD VALUE` works inside drizzle's transaction because nothing USES the value there — established by running it. 26 injections all behaving (24 fire, 2 MUST-PASS). Read §2, §3.1 and §6 before touching either M-Pesa rail.** |
| `182-PALPLUSS-INITIATE-AND-A-NOT-NULL-THAT-WAS-WRONG.md` | **The Palpluss initiate route, and ⛔ A CORRECTION TO docs/181 ONE DAY OLD: `palpluss_transaction_id` is NULLABLE (`migrations-v2/0015`). Writing the route is what showed the column was wrong — Palpluss mints the id, so NOT NULL forces call-then-insert, and a crash in that window leaves NOTHING: the money may be collected and no record says for which campaign, which donor, or what the credit should be. Insert-then-call leaves a row holding all of it plus our `LD-` reference, which is RECOVERABLE — [VERIFIED read-only] `GET /v1/transactions` answers 200 with `external_reference` on every row, where PayHero's status endpoint 404s our reference and offers no list, which is the asymmetry docs/181's generalisation missed. ⚠️ No server-side filter on it (three spellings all returned the full 20, identical to a FABRICATED-PARAMETER control, while `limit=2` WAS honoured — so 'the filter is ignored' is distinguishable from 'all parameters are'), so recovery means paging the ledger, not a lookup. ⛔ **THE ABUSE GUARD NOW COUNTS BOTH RAILS** and `payhero-abuse-guard.ts` is renamed `mpesa-abuse-guard.ts`: per-rail counting silently DOUBLES every ceiling the moment a second rail exists — five pushes each is the ten that gets a bystander blocked for 24h — so not doing it would have halved a control written to protect a stranger, with nothing failing (docs/83/docs/121's shape). The rail is a REQUIRED parameter so tsc named every call site (docs/125: a default is invisible at the call site) and it selects the cooldown, because Palpluss throttles at 2/minute reported as `result_code: "17"` not an HTTP error. ⛔ FOUR sequential queries, deliberately NOT a `UNION ALL`: the two status columns are different enum types, a union needs a cast, and a cast means a `sql` template on a money path (docs/101's unqualified identifier, docs/107's bare Date). ⛔ **REPORTED NOT FIXED: flipping KES to palpluss breaks EVERY donate page** — `donate/page.tsx:208` calls `payHeroChargeCurrency()` unconditionally for every campaign and it THROWS when no currency routes to payhero, which in a server component is the error boundary inside a 200 (docs/88 F9). Not fixed because it needs a product decision on the busiest money surface; instead a PREMISE TRIPWIRE turns it into a build failure that names the remedy, and relaxes on its own if the page is fixed properly (docs/127's shape). **Injection R18 flips that currency — the owner's actual next step — and it fires.** ⛔ TWO GAPS FOUND WIRING THE TIERS: the docs/181 callback had NO rate-limit tier so it fell to `donations` at 10/60s keyed by IP, and every Palpluss callback arrives from Palpluss (ten settlements a minute platform-wide, then 429'd retries); and the in-memory fallback listed NONE of the five M-Pesa paths against a 100/60s catch-all, so with Upstash down the tight 5/60s initiate bucket was twenty times LOOSER — and production health has reported `redis: error`. ⛔ **A RULE THAT NAMED ONE FILE**: `payment-outcome-claims.test.ts` (the docs/158 honesty rule) read one hardcoded path, and the new route carries the identical four-kind copy — it would have gone green without reading it (docs/116 §4, docs/134). It now DISCOVERS `**/initiate/route.ts` and matches each to the classifier IT IMPORTS. ⚠️ **And then it fired on CORRECT code**: the route hoists its 'nothing has been charged' sentence into one constant (three refusals use it; four drifting promises about money is docs/152), so a text rule saw `OUR_SIDE` and found nothing — left alone it would have pressured the next author to DUPLICATE donor-facing money copy to satisfy a test. `expandStringConsts` inlines such constants, with an anti-vacuity control because the honesty rule passes trivially if the expander stops working. ⚠️ **CORRECTS docs/126**: it reads as if the node integration suite cannot load `next/server` — that was true of NextAuth, which imports it; a public route handler loads fine, which is why this route has 22 integration tests EXECUTING the real campaign lookup, cap, FX read, guard, insert, composite FK and audit row (docs/124 §5.1: a mock cannot raise an FK violation, and docs/107 §7 records that no route's query is executed by anything — the PayHero twin has no behavioural test at all). The ordering is proven BY EXECUTION: the stub queries the table at the instant the gateway would be reached. ⚠️ The unit total rose 60 where my files account for 44, and the balance was TRACED not waved through (docs/89): discovery-driven ratchets growing because they found the route. 21/21 injections behave; R1 is docs/181's state in effect. Read §2, §5 and §6 before touching either M-Pesa rail or the donate page.** |
| `183-THE-POLL-THAT-CLOSES-THE-LOOP.md` | **The Palpluss status poll, closing the first item docs/182 §10 left open - and it is not a convenience: [VERIFIED] **nothing sweeps `palpluss_payment_requests`**, so the donor's own poll is the ONLY path by which a late settlement is ever discovered (docs/159), and every callback on this rail is UNSIGNED until the webhook domain is registered. ⛔ **It accepts only OUR `LD-` reference, in the exact 12-character shape `mintAccountReference()` produces** - the pattern is DERIVED from the minting constants, because the length exists only because Palpluss documents it and a literal `{9}` would silently stop matching the day that moves, refusing every real poll with a 400. Palpluss's own transaction id is refused by name in a test: it is the key to a tenant ledger that may be shared with another product, and a blank or traversing value reads all of it with HTTP 200 (docs/180 finding 1). ⛔ The response carries **no `failure_reason`** - on this table that is OPERATOR text (the initiate route writes *'Reconcile by matching this row's account_reference against external_reference'*), and not selecting it also avoids the dead select docs/159 found on the PayHero twin, where the column is read ZERO times. ⛔ **A row with no gateway id stops the poll and claims nothing**, and this route is the FIRST REACHABLE CALLER of the state docs/182 §2 created by making that column nullable - the callback cannot reach it, because it arrives carrying the very id such a row lacks; the assertion that matters is that the gateway is NOT called, since a blank id is exactly what reads a stranger's ledger. ⛔ **The one new judgement is `reversed`**: money moved and came BACK, which is neither `failed` (whose screen says nothing was charged and then appends three ordinary causes, none true of a reversal - docs/160's defect on a new input) nor `collected_unrecorded` (which opens 'Your payment went through'). ⚠️ [UNVERIFIED by execution] no REVERSED has ever been seen on this tenant. ⛔ **§4 REPORTED NOT FIXED**: a RE-poll of a reversed row reads as `failed`, because the discriminator lives only in the operator text this route refuses to read and the status enum has three values by design - a fourth means a migration on a live money table for a path never observed (docs/129's proportion rule). ⛔ **§5 THE CONTRACT GAP IS NOW A BUILD FAILURE**: the shared form has no `reversed` branch, so an unhandled terminal state falls through to the `unresolved` screen headed 'We could not confirm this payment' - about an outcome the server just confirmed. The rule is DERIVED FROM WHO FETCHES WHAT (every non-`pending` state a route answers must be explicitly tested by any client that fetches it), so it is vacuous today and ARMS ITSELF the moment the form is pointed at this rail; `pending` is exempt because it is the fall-through by design. ⚠️ **§6 A RULE THAT NAMED ONE FILE, FOR THE THIRD TIME IN THREE DAYS** - `collected-unrecorded-claims.test.ts` (the docs/162 guard) read one hardcoded path and this route carries the identical three-branch structure, so it would have gone green without reading it. Now discovers `**/status/route.ts` and derives each route's TABLE from its own `.from(...)`. The general form, stated once: **a guard written while one implementation exists names that implementation, and the second is invisible to it.** ⛔ **§7 NOTHING GUARDED ANY OF THE SIX M-PESA RATE-LIMIT TIERS** - [VERIFIED] no test referenced one, while docs/85 had pinned the identical ordering hazard for `sms` by test. It had already bitten twice (docs/182 §7.1's tier-less callback falling to `donations` at 10/60s keyed by an IP that is always Palpluss's, and §7.2's fallback table listing none of them against a 100/60s catch-all). The new sweep DISCOVERS rails from disk - a directory holding a `callback/route.ts` - so a seventh path fails until somebody decides its bucket. ⚠️ **§7.1 its own first version could not see half of what it guards**: exhausting the declared ceiling only discriminates BELOW the catch-all, and both status polls are 120 against 100, so injection R11 deleted the status fallback entry and the test stayed GREEN. The discriminator for that direction is a request PAST the catch-all. ⚠️ **§9.4 TWO of my own assertions were wrong, not the code**: a phrase match cannot tell a CONDITIONAL from a claim - I forbade 'went through' on the expired-prompt message, which reads *'If your phone says it went through, email support'*, i.e. the platform DECLINING to claim (docs/152's qualifier rule, docs/140's date rule) - and two rows pinned copy rather than the property (docs/160 §5.2, docs/163 §5.2). ⚠️ §8 `payhero-prompt.ts` is renamed `mpesa-prompt.ts`: every export is a fact about M-Pesa or about our own rows, two rails import it, and NO behaviour changed. Read §2, §3.4, §4 and §5 before touching either poll or wiring the form.** |
| `184-THE-FORM-COULD-ONLY-EVER-DRIVE-ONE-RAIL.md` | **The donation form is wired to the rail its billed currency routes to, which closes `docs/183` §10's first item and RESOLVES `docs/182` §6. ⛔ `MpesaDonationForm` fetched two hardcoded `/api/v1/donations/payhero/…` literals, so it could only ever drive one rail whatever the currency table said - and the Palpluss rail built over `docs/180`-`183` (client, callback, settlement, initiate, poll, ~100 tests) had NO donor-facing door at all, the `docs/83` / `docs/88` F1 shape. ⛔ **The literals were a quarter of it: FOUR surfaces each decided the rail by hand** - the two paths, `donate/client.tsx:289` and `donate/page.tsx` both on `getCurrency(c).gateway === 'payhero'`, and `campaigns/[slug]/donate/page.tsx:208` on the THROWING `payHeroChargeCurrency()` - against an owner action that is one line in `CURRENCIES`. One decider now: `src/lib/mpesa-rail.ts`. ⛔ **THE INVARIANT: the rail that charges is the rail whose currency is on the pay button** - derived from the BILLED currency, the same value the form prints, so the figure the donor agreed to and the API that takes it cannot come apart; a `rail` prop would be a second answer to a question already answered (`docs/119`'s `_hasCampaigns`, `docs/125`'s defaulted parameter). ⚠️ `docs/183` §10 said *'choosing the rail from the campaign's currency'* and that is WRONG - the two agree for a KES campaign and differ for every live USD one, so that spelling refuses every cross-currency donor; injection row 3 fires **6** tests on it and no text rule could see it. ⛔ **`RAIL_PATHS` is a `Record<MpesaRail,…>` of LITERAL paths, not a template**, and not for tidiness: three guards under `src/app/api/v1/donations/` find a route's CLIENTS by `CLIENT.includes(routePath)`, so a `` `…/${rail}/status` `` template would have **disarmed the very rule written to arm on this change** - known rather than assumed because that rule carries an anti-vacuity control. ✅ **§4 the `reversed` branch `docs/183` §5 demanded, and the rule armed as designed**: removing it fails 3 tests, one naming the consequence - the state falls through to the `unresolved` screen reading *'We could not confirm this payment'* about an outcome the server just confirmed. Its screen may not say 'nothing has been charged' (something was), may not thank anybody, may not offer the failed screen's three causes (none is true of a reversal), quotes no date, and says the money *'was sent back'* NOT *'is back in your account'* - we hold the gateway's report, not the donor's balance. ⛔ **§5 `charge-currency-premise.test.ts` is DELETED on its own instruction** and `src/lib/mpesa-rail.test.ts` covers strictly more - incl. the zero-rail and two-rail configurations **EXECUTED under a `vi.doMock` currency table**, the branch no test could reach while exactly one currency routes to M-Pesa (`docs/157` §4.1's cure), and the declared paths checked AGAINST THE ROUTE TREE so a typo is a build failure rather than a dead pay button. ⚠️ **§6 A RULE THAT NAMED ONE FILE, FOR THE FOURTH TIME IN THREE DAYS** - `unverifiable-claims.test.ts` read only the PayHero route while `settlePalplussRequest` answers `unverifiable` too, correct by its author's care alone; now discovers status routes from disk. **§6.1 and it then FIRED ON CORRECT CODE**, because the Palpluss route hoists its failure sentence into `const FAILED_MESSAGE` and uses it three times - which is right (`docs/152`) - so the expander of `docs/182` §8 is carried here too, extended to the shared copy module both rails import from. **§6.2 its derivation was imprecise and latently order-dependent**: `claimingStates()` took every `state === '…'` in the 400 chars before `setPhase('failed')` (`docs/153` §5's fixed-window trap), so inserting `reversed` above it would have changed what the rule believed; it now paren-matches the actual branch condition, with a control that `reversed`/`collected_unrecorded`/`pending` are NOT claiming states. **15/15 injections behave** (12 fire, 3 MUST-PASS), rows 1/2/5/6/7 being the real production state at each of the four sites. ⚠️ **§8 FOUR of my own mistakes, three of them a TEST wrong about correct code**: `'kes'` is not an unknown currency (`isSupportedCurrency` normalises, deliberately); I brace-matched from the `{` inside `Record<MpesaRail, { … }>` so the table parsed as ZERO entries and only the anti-vacuity row said so; `code()` blanks IN PLACE so the file does not shrink and my length check failed; and three DOM tests were wrong incl. a control looking for the pay button on a fresh form, where it is labelled 'Enter an amount to continue' - **an assertion that could not have passed on a working form either**. ⛔ **§9 NOTHING ROUTES TO PALPLUSS YET** - the flip is one line, it is the owner's call, and §5.2 proves by execution that every surface follows it. §10: no browser, no screenshot, no money moved.** |
| `185-ONE-LINE-MOVED-AND-FIVE-SENTENCES-WENT-FALSE.md` | **Owner decision: `KES` collects over **Palpluss** — the flip `docs/184` §9, `docs/182` §6 and `docs/180` §7 each left as the owner's call. ⛔ One line in the currency table, and **16 unit tests failed**: 13 were stale configuration pins, **3 were donor-facing legal disclosure**, and TWO defects were caught by neither. ⛔ **§2 THE 500 `docs/182` PREDICTED AND DID NOT FIX**: `payhero/initiate/route.ts` asked `payHeroChargeCurrency()` at ~:204 — AFTER the campaign lookup, amount check and raise cap — and it **THREW** when nothing routed to its rail, so a donor on a cached client got a bare 500 four queries deep. Nothing could catch it: `tsc` cannot see a throw (the signature said `string`) and [VERIFIED] **no test executes that route at all**. ⚠️ `docs/182` §4's justification for the asymmetry (*'exactly one currency has always named it, so zero means the table is broken'*) was TRUE when written and the flip SPENT it — a function cannot answer 'the table is broken' for a state the table is meant to hold. Both derivations return `string | null` now, both routes ask BEFORE the body parse (which is before all DB work, since the campaign lookup needs `campaignId` out of it), and `mpesa-rail-symmetry.test.ts` holds the two rails to one shape — including EXECUTED under a simulated card-only table, because text cannot tell a function that returns null from one that throws on the way. ⛔ **§3 FIVE POLICY SENTENCES WENT FALSE AT ONCE** (`/privacy` ×2, `/refund-policy`, `/terms`, `/fund-release-policy`), each crediting PayHero with processing M-Pesa payments that now go to Palpluss — and **a guard would have gone GREEN on two of them**: `collection-rails` and `refund-rails` both spell an M-Pesa rail `/\bPayHero\b|\bM-?Pesa\b/i`, which is RIGHT for a donor reading how a refund arrives (the channel word, not a company they have never heard of) but means neither rule can tell one M-Pesa rail from another. `no-dead-processor.test.ts` asks the question neither can — *is a company named as a processor when it processes nothing?* — derived from the currency table and bidirectional (row 1, KES reverted with the pages still saying Palpluss, fires it). ⚠️ **§3.1 THE DERIVATION WAS BUILT AND BACKED OUT, and that is the transferable part**: rendering those five sentences from the gateway table made `collection-rails`'s anti-vacuity row report *'no collection claim found anywhere - the matcher is broken'* — that sweep reads page source as TEXT, so moving the prose into `{cardProviderName()}` expressions took the only claims in the corpus out of its sight and the rule went vacuous. **`docs/184` §3 in a different costume, one day later** (there a `` `…/${rail}/status` `` template would have disarmed the guard written to arm on that very change). **A derivation that hides the subject from the instrument is not an improvement** — the prose stays literal, five hand edits are the accepted cost of the next flip, and the build failing until they are made is the protection. What survives is `src/lib/payment-providers.ts`, one `Record<gateway,string>` the three guards share. ⛔ **§3.2 PayHero is KEPT on `/privacy`, and only the TENSE changed**: `docs/152` removed **Vercel** because it hosts nothing ever, and PayHero is not that — it processed every M-Pesa donation taken and [VERIFIED] still holds those donors' phone numbers (`msisdn_sent`, 5 rows). Dropping it would UNDERSTATE the disclosure, which on a privacy policy is the worse direction. No date and no retention period invented. ⛔ **§4 THE HEALTH ENDPOINT WAS WATCHING THE WRONG RAIL** — it reported `payhero: ok` (authenticated, float healthy) for a gateway no currency routes to and said NOTHING about the one collecting, so *'can this platform take money?'* had no answer there (`docs/136` §7's shape). Now reports `palpluss`, ⚠️ CONFIGURATION ONLY and no network call — not by choice: the client exposes no balance read, so **this rail has NO float monitor** and `docs/150` has no equivalent here. ⛔ **§5 A CONSTANT TWO RAILS SHARED, IN ONE RAIL'S MODULE**, found by a test failing to COLLECT: `palpluss.ts` imported `LASTDONOR_REFERENCE_PREFIX` **from `./payhero`**, so the client of the rail that collects depended on the module of the rail that collects nothing — and the health test mocks `@/lib/payhero` wholesale, so mocking one rail broke the other (*'No LASTDONOR_REFERENCE_PREFIX export is defined on the @/lib/payhero mock'*). Moved to `mpesa-prompt.ts` (that file's own criterion; `docs/159`'s rule, `docs/183` §8's rename, third application), with a re-export so no call site broke and a new rule forbidding either client importing the other. ⚠️ **§6 TWO of my own mistakes**: a control that pinned today's copy, so rewording the historical PayHero sentence FIRED a must-pass row (`docs/160` §5.2, in a test written an hour after reading it); and `/gms` needing es2018, where the tell was **every** row including both MUST-PASS reporting `tsc=TSC_FAIL` — a uniform failure is a dirty baseline, not 17 defects. **17/17 mutations behave** (15 fire, 2 MUST-PASS); rows 5a-e are run ONE AT A TIME deliberately, because a single row reverting all five would have passed with four guards missing. ✅ **§7.3 TWO EARLIER TRIPWIRES FIRED AS DESIGNED** — `docs/182`'s integration control said *'a currency now routes to Palpluss … docs/182 should be re-read'* and is now inverted; `refund-rails`'s premise tripwire named the gap in a sentence while its sibling died with `Cannot read properties of undefined` (it has one now). ✅ **§8 RESOLVED 2026-11-26, AND THE WORRY WAS REAL**: this row used to say whether `PALPLUSS_API_KEY` is set in production is **[UNKNOWN]** *"(no `flyctl` in this sandbox)"* — ⚠️ **that parenthesis was WRONG, the `docs/150` lesson a THIRD time**: flyctl WAS installed at `/root/.fly/bin/flyctl`, with this session's own `flyctl-install.log` sitting in the same directory as the claim and ending *"flyctl was installed successfully"* + *"Manually add the directory to your ~/.bashrc"*. A **PATH miss reads exactly like a missing tool** (`command -v` cannot tell them apart), and reading the secret list then showed what no reasoning would have: **the key was ABSENT from production**, so the flip would have answered **503 to every donor** on deploy. Now **STAGED** (with `PALPLUSS_WEBHOOK_SECRET`), verified first by a probe **with a control that can give the other answer** — `GET /v1/transactions?limit=1` is **200** on the real key and **401** on a well-formed wrong one, so the 200 is evidence about the key and not the endpoint. ⛔ **`--stage`, never `set`**: `secrets set` restarts machines, which is a deploy; staging also gives the **correct ordering** (credential in place before the code needing it, where the reverse leaves a window with KES on a keyless rail), and that nothing restarted is checked from the machine table — still **v183**, one machine, `LAST UPDATED 2026-11-16`, no new release — not from the tool's own success message. ⚠️ **A rotation of that key must be re-staged before the next deploy**, or the deploy carries a dead credential and the platform collects nothing: the same failure, later and harder to read. ⚠️ `PALPLUSS_CHANNEL_ID` is deliberately NOT staged (`?? null`, spread in only when present, and `docs/180`'s real KES 1 push succeeded without it); `PALPLUSS_WEBHOOK_SECRET` IS, although deliveries are unsigned today, because with no secret configured the day Palpluss signs is the day `secret: ''` makes every delivery `invalid` → 401. ⛔ STILL OPEN: the tenant is still SHARED with another product; callbacks arrive UNSIGNED until `lastdonor.org` is a registered webhook domain; no float monitor; `cron/payhero-float` now watches a dead rail; nothing sweeps `palpluss_payment_requests`; and these routes have never taken a real donation while PayHero has taken every one. §9: no browser, no deploy, no money moved.** |
| `186-PASSWORD-FLOOR-IS-SIX-AND-THE-SCREEN-HELD-ITS-OWN-POLICY.md` | **Owner decision 2026-12-03: the password floor is 6, down from 10 — and the one-number instruction would NOT have moved it where a new user meets it.** The floor was written out FOUR times, and [VERIFIED by reading all three files plus the API route] `src/app/register/page.tsx` declared its **own** `const registerSchema` with its own `.min(10)` and **never imported `passwordSchema`**, while `api/auth/register/route.ts` parses the one in `validators/user.ts` — two schemas under one name, two independent policies. So editing the shared schema alone makes the API accept a 6-character password while the screen goes on refusing it and **the request is never sent**; `reset-password` was half-wired, deriving validation from the schema and hand-writing its on-screen checklist, so it would have said "At least 10 characters" over a field accepting 6. Now one `PASSWORD_MIN_LENGTH`, one `PASSWORD_RULES`, and the register screen's password field IS `passwordSchema`. ⚠️ Length was never the only control and that matters more at 6: `checkPwnedPassword` (HaveIBeenPwned) runs on **both** set-password routes after validation and before hashing, so a short breached password is still refused — but it **fails open** on timeout by deliberate decision, so it is a mitigation, not a guarantee; online guessing is bounded by the docs/126 lockout at 5 and the `auth` tier, offline by HMAC-pepper + bcrypt cost 12. [ESTIMATE, combinatorial over 94 printable ASCII] the floor gives up ~7.8×10⁷ of brute-force work for a *randomly chosen* password — an upper bound on search space, NOT a model of human choice, which is why the breach check carries more weight here than the arithmetic; [UNKNOWN] what that costs in wall-clock, no benchmark was run. ⛔ Character classes and the 128 max are UNCHANGED, and no existing account is affected (`loginSchema` is `.min(1)`, a presence check; nothing re-validates a stored password). Held by `password-policy.test.ts` (12 tests, 4 rules): rule 1 EXECUTES both halves because text cannot see which way a comparison points (docs/162 §5.1), with a length-only sample and an anti-vacuity row, plus a test requiring the label to NAME the floor since rule 1 measures behaviour only; rule 2 permits `.min(1)` forever (a presence check, used by `login/page.tsx`) and bans anything above; rule 3 DISCOVERS the consumer screens from disk; comments are stripped before every sweep, because this change's own comments quote the forbidden forms (docs/116 §4, docs/167 §8). 9/9 mutations behave. ⚠️ **R8 came back BAD first and the TEST was wrong**: `register/page.test.tsx` pinned three literal rule labels, so rewording copy broke it (docs/160 §5.2 in a test edited after reading it) — it now asserts the property, *exactly one rule unmet and it is the length one*. ⚠️ **And my own anti-vacuity control asserted the wrong property**: it required the policy file to CONTAIN `At least \d+ characters`, which it must not — that label is a template literal interpolating the constant. ⚠️ **§5 A SILENT REFUSAL THIS CHANGE INTRODUCED, caught by reading its own diff, and an earlier draft of the doc wrongly called it pre-existing**: `passwordSchema` carries `.max(128)` and the deleted local copy did not, so an over-long password went from *sent, server message displayed* (`page.tsx:132-137` surfaces `body.error.message`) to *blocked client-side with every rule green and nothing shown* — because [VERIFIED by grepping every `errors.` reference] that page rendered `errors.name` and `errors.email` and **no `errors.password`**. Fixed here, not filed, since the fix for one silent divergence caused it; the field now renders a `role="alert"` message wired into `aria-describedby`, and a test asserts all four rules read met AND no request is made AND a message naming the maximum appears. Still not done: the checklist has no maximum ROW (cosmetic, product call). Also: three tests had PINNED the old floor (`'Short1'` is six characters and became VALID; a nine-character "below min"; a seven-character "weak" submission that became a successful registration) — the docs/109/150/170/175 shape, a test holding old behaviour in place, for the fifth time. ⛔ NOT deployed. ✅ **AMENDED 2026-12-04 (§8): both screens were then driven in CHROMIUM at 390px**, superseding this row's earlier *"no browser (jsdom only)"* and *"reset-password … structural, not executed"* — the checklist reads **"At least 6 characters"** on BOTH screens, the five-character refusal renders between the checklist and the button, and **§5's case rendered for real**: 131 characters shows all four rules GREEN with *"Password must be under 128 characters"* beneath, which without the fix is four green ticks and nothing else. 0px overflow on all seven states. ⚠️ Still unmeasured: contrast, focus, screen reader — and it was `next dev` (whose CSP differs by design, `docs/64`) on a build **production does not carry**, so no production screenshot of this can exist. ⚠️ The probe first grabbed the FOOTER newsletter's email input (`getByLabel('Email')` matches it too — `docs/151`'s trap); strict mode refused rather than filling the wrong field. |
| `187-PAGES-SAY-LESS.md` | **Owner decision 2026-12-04: a page carries the words its own job needs and no more — *"the signup page violates this rule. Its meant for signup not stories!!!!"*. The running record of the copy pass; one section per page.** `/register` [VERIFIED Chromium 390px] went **81 → 33 words** in `<main>` and **2,098 → 1,836px**, the card itself losing 262px — before the cut **the first input sat below the fold** behind a heading, a subtitle and three bullets. ⛔ Three of the four removals were more than long: a *"takes under 30 seconds"* claim nobody measured; the three-bullet slot, which `docs/122` AND `docs/127` had each already had to correct for naming features that do not exist — **two rounds on one list means the slot was generating the claims**, so the slot goes; and *"We'll never share or sell your email"*, which is **FALSE** — `/privacy:154` discloses **"Resend: For transactional emails"** as a recipient and `/privacy:12` claims only *"never share it **for profit**"*, so the signup page promised more than the policy it reassured about (`docs/152`'s class). ⚠️ **A guard went red and was RIGHT to**: `account-promises.test.ts`'s control pinned those three bullets precisely so its two ABSENCE rules could not be satisfied by going silent — and going silent is what the owner asked for. ⛔ It was NOT deleted or weakened: `the sweep reaches something` already covers the vacuity case (4 screens, each >100 chars), and the control now asserts `/register` is still a **signup form**, which is **stronger in one direction the old one could not see — a page that kept its pitch and lost its form passed it**. [VERIFIED by mutation: renaming `id="password"` takes it 7 passed → 1 failed.] Held by `auth-screens-are-forms.test.ts` (6 tests, screens DISCOVERED from disk, comments stripped): no `<ul>`/`<li>` on an auth screen; an anti-vacuity rule that the form still collects name/email/password and still submits; and a DERIVED rule forbidding the never-share claim, with a premise test on `/privacy` so it is re-decided rather than outliving its reason. 5/5 mutations behave. ⚠️ My own anti-vacuity control failed first and **the control was wrong, not the code** (`strip()` leaves the JSX braces, so `.trim()` is `"{ }"`) — `docs/186` §6 one day later. ⛔ Reported NOT fixed: **the sitewide footer is most of an auth screen's remaining height** — 20+ links, a newsletter form and a tagline under a 3-field form — a decision about every page, not this one. NOT deployed; no screen reader; contrast unmeasured. **§5 `/newsletter` 158 → 20 words, and length was the least of it**: [VERIFIED] `send-newsletter` IS scheduled `0 14 * * 4` (Thursday) and **REFUSES EVERY RUN** — `route.ts:55-66` returns `skipped: true, sent: 0` without `MAILING_POSTAL_ADDRESS`, **ABSENT from production's 35 secrets** — so *"One email every Thursday"* named a cadence the job cannot keep, beside a chip reading *"Only when there is something to say"*. ⛔ It also carried **a NAMED ENDORSEMENT** (*"Linda R., donor from Ohio"*, quoted on receipts she received) and **an invented figure labelled as real** (*'"47 donors raised $3,200 for Maria's family." Real numbers, real names'*) — `docs/36`'s forged-attribution class. ⚠️ **The file's own comment called the quote "a single real testimonial"**, which is what made it worth checking rather than reading past. ✅ A falsifier NARROWED it: `components/homepage/Testimonials.tsx` looked like the same problem at scale and is **dead code** (never imported across 1,117 tracked files) holding trust signals, not quotes — so the fabrication was confined to one page. Held by `newsletter-promises.test.ts` (6 tests, 4/4 mutations fire): no cadence, no blockquote/initialled-name attribution, no money figure, anti-vacuity that it is still a subscribe form, **plus a PREMISE test on the cron's refusal** so the rule is re-decided rather than outliving its reason. ⛔ **§6 `/donate` STOPPED, owner's call**: 437 words and the worst remaining action page, but its FAQ feeds a **`FAQPage` JSON-LD** (`:157-165`, the thing `docs/61` says earns the rich result) and its *"no physical goods / shipping / returns"* language is **card-processor compliance**, not marketing. ⚠️ And this sandbox's fund is USD→card while production's is KES→Palpluss (`docs/147`/`docs/185`), so the rail-dependent copy here is not what production renders. |
| `audit-2026-10-14/` | Raw agent reports + executable proof scripts behind docs/29 |

---

## Commands

```bash
npm run dev            # dev server (Turbopack)
npm run lint           # ESLint
npm run typecheck      # tsc --noEmit
npm run test:unit      # Vitest (8855 pass + 16 skipped, 321 files passed +
                       #   3 skipped = 324, as of 2026-12-03)
                       #   ⚠️ The "8839 … 320 files" this line carried was the
                       #   2026-11-26 figure. The +16/+1 delta was TRACED, not
                       #   waved through (docs/89): password-policy.test.ts is
                       #   12 new tests; user.test.ts and input-sanity each
                       #   gained 1 by splitting a boundary assertion in two;
                       #   register/page.test.tsx gained 2 (a password at the
                       #   floor accepted end to end, and one over the maximum
                       #   refused with a message).
                       #   ⚠️ The "8066 … 280 files" this file carried was stale
                       #   by 99 tests and 9 files (docs/154, docs/155), and the
                       #   "7739 … 267" before that was stale too. THIS LINE
                       #   GOES STALE EVERY TIME. Measure before quoting it.
                       #   ⚠️ A large jump is not always new coverage: docs/144
                       #   added 19 icon wraps, and icon.test.tsx is five
                       #   `it.each(ALL)` blocks, so one wrap is ~5 tests.
npm run test:integration  # Vitest + a throwaway Postgres (392 tests, 38 files,
                       #   as of 2026-11-25). Needs DATABASE_URL pointed at a
                       #   THROWAWAY cluster - every file truncates it (docs/98).
npm run test:e2e       # Playwright: 2 Chromium projects, 23 files
                       #   COLLECTS 188 (94 per project). On the runner
                       #   2026-10-31: 164 pass / 0 fail / 24 skips (82+82),
                       #   0 flaky. ⚠️ The "166 pass (83+83)" this file
                       #   carried was stale by one test per leg. It was
                       #   RECONCILED rather than waved through, because two
                       #   fewer passes is docs/89's failure mode: 94
                       #   collected = 82 passed + 12 skipped per leg, and
                       #   164 + 24 = 188, so nothing is silently skipped.
                       #   Count with `npx playwright test --list`.
                       #   The "138/0/24" this file carried for days was STALE
                       #   in both numbers, and the suite was RED: see
                       #   docs/131 §5.5 for the single-use invitation two
                       #   projects shared, and §5.5a for the fix.
                       #   In THIS sandbox: PW_CHROMIUM_EXECUTABLE=/opt/pw-browsers/chromium
npm run e2e:build      # seed THEN build — use this if you build the server by hand
npm run db:generate    # safe since 2026-10-14 (docs/34): diffs the baseline snapshot
npm run db:migrate     # safe since 2026-10-14 (docs/34): applies the validated baseline
```

**This project runs on Node 22.** `.nvmrc`, `package.json` `engines`, the
Dockerfile's `ARG NODE_IMAGE` and the workflow's `NODE_VERSION` must all
agree, and `src/ci-node-version.ratchet.test.ts` fails the build if they
drift. CI was pinned to Node 20 until 2026-10-22 — a version nothing else
used and which went end-of-life on 2026-04-30 — which is how three tests
came to fail in CI and pass everywhere else. See `docs/97` §5.1.

Before any commit: `npm run lint && npm run typecheck && npm run test:unit`
must all pass. **Run them yourself.** They are no longer the *only* gate,
but they are the fast one and the one you control.

**CI executes as of 2026-10-22, but only when DISPATCHED BY HAND**
(`docs/97` §1a). The owner settled the billing charge, the account lock
lifted, and run 5 is the first fully green run in this project's history:
lint → typecheck → unit → security audit → build, all passing.

⛔ **A `push` or `pull_request` run has still never existed.** All five runs
in repo history are `workflow_dispatch`. The merge to `main` was received by
GitHub (`PushEvent`, `ea3d6e89`) and created no run. Ruled out: `paths-ignore`
(9 of the 12 changed files are outside both patterns), a parse error (the same
commit dispatches green), the trigger definition, and the lock. The likely
cause — **marked as inference** — is that GitHub suppresses workflow runs for
pushes authenticated as a bot, and every push this repository has ever had came
from an agent session. **So do not assume CI gates a push until a
push-triggered run has actually been seen.** `npm ci` must succeed,
so **keep `package-lock.json` in sync with `package.json`** — and note that
`npm ci` installs only what is *declared*: three test files were importing
`glob` as an undeclared transitive dependency of `@sentry/nextjs`, which
worked purely by npm's hoisting. If a test imports a package, declare it.

Every suite now runs in CI — but do not over-trust a green tick, for the
reasons under each:

- ✅ **Integration now runs, with no secret** (`docs/98`). `integration-tests`
  brings its own `postgres:16` service container and a literal
  `DATABASE_URL`, so `TEST_DATABASE_URL` is not referenced by that job.
  **83/83** when `docs/98` landed, verified on three consecutive
  freshly-migrated databases; **149/149** as of 2026-10-25, **315/315** as of
  2026-10-29.
  **⛔ Never point `TEST_DATABASE_URL` at production**: that job runs
  `db:migrate` and then a suite whose every file calls `clearDatabase()` in
  `beforeEach`. Run the suite yourself with any throwaway Postgres —
  `DATABASE_URL` is the only variable it needs.
  **Integration tests run SERIALLY and must stay that way**
  (`fileParallelism: false` in `vitest.config.integration.ts`). They share
  one database and each file truncates it, so parallel runs raced: three runs
  from identical fresh databases gave 50, 23 and 18 failures. Do not remove
  those lines to go faster; the run takes ~20s.
- ✅ **E2E RUNS IN CI as of 2026-10-22, and run 8 is the first execution of
  this suite on a runner in the project's history.** Whole pipeline green.
  Like `integration-tests`, the job brings its own `postgres:16` service
  container, and it references **no repository secret at all** — every value
  `validate-secrets.ts` requires is a format or entropy check, so they are
  literal throwaways in the workflow. Per leg: Desktop Chrome 64 passed / 12
  skipped (2.0m), Mobile Chrome 63 passed / 12 skipped / **1 flaky** (2.3m).
  Locally, both legs together: 128 passed, 0 failed, 24 skipped in 241s.

  ⛔ **One flaky test is not "green"** (`docs/99` §8.6). `e2e-03` failed its
  first attempt on the mobile leg with a strict-mode violation reporting
  **five** `<article>` elements where the fixture seeds four campaigns, and
  passed on retry — the job is green because `retries: 2`. It does not
  reproduce locally (6 loads at the same device, 4 articles every time), the
  SSR HTML has exactly 4, and `CampaignGrid.loadMore` dedupes by id, so
  pagination is ruled out. The raw error is kept in `docs/99` §8.6 for
  whoever meets it again.

  The earlier "32 failed / 25 passed" in this file is **withdrawn** — that
  run had concurrent axe probes crashing browsers, so it measured
  contention.

  The reconciliation that got there found **five product defects in
  application code**, not in specs — invalid tablist ARIA on the homepage
  and the same class on `/campaigns`, two dark-mode toggles holding stale
  copies of one global, and a `role="radiogroup"` with no roving tabindex
  or arrow keys. Read `docs/99` §8 before touching `e2e/`.

  **All 24 skips are declared in specs with named reasons** — 14 for the
  dead Stripe card rail (`docs/72`), 10 for the missing sign-in fixture.
  **Never gate a test body on `if (await locator.isVisible())`**: that
  method does NOT wait (its `timeout` option does not make it poll), so ten
  tests across seven files were silently skipping their bodies and
  reporting a pass. Assert with `expect(...).toBeVisible()`, or declare the
  skip.

  **If you run E2E locally**, use **`npm run e2e:build`** (= seed, then
  build) if you build by hand — `globalTeardown` empties the fixture after
  every run, and `next build` prerenders `/donate`, so building without
  seeding bakes in "not accepting donations" and fails 14 tests with no
  code change. `DATABASE_URL` must point at a throwaway Postgres (the
  fixture refuses the Supabase pooler, Supabase direct hosts, Fly internal
  and an unset URL), and `docs/99` §6 lists the rest — including
  **`PASSWORD_PEPPER`**, whose absence 500s every route in a production
  build while Playwright reports only a `webServer` timeout with zero tests
  collected, and **`AUTH_TRUST_HOST=true`**, without which every
  `/api/auth/session` fails with `UntrustedHost` off Vercel and the
  middleware's auth layer goes inert.

  ⚠️ **`docs/99` §6 is missing two**, found 2026-10-31 (`docs/164` §7):
  `next start` refuses to boot without **`CRON_SECRET`** and
  **`STRIPE_WEBHOOK_SECRET`**, failing its instrumentation hook with
  `[SECRET-VALIDATION] FATAL` and then answering **500 on every route** — a
  symptom that reads exactly like the change under test having broken the
  app. Format-only throwaways are enough. The log line naming them is the
  first thing the server prints, 10 lines above the wall of stack traces.

  ⛔ **`ss` is NOT installed in this sandbox**, so `ss -lntn | grep :PORT ||
  echo none` prints `none` whether or not anything is listening (`docs/167`
  §8). Check a port with `curl`, a database with `pg_isready`. This matters
  because `pkill -f` also matches its own shell (`docs/139` §11), so a server
  you believe you stopped can still hold the port — the replacement dies with
  `EADDRINUSE` into its log file and the OLD build keeps answering 200. With
  `.next` rebuilt underneath it, its content-addressed chunks are gone and the
  client never hydrates: a browser probe then reports **0 buttons and 0 inputs
  on a listing page**, which reads like a clean, empty, passing measurement.
  Kill by PID and confirm with `curl` before trusting anything you measure.

  Only the two Chromium projects run by default. Firefox and WebKit sit
  behind `PW_ALL_BROWSERS=1` because nothing in this repo installs them;
  that **WebKit gap is open and uncovered**, not closed.
- **Docs-only changes do not trigger CI at all** (`paths-ignore` on
  `docs/**` and `**/*.md`). Safe today because no test reads markdown —
  but if branch protection is ever added requiring `ci-complete`, a
  docs-only PR becomes unmergeable. `docs/97` §6.2 has the fix.

Every job declares `timeout-minutes`, and a ratchet enforces it: no job over
30 minutes, no pipeline over 200 job-minutes. **Do not raise a timeout to
make a job fit** — GitHub's default is 360 minutes per job, which was
3,240 job-minutes of silent exposure across the nine job instances before
this landed.

---

## Deployment is manual, and the owner runs it

Owner instruction, 2026-10-22: **do not deploy.** Land work on a branch,
run the gate, and stop there. The owner deploys from their own Windows
machine with **`.\scripts\deploy.ps1`** (see `docs/96`), which runs
lint + typecheck + unit tests before building, refuses a dirty tree or a
branch behind its remote, and reads the health endpoint afterwards.
⛔ **`scripts/deploy.sh` is NOT the bash equivalent, and this line used to say
it was.** [VERIFIED 2026-10-27 by reading it] that script runs **no gate at
all**: lines 31-73 parse flags, set `SSL_CERT_FILE`, check `FLY_API_TOKEN` and
call `flyctl deploy`. There is no lint, no typecheck, no test, no dirty-tree
check, no branch check and no health read. It is a flag wrapper, and the
reasons it exists are `--depot=false` and the proxy CA, not safety. **If you
deploy with it, you are the gate** — run
`npm run lint && npm run typecheck && npm run test:unit` yourself first.
⛔ **And until 2026-10-30 it reported a FAILED deploy as finished** (`docs/155`
§8): on a release that aborted with `408: failed to launch VM`, leaving
production on the previous version, it printed `deploy finished in 380s` plus a
populated sitemap report and **exited 0**, four lines below flyctl's own
`Error: release command failed`. It now reads the latest release's STATUS from
Fly and refuses to report success unless it is `complete`. **Do not take its
word for a deploy landing without that check being present** — and never infer
success from the exit code alone, which was 0 on that failure while a direct
`flyctl deploy --image` on the same failure returned 1. Either
script needs `fly auth login` or an **org-scoped** `FLY_API_TOKEN` — a builder-
or deploy-scoped token cannot see the app — and takes roughly 6 minutes
(measured: 364s for v109).

This means **`main` can be ahead of production**. Do not infer the
deployed version from the repository: read it with
`fly status --app lastdonor`, and remember that `/api/v1/health` reports
`commit: "local"` and tells you nothing about which commit is live.

**A new cron job needs TWO deploys, in order: the app, then the Worker.**
Added 2026-10-24. `workers/cron/src/index.ts` imports `dueJobs` from
`src/lib/cron-schedule.ts`, so the schedule is **bundled into the Worker at
`wrangler deploy` time** — it is not read from the app at runtime. Adding a
row to `CRON_JOBS` (the export; this file called it `CRON_SCHEDULE` until
2026-10-27) therefore changes nothing in production until the
Worker is redeployed, and redeploying the Worker *first* makes it call a
route the live image does not serve yet (a 404 the Worker logs and nothing
else surfaces). Deploy the app, confirm the route answers **401** rather
than 404 unauthenticated, then redeploy the Worker. ✅ `refresh-fx-rates`
was the worked example and is now DEPLOYED AND FIRING: first run
**2026-10-25T02:00:05Z**, 151 rates stored, verified from the production
database (`docs/105` §7.7a). **Every job in `CRON_JOBS` is now observed
firing in production**, `verification-reminders` included (first run
**2026-10-25T09:00:05Z**, `docs/110` §7.5a — and the adjacent `*/5` ticks are
the control: both dispatched two jobs and neither included it, so the daily
predicate is not firing on every tick). ⚠️ The Worker logs the HTTP status and
deliberately never reads the response body, so `ok 200` proves a job RAN and
says nothing about what it did — that is in its `cron.%` audit row.

**The Cloudflare proxy is ON as of 2026-10-24 (v96), and that ordering
constraint is now spent.** See `docs/105` §7. The resolver decides per request
and is correct whether the proxy is on or off, so there is nothing left to
sequence. ⛔ Do NOT raise `TRUSTED_PROXY_HOPS` to 2 to "account for
Cloudflare" — a hop count cannot describe two ingress paths, and both of this
app's paths stay reachable.

⚠️ **Deploying from a sandbox: Fly's default depot builder does not work
here** — `x509: certificate signed by unknown authority`, because its gRPC
client ignores `SSL_CERT_FILE`. Use **`--depot=false`**. And `--build-only`
does NOT push the image (it only tags it on the builder, and an unreleased
image is garbage-collected within the hour), so a later `--image` release
fails with `Could not find image`. Run the full deploy, or pass `--push`.

⚠️ **A release can abort AFTER the image is pushed, and retrying needs no
rebuild.** Added 2026-10-29, see `docs/146` §9 and §9.1a. `fly.toml` runs
migrations as a `release_command`, which needs a fresh ephemeral machine, and
**4 of 6 launch attempts across two deploys failed with `no capacity available
in arn`** — nothing to do with the change being deployed. [VERIFIED after every
failure] **an aborted release leaves production untouched**: the old version
stays live and healthy and `fly releases` records the attempt as `failed`.

⛔ **CORRECTION, 2026-10-30 (`docs/153`): the "no orphaned release machine"
half of that was wrong.** This line used to end *"and `fly machine list` shows
no orphaned release machine holding capacity"*. Across **nine** failed release
attempts in one day — three wordings, `408` launching the VM,
`deadline_exceeded`, and `machine failed to start` — **a failure often leaves a
machine in `fly_app_release_command` stuck in state `created`**, and seven were
destroyed by hand. ⚠️ **NARROWED 2026-10-30 (`docs/155` §8.2): this used to say
"every single failure".** Across three more failures that day (v159, v160 and an
`--image` retry) `fly machine list` reported **0** such machines each time, so
"every" was too strong — they accumulate *sometimes*. Clearing them costs
nothing, so always check:

```
fly machine list --app lastdonor | grep fly_app_release_command
fly machine destroy <id> --app lastdonor --force     # state `created`, holds no data
```

⚠️ Whether those orphans **cause** the next `408` is **[UNKNOWN]** and
deliberately not claimed — they hold a slot in the same region that the next
attempt needs, which is suggestive and not evidence. What is verified is that
they accumulate, and that clearing them before each retry is cheap. The app
machine is a different process group (`app`) and is never the one to destroy.

So retry, and retry **the pushed image** —
`fly deploy --app lastdonor --image registry.fly.io/lastdonor:deployment-…`
(the tag is in the deploy log) skips the six-minute build and keeps the
database URL off the command line, since `--prerender`'s build secret is only
needed while building. ⛔ Do NOT change the region to work around it: that is
production topology.

⛔ **Never use GitHub's "re-run failed jobs" on this workflow — dispatch a fresh
run.** Added 2026-10-31, see `docs/159` §7.3. `ci.yml:34-36` declares
`concurrency: group: ci-${{ github.ref }}` with `cancel-in-progress: true`, and
re-running a run that already owns its group **deadlocks**: it waits for a slot
held by itself. [VERIFIED] the run sat `queued` with **zero jobs created** for 35
minutes, `updated_at` frozen, and a cancel was refused with `409 Cannot cancel a
workflow re-run that has not yet queued` — GitHub calling it *not queued* while
the run read `queued`. A fresh `workflow_dispatch` on the same sha started at
once and went green on all eight jobs. The stuck run stays `queued` forever and
is harmless.

⚠️ **`flyctl machine list --app lastdonor` can answer "No machines are available
on this app" while a machine is running and healthy.** Measured 2026-10-31
(`docs/159` §7.2) against `flyctl status`, which showed the same app's machine
`started` with 1/1 checks passing on the version just released. That matters
because `machine list` is what the orphaned-`fly_app_release_command` check
above uses — run that way it can report "none" when it can see nothing at all.
**Confirm with `flyctl status`**, whose PROCESS column names every machine.

⛔ **`flyctl status` DOES IT TOO, so neither tool is trustworthy on one read.**
Added 2026-10-31, see `docs/165` §10.2. Observed: one `flyctl status` returned
the App block with `Image │ -` and **no Machines section at all**; a second
call three seconds later returned the table correctly. ⛔ **Treat an empty
machine table as a FAILED READ, never as "no machines"** — read it twice, and
`&&`-chain any destroy behind a read that actually printed. I destroyed a
stale machine on an empty confirming read (the pairing was stable across two
earlier reads, so the outcome was right and the confirmation still did not
happen).

⛔ **AND THAT BLINDNESS CAN CAUSE A PARTIAL ROLLOUT, not merely a confusing
readout.** Added 2026-10-31, see `docs/163` §9. The v169 deploy printed
`This deployment will: * create 2 "app" machines` and then **`No machines in
group app, launching a new machine`** — flyctl could not see the healthy v168
machine, so it launched two fresh ones and left the old one `started`.
Production ran **three** `app` machines, one on v168. The deploy before it, on
the same config, read `Updating machine config for 83779ef7797d48`, so this is
per-deploy, not configuration. ⛔ **If a deploy log says it will *create* app
machines on an app that already has one, the rollout is already wrong** — read
the machine table before trusting the release.

⛔ **A `complete` release and a 1/1 passing machine do NOT mean the rollout
landed — count the machines and read their VERSION column.** Added 2026-10-31,
see `docs/161` §7.2. Fly can **replace** the app machine instead of updating it
in place (`Creating machine for <old-id>` in the deploy log) and leave the old
one `started`. After v167 production ran **two** machines in process group
`app`, one on 167 and one on 166, **both 1/1 passing**, behind the same proxy —
so traffic was load-balanced across two versions for 35 minutes. Measured on
the live donate page: **8 of 14** requests served v167 and **6** served v166.

⚠️ Every signal normally checked was green and none of them can see this: the
health check answers 200 on both images, and `fly status`'s single-line `Image`
field names only the newest release, so it agreed with the deploy while half
the traffic disagreed. The `--prerender` sitemap report (`docs/119`) is also
blind to it.

⛔ **And the damage is worse than stale HTML: a split deployment BREAKS page
loads.** Added 2026-10-31, see `docs/163` §9. A Next chunk filename is
content-addressed, so each version's assets **404 from the other version's
machines** — [VERIFIED, 24 requests each] `page-ce060f4d….js` answered
`200=7 / 404=17` and `page-6b447671….js` `200=17 / 404=7` while three machines
served two versions. In a browser that lands as a `ChunkLoadError`: **5 of 9
loads at 390px rendered no donate bar at all**, because the client component
never mounted. So a partial rollout is not a cosmetic version skew to clean up
at leisure; it is a live outage for roughly half of visitors.

**The cheap check is the chunk hash**, and it needs no Fly access: fetch one
page ~20 times and count distinct `page-<hash>.js` values. Two hashes is a
split. To tell which hash is the new build, fetch each and grep it for
something only the new code contains.

⛔ **But it is NOT decisive, and this line used to say it was.** Added
2026-10-31, see `docs/165` §10.1. A change that touches only SERVER components
alters no client code, so the page's client chunk hash is legitimately
IDENTICAL between the two versions. Measured on the v171 split: **20/20 the
same hash while two machines really were serving two versions.** For a
server-only change the discriminator must be the BEHAVIOUR — the new copy was
present on **12 of 16** loads and absent on 4, and read 16/16 once the stale
machine was gone. **Pick a probe that the change actually alters.**

So after every deploy read the machine table, and treat anything but **one
machine per process group, all on the new version** as a partial rollout. A
stale `app` machine is destroyed the same way as an orphaned release machine
(`flyctl machine destroy <id> --app lastdonor --force`) — but it is the live
app, so ⛔ **that is a Gate-8 action: confirm which id carries which version
immediately before the command, and get the owner's say-so.**

⚠️ **A GitHub job-log fetch can return `ServerBusy — Egress is over the account
limit` as an XML body** where the log should be. Read as an empty log it looks
like "the job failed with no output". The MCP log tool returned the real
content.

When you touch `.github/workflows/`, remember that a valid YAML file can still
be an invalid workflow: Actions expressions are a second language nested inside
it, and GitHub only parses them server-side. `src/ci-workflows.ratchet.test.ts`
covers the four defects known to be fatal and locally invisible.

---

## Conventions that are load-bearing

These exist for a reason; changing them has consequences beyond the local file.

- **Auth is JWT** (`src/lib/auth.ts`), not database sessions. This is what makes
  horizontal scaling free. Do not switch to DB sessions without reading
  `docs/26` §1.
- **The DB driver sets `prepare: false`** (`src/db/index.ts`) because Supabase's
  pooler runs in transaction mode on port 6543. Do not remove it. Migrations
  use port 5432 (session mode).
- **Middleware is default-deny.** New API routes are protected unless added to
  `PUBLIC_API_PREFIXES` in `src/middleware.ts`. Add to that list deliberately.
- **Cron routes authenticate via `verifyCronAuth`** (timing-safe Bearer compare).
  Every new cron route must call it.
- **The client session is read once, through `SessionBootstrap`.** Resolved
  2026-10-15, see `docs/44-SESSION-READ-RATE-LIMIT-ADR.md`. The outer
  `SessionProvider` is deliberately seeded with `session={null}`: that is what
  stops it fetching on mount and echoing its own BroadcastChannel announcement
  back into a second `GET /api/auth/session`. Do not remove that prop and do not
  mount a bare `SessionProvider`. Components that branch on being signed in use
  `useAuthState()` from `src/lib/auth-state.ts`, not `useSession().status`:
  a 429 or a failed read must render as **unknown**, never as signed out.
- **Migrations: one baseline, two inert directories.** Resolved 2026-10-14, see
  `docs/34-MIGRATION-BASELINE-ADR.md`. `drizzle.config.ts` points at
  `src/db/migrations-v2/`, which holds a single baseline generated from
  `schema.ts` — 179 statements, 31 tables, 24 enums, in 659 lines — that was
  validated against the live database inside `BEGIN … ROLLBACK` before adoption.
  (Corrected 2026-10-14: "659 statements" was the line count.) `src/db/migrations/`
  retains the original 33 files for history and is **inert**: the migrator reads
  only the journal of the directory `out` names (`drizzle-orm/migrator.js:12`).
  **Add new migrations to `migrations-v2/`, never to `migrations/`.**

  Why the old directory was abandoned: it holds **two overlapping lineages that
  cannot be replayed together** — `0007_smart_tusk.sql` (journaled) is a late
  regenerated baseline creating 15 enum types that `0015`, `0018` and `0019`
  (unjournaled) create again. Proven by a dry run failing with
  `42710: type "notification_type" already exists` against a database confirmed
  to hold zero enums. Separately `0027` adds a CHECK for `failed_login_count`,
  a column no migration there creates.

- **Donation idempotency — RESOLVED 2026-10-14.** The baseline creates
  `CREATE UNIQUE INDEX "idx_donations_stripe_payment_id"`, so the canonical name
  is genuinely UNIQUE and `onConflictDoNothing({ target: stripePaymentId })` in
  `payment-service.ts:103` is sound. This supersedes the earlier warning that
  `0000:190` created that name NON-unique while only unjournaled `0015:49`
  created a unique one under a different name. **Never drop this index** — it is
  the only replay protection against duplicate Stripe webhooks.

- **Stripe metadata is the disaster-recovery substrate.** `create-checkout`
  writes full donor context onto every PaymentIntent, which makes `donations`
  reconstructible from Stripe alone. Preserve this in any refactor.
- **Echo counters are incremented at the source. Use the helper.**
  Resolved 2026-10-18, see `docs/89-ECHO-COUNTERS-AT-THE-SOURCE.md`.
  `update_count`, `message_count` and `seed_donation_count` were never
  incremented by anything for four years of this codebase's life;
  `cron/reconcile` repaired them nightly. That stopped being survivable
  when the scheduler went live (docs/66) and `update-phases` began
  writing an organiser update every five minutes: measured the same
  night, the drift went from 1 campaign to 4 in 53 minutes.
  **Insert campaign updates and messages through
  `insertCampaignUpdate` / `insertCampaignMessage` in
  `src/lib/echo-counters.ts`**, passing your transaction handle when
  you have one. A ratchet fails the build on a direct
  `.insert(campaignUpdates)` or `.insert(campaignMessages)`. Reconcile
  step 5 remains the backstop and should now find nothing.

- **No request may issue more than THREE concurrent database queries.**
  Added 2026-10-17, see `docs/87` amendment 5. The pool is `max: 5`
  (`src/db/index.ts`), shared by every request on the machine, and the
  admin layout's `auth()` takes one of those alongside every admin page.
  `src/db/pool-fanout.ratchet.test.ts` walks the AST of every page,
  route and lib file, resolves helper calls three levels deep, and fails
  the build if any entry point exceeds three or if `max` changes.
  `/admin/settings` used to issue seven and took 15,330ms in production
  while leaving backends stuck in `active`/`Client/ClientRead`; the same
  page now answers in ~400ms. If a screen needs more data, collapse the
  queries (FILTER aggregates and scalar subqueries usually turn several
  counts into one round trip) or run a second batch after the first.
  Do not raise the number to make a page pass.

- **A campaign has exactly one currency, and two currencies are never added
  together.** Added 2026-10-21, see `docs/92`. Every amount column is an
  INTEGER in the MINOR units of its row's currency — not "cents", because
  UGX, RWF, XOF and XAF are zero-decimal and dividing those by 100
  understates them 100x. `donations` and `payhero_payment_requests` each
  carry a **composite foreign key** on `(campaign_id, currency)` referencing
  `campaigns (id, currency)`, which makes the rule a database guarantee and
  makes a campaign's currency **immutable once any donation exists**. Get a
  currency's exponent and bounds from `src/lib/money/currencies.ts`; render
  through `formatMoney` or `<Money minor currency>`. `getCurrency` throws on
  an unknown code rather than defaulting to USD, because a shilling figure
  with a dollar sign still looks like money. Where a cross-currency total is
  wanted, report per currency — never sum.

  ⚠️ **AMENDED 2026-11-02 by `docs/168` for `payhero_payment_requests` only.**
  That table's composite FK is now on **`(campaign_id, credited_currency)`**,
  because its `currency`/`amount` are the CHARGE — the rail's currency, which
  need not be the campaign's. The guarantee is unchanged in force and moved
  one column. `donations` is untouched: its FK still binds `(campaign_id,
  currency)`, and a campaign is still only ever CREDITED in its own currency.
  Nothing sums two currencies anywhere.

- **A campaign's DENOMINATION is not its payment RAIL.** Added 2026-11-02, see
  `docs/168`. `campaigns.currency` says what the appeal is stated in and what
  the campaign is credited in. What the donor is CHARGED in is decided by the
  rail: [VERIFIED] `payhero.ts:503` sends `amount` with **no currency field**,
  so M-Pesa charges KES as a property of the channel. Conflating the two made
  all 8 live USD campaigns uncollectable — the card rail 503s on dead
  credentials and the M-Pesa rail answered `WRONG_PAYMENT_RAIL`.

  Quote a cross-currency charge with **`quoteCharge`** from
  `src/lib/money/fx-quote.server.ts`, and persist what it returns. The donor
  enters the amount in the **campaign's** currency (GoFundMe's model), so the
  campaign is credited exactly what they chose and the rounding — always
  **UP**, never to nearest — is absorbed by the charge.

  ⛔ **Staleness refuses the charge.** A display can skip a figure; a charge
  cannot invent one. Past `MAX_FX_AGE_HOURS` the route answers
  `FX_UNAVAILABLE` and nothing is asked for.

  ⛔ **The rate is quoted once, recorded, and never re-derived.**
  `payment-service.ts` still may not import an FX module at all — re-reading
  the rate at settlement would move the credit after the donor agreed to the
  charge. `recordGatewayCharge` is handed the **CREDIT**, never the charge.

  ⛔ **`FX_MARGIN_BPS` is 0 and raising it is a COPY change first.** The
  platform promises "We take 0%… we receive no part of that fee" in five live
  surfaces including the share-card image and the Organization JSON-LD on
  every page, and PayHero performs no conversion of its own — so any spread
  is LastDonor revenue and makes that promise false.

  ⚠️ **Do NOT convert a campaign to the rail's currency to "fix" this.** That
  was tried and rejected: it destroys the global denomination the whole FX
  layer exists for, and makes the platform Kenya-only.

- **A round-up offers the next round figure, and rounds the CREDIT.** Added
  2026-11-05, see `docs/174`. Decide with **`roundUpOffer`** from
  `src/lib/money/round-up.ts`; `MpesaDonationForm` renders it as an opt-in
  control that sets the amount field and nothing else, so taking it is
  exactly equivalent to the donor having typed that number — one authorised
  debit, no balance, no mandate, no second charge.

  ⛔ **Never round the CHARGE.** The donor enters an amount in the campaign's
  currency and `quoteCharge` derives the debit; rounding the charge would
  take more from the donor and credit the campaign the same, which is a
  spread, and the platform promises "We take 0%" in five live surfaces
  (`docs/168`). Round the credit and let the charge re-derive.

  ⛔ **No offer below one full step**, or the KES 50.00 floor tile gets
  offered a round-up to KES 100.00 — doubling the smallest gift the platform
  accepts, aimed at the donor who chose the cheapest tile.

  ⛔ **No fee or cost claim in the copy.** The PayHero fee is banded
  (`docs/168` §10), so "this costs nothing extra" is false at amounts that
  cross a band, and `fee-claims.test.ts` forbids a rate on any user-facing
  surface regardless.

  ⚠️ The maximum guard lives in `nextRoundFigure`, which takes its bounds as
  arguments, because with today's constants it is unreachable through
  `roundUpOffer` and a test could not otherwise prove it bites.

- **`donations.stripe_payment_id` is the provider-reference column for every
  gateway**, and `donations.provider` says which. Values are namespaced
  (`pi_…`, `payhero_…`, `seed_…`) so two gateways cannot collide in the
  unique index that is the platform's only replay guard. **Read `provider`
  before calling any gateway API** — handing a `payhero_…` reference to
  `stripe.refunds.create` is the bug all four refund paths had. The column's
  name is a known misnomer, recorded as debt in `docs/92`.

- **A payment refusal may only say "nothing has been charged" when we KNOW
  it.** Added 2026-10-30, see `docs/158`. `classifyInitiationFailure` returns
  four kinds and the line that matters runs between two of them:
  **`transient`** means PayHero ANSWERED (5xx or 429), so it had the request
  and did not act — the reassurance is substantiated; **`unknown`** means **no
  response arrived at all** (timeout, DNS, TLS, socket reset), and the push
  carries a 20s deadline on a call that reaches Safaricom synchronously, so the
  request may have raised a prompt while we were giving up on it.

  ⛔ Do not merge those two kinds back together. They differ by one sentence of
  donor-facing copy and nothing else visible, which is exactly why
  `src/app/api/v1/donations/payment-outcome-claims.test.ts` exists — and that
  rule is DERIVED: it executes the classifier on a real no-response error and
  then reads the route branch for whichever kind comes back, so renaming the
  kind or reclassifying the timeout fails it too.

  ⛔ **An error raised by our own pre-flight guards is `PayHeroRequestNotSentError`,
  never `unknown`.** Eight guards inside `initiateStkPush` (amount bounds,
  minor-unit alignment, an unusable phone, the callback URL) threw a bare
  `Error` and so landed on the fallback — which told donors we might have
  charged them for a request that never left. [VERIFIED by execution: an http
  callback URL in a lab produced `kind=unknown` with
  `providerMessage: "callbackUrl must be https."`]

  ⛔ **`PAYMENT_OUTCOME_UNKNOWN` latches the pay button**, and only that code.
  Its message tells the donor not to send it again until they have checked
  their own M-Pesa messages, and the walk found the button still enabled
  directly beneath that sentence. Latching on every refusal is equally wrong:
  the cap refusal is decided before the gateway is called, so confirm-gating it
  would frighten donors whose money was never touched. A test pins both halves.

  ⚠️ The row stays `status: 'failed'` with no PayHero reference, which
  `settlePayHeroRequest` itself calls `unverifiable` — nothing can resolve it
  either way, and changing an enum on a live money table buys nothing today
  (`docs/129`). What must stay honest is the `failureReason`, which records the
  outcome as UNKNOWN rather than agreeing with the status beside it.

- **The donor's status poll must stop, and it must stop for TWO independent
  reasons.** Added 2026-10-31, see `docs/159`. The server already computes one:
  `status/route.ts:194` answers `keepPolling: !expired` from the row's real age,
  precisely so the browser can end the loop. `MpesaDonationForm` read that field
  and used it only to set a message, so the 5-second interval ran for as long as
  the tab stayed open - the donor under *"Waiting for your confirmation · 847s"*,
  and one outbound `getTransactionStatus` per tick per open tab for a payment
  that was over.

  ⛔ **`keepPolling === false`, never `!keepPolling`.** Stopping is an
  INSTRUCTION and must be explicit: a payload that omits the field is an
  unexpected shape, not the server saying the prompt is dead, and reading
  absence as "stop" would silently end every donor's wait the day the response
  shape changes. Three pre-existing tests whose mock answers the status poll
  with an *initiate* payload are exactly that case.

  ⛔ **And obeying the server is not sufficient.** `payhero-settlement.ts` has
  **no try/catch anywhere**, so an unreachable PayHero throws through to the
  route's outer catch and answers 500 - which carries no `keepPolling` to obey.
  Hence `MAX_POLL_ATTEMPTS`, and it is **DERIVED, never picked**:
  `ceil(PROMPT_LIFETIME_MS / POLL_INTERVAL_MS) + 12`. The invariant is that the
  client ceiling MUST outlast the server's prompt lifetime, or the browser gives
  up while the donor is still typing their PIN. The counter is a `useRef`:
  bumping state re-creates `poll`, re-runs the effect and re-arms the interval.

  ⛔ **`PROMPT_LIFETIME_MS` lives in `src/lib/mpesa-prompt.ts`, which imports
  NOTHING.** It was in `payhero-abuse-guard.ts` (now `mpesa-abuse-guard.ts`,
  docs/182), which imports `@/db` - and
  `docs/139` §7 is the rule: a constant shared across the server/client boundary
  lives in a module neither side owns.

  ⛔ **`unresolved` is not a failure.** The row stays `pending` server-side and
  PayHero may yet settle it, so that screen claims nothing - no *"did not go
  through"*, no *"nothing has been charged"* (`docs/158`) - warns that paying
  again pays twice, and offers **"Check again"**. That control is a functional
  requirement, not copy: [VERIFIED] nothing sweeps `payhero_payment_requests`,
  so the donor's own poll is the ONLY path by which a late settlement is ever
  discovered. ⛔ Which is also why a server-side age guard was **rejected** -
  refusing to re-check an old `pending` row would close that path. The cost
  being bounded is the client's job, because the client is what was looping.

- **`unverifiable` is not a kind of failure, and must not be reported as one.**
  Added 2026-10-31, see `docs/160`. `settlePayHeroRequest` answers
  `unverifiable` when it cannot establish what happened; the status route
  answers **`settled('pending', <message>, false)`** for it, and that is the
  row's ACTUAL state - [VERIFIED] both `unverifiable` returns happen *before*
  the claim at `settlement.ts:227`, so nothing has been written and PayHero may
  still settle it.

  ⛔ **Do not route it back to `state: 'failed'`.** That screen heads *"Your
  donation was not completed"* and appends, outside the `??` so
  unconditionally, three invented causes ending *"…or there was not enough in
  the M-Pesa balance"* - on the amount-mismatch path, addressed to somebody
  whose own audit row says *"Money moved but no donation row was written"*.

  ⛔ **Pass `keepPolling: false` explicitly.** `settled()` derives the flag
  from the state and `'pending'` derives to `true`, which reinstates the
  endless poll `docs/159` fixed. `unverifiable-claims.test.ts` checks both
  halves and DERIVES the forbidden states from the client's own mapping, so
  renaming a state or re-pointing that mapping fails it too.

  ⚠️ The genuine `case 'failed'` branch keeps its claim and a control test pins
  it: PayHero ANSWERED there, the reassurance is substantiated, and the three
  appended causes are exactly the three things PayHero collapses into `FAILED`.
  The rule is about the branch that cannot know, not about frightening every
  donor.

- **The card form refuses before collecting details it cannot use.** Added
  2026-10-31, see `docs/161`. `DonationForm` renders `CardRailUnavailable` at
  the **details** step when `stripePromise` is null, not only inside
  `CheckoutStep` — that step is reached after `create-checkout` returns a
  client secret, and in production that route answers 503, so the component's
  own honest notice was **unreachable** while donors filled in a form that
  could not work.

  ⛔ **The implication is ONE-DIRECTIONAL and the gate depends on it.** No
  publishable key ⇒ embedded checkout cannot mount ⇒ the donation cannot
  complete, so refusing is always correct. A key being present proves
  **nothing**: the secret key may still be dead, which is a separate blocker
  the server's 503 handles. So the gate may refuse too rarely; it can never
  refuse wrongly. ⛔ Do not "improve" it into a general availability check —
  that needs a Stripe round trip per render and breaks `docs/87`'s pool cap.

  ⛔ **No ledger row may use the past tense of a charge, on EITHER form.**
  `submitError` renders directly beneath the ledger, so *"Total charged today
  $25.00"* sat 95px above *"nothing has been charged"* after every refusal —
  measured on both the 503 path and the `docs/101` raise-cap path, the latter
  reachable whatever Stripe is doing. The figure is deliberately **not**
  blanked (a donor who retries wants their amount); only the tense was wrong.

  ⚠️ **AMENDED 2026-11-05 by `docs/175`: this was fixed on the card form and
  never swept to `MpesaDonationForm`**, which carried the identical wording
  with its own `error` block **36px** below the total — on the rail that has
  actually taken money, while the fixed form 503s to everybody. Both now read
  **"Total to pay today"**, and the guard is a sweep,
  `src/components/campaign/ledger-tense.sweep.test.ts`, which DISCOVERS every
  `*DonationForm.tsx` from disk. `DonationForm.ledger.test.tsx` still pins the
  card form's own ledger claims and could never have caught this: it renders
  one component.

  ⛔ Two of that sweep's rules were too weak on their first run and both are
  worth not re-weakening: *"the ledger renders money"* passes with the TOTAL
  blanked (three `<Money>` elements per ledger), and *"the file contains
  `role="alert"`"* passes with the refusal deleted (both forms carry others on
  their waiting and failed screens). The rules read the **total row's own
  `<dd>`** and the refusal's **position between the ledger and the pay
  button**.

  ⚠️ **Find the total row structurally, never by its label.** Two tests broke
  on this rename, and `money-currency.ratchet.test.ts` sliced from the literal
  — `indexOf` returned **-1**, so `slice(-1)` became the single character
  `'\n'`. It failed loudly; a different label length could have sliced a
  region that passed.

  ⚠️ **`DonationForm` tests must stub `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` in
  `vi.hoisted`** — the key is read at module scope. ⛔ Per file, never in
  `test/setup.ts`: a global stub makes the whole suite render a form
  production never shows, which is how this hid.

  ⛔ **The E2E suite needs that key too, at BUILD time** (`NEXT_PUBLIC_*` is
  inlined by `next build`). `ci.yml`'s `e2e-tests` job sets a format-only one
  beside its format-only `STRIPE_SECRET_KEY`; without it **12 tests across six
  spec files** fail, because there is no form to drive. If you run E2E
  locally, export it alongside `PASSWORD_PEPPER` and `AUTH_TRUST_HOST`
  (`docs/99` §6).

  ⚠️ **This form calls `create-checkout`, never `create-intent`.** Both routes
  exist. An E2E probe watching `create-intent` recorded `null`, which was read
  as "the form refuses upfront" and skipped three card tests — a probe that
  could not have produced any other answer.

- **A settled collection is reported as a donation only when a donation row
  exists.** Added 2026-10-31, see `docs/162`. `settlePayHeroRequest` looks up
  the donation its charge produced; if there is none the outcome is
  **`collected_unrecorded`**, never `recorded`. `recordGatewayCharge` books
  nothing when the campaign has COMPLETED — which it can do while the donor is
  entering a PIN (`payment-service.ts:835`) — and returns at `:881` above both
  the donation transaction and `handlePostPaymentEffects`, so there is no
  donation row, no receipt (`sendDonationReceipt`'s only production call site
  is `:400`, inside that block), and a `critical`
  `donation.manual_refund_required` audit row. The donor was being thanked for
  it.

  ⛔ **Decide with `claimForSettledCollection` from
  `src/lib/mpesa-prompt.ts` — ONE decider.** THREE branches of
  `status/route.ts` can answer for a settled collection (the terminal-row
  early return, `case 'recorded'`, `case 'already_settled'`) and all three
  used to read `status` alone, so a guard on any one of them passes against
  the other two (`docs/146`'s rule). `recorded` carries its `donationId` for
  exactly this reason: even the branch that cannot be wrong routes through the
  decider, so there is literally one place that can answer a thank-you.

  ⛔ **The judgement is a PURE FUNCTION and the route's answer is a `Record`
  keyed by the claim, not a ternary.** That is not style: an injection that
  INVERTED the condition passed every structural rule, because text cannot see
  which way a branch points (`docs/162` §5.1; `docs/157` §4.1's cure). Keyed
  by the claim there is no condition to invert, and a swapped entry makes a
  key disagree with the state it answers, which a test can see.

  ⛔ **The row stays `succeeded` and the discriminator is `donation_id`.** The
  collection did succeed; a new `payhero_request_status` value means a
  migration on a live money table for a path that has never fired
  (`docs/129`). Add `donationId` to the select that already runs — never a
  second query (`docs/87`, `docs/131`).

  ⛔ **`already_settled` RE-READS the row.** After losing the claim race the
  copy read at the top of the function is stale, and reporting its
  `donationId` would say "collected but not recorded" about a donation the
  winner had just written. ⚠️ A mock cannot represent a row another
  transaction changed, which is why the real behaviour lives in
  `payhero-settlement.integration.test.ts` (`docs/124` §5.1).

  ⛔ **The screen claims nothing.** No thanks and no "your donation is in"
  (there is none), no receipt promise, no *"nothing has been charged"* —
  `docs/158` with its sign flipped, because here we know it was — no refund
  and no date (`docs/140`, `docs/122`), and **no "Check again"**: the row is
  terminal and the answer derived from it, so re-polling cannot change it.
  `unresolved` keeps its button because there a later settlement really is
  possible (`docs/159`).

- **A PayHero outcome is never read from a callback body.** PayHero signs its
  callbacks with nothing at all, so `settlePayHeroRequest` reads only the
  `ExternalReference` we minted and then asks PayHero over our own
  authenticated call. Same shape as the Didit webhook (`docs/81`). It also
  refuses any reference outside the `LD-` namespace, which is what isolates
  this platform's money on an account shared with BETWOIN LTD.

- **Never call PayHero's `transaction-status` with a blank reference.** It
  answers HTTP 200 with a DIFFERENT MERCHANT'S transaction (probed four
  times, 2026-10-21). `getTransactionStatus` refuses an empty reference
  before building a request; do not add a fallback.

- **Palpluss is a second M-Pesa rail, and the same trap lives in it.** Added
  2026-11-24, see `docs/180`. `src/lib/palpluss.ts` is BUILT AND NOT ROUTED —
  no currency names `gateway: 'palpluss'` yet, and the flip is one line.

  ⛔ **`getTransactionStatus` requires the UUID SHAPE, not just a non-empty
  string.** [VERIFIED] `GET /v1/transactions/` with an empty segment answers
  **HTTP 200 with 20 rows from the whole tenant**, and `../transactions` does
  too, while a malformed non-empty id correctly 400s — so the dangerous input
  is exactly what an `undefined` variable produces. The tenant may be shared
  with other products, so those rows are real third-party customers.

  ⛔ **`pick()` reading both field spellings is load-bearing.** [VERIFIED by
  executing both calls against one transaction] initiate answers camelCase
  (`transactionId`, `phone`, `accountReference`) and status answers snake_case
  (`transaction_id`, `phone_number`, **`external_reference`** — a different
  NAME, not just a different case). Committing to either spelling reads
  `undefined` on exactly one of the client's two calls, and an `undefined`
  transaction id is a payment that cannot be verified. Proven by injection in
  both directions. Do not tidy it into one spelling.

  ⛔ **HTTP 200 + `success: true` + `resultCode: "0"` is not a payment.**
  [VERIFIED by a real KES 1 push] all three were present on a transaction that
  settled `FAILED` / `1038` twenty-nine seconds later. Only `SUCCESS` from a
  status read settles anything, and a callback body is never the outcome —
  read one id from it and re-ask the gateway (`docs/81`, `docs/92`).

  ⚠️ **Palpluss throttles 2 pushes per phone per minute** and reports it as
  `result_code: "17" "Rule limited."`, not an HTTP error. Use
  `MIN_PUSH_INTERVAL_MS` from this module: `mpesa-abuse-guard.ts`'s
  `RETRY_COOLDOWN_MS = 20_000` permits three a minute, which is right for
  PayHero and silently rule-limits the third push here.

  ⚠️ The fee is prepaid from a service wallet and charged at initiation, so an
  empty wallet refuses collection before Safaricom is reached. There is **no
  float monitor for this rail** — `docs/150` is the shape one would take.

- **A Palpluss outcome is decided by `classifyPalplussStatus` from the RAW
  status, and settled by `settlePalplussRequest`.** Added 2026-11-24, see
  `docs/181`. The callback route reads one transaction id out of the body and
  nothing else; the outcome comes from re-reading the transaction over our own
  authenticated call (`docs/81`'s shape, third instance).

  ⛔ **Classify `rawStatus`, never `status`.** `TransactionSnapshot.status` is
  narrowed for display and falls back to `PENDING`, so an unrecognised status
  arrives there indistinguishable from a genuine pending one. It used to be a
  CAST, which is a lie at the type level. Injection 18 fails 12 of 23 tests
  when the classifier is pointed at the narrowed field.

  ⛔ **`REVERSED` is not a kind of `failed`.** Both decline to book a donation
  and look identical to a donor, so the pressure to merge them is real —
  `failed` means no money ever moved, `reversed` means it moved both ways,
  which is a movement on the service account and, against an already-booked
  collection, an unrequested refund. Its audit event is `error`; a plain
  failure is `info`. ⛔ And an **unrecognised** status is left `pending`, never
  read as a failure: reading it as one marks a payment dead the day Palpluss
  adds a value.

  ⛔ **`palpluss_transaction_id` is the lookup key and is UNIQUE.** Their
  status endpoint accepts nothing else, so a row without it cannot be checked
  automatically. It is also the isolation boundary: a transaction id belonging
  to another product on the shared tenant matches no row and is refused before
  any network call.

  ⚠️ **It is NULLABLE, and this entry said `NOT NULL` for one day** (corrected
  2026-11-24, `docs/182` §2). Palpluss mints the id, so a NOT NULL column
  forces the API call to happen BEFORE the row exists — and a process that
  dies in that window loses the campaign, the donor, the amount and the FX
  quote for a collection that may already have succeeded. The `docs/158`
  argument was imported from PayHero, where a reference-less row really is
  unverifiable forever: that rail's status endpoint 404s our own reference and
  offers no list. [VERIFIED] `GET /v1/transactions` here answers 200 with
  `external_reference` on every row, so our reference leads back to the
  transaction and `account_reference` is unique to keep that one-to-one.

- **The Palpluss initiate route inserts its row BEFORE calling the gateway,
  and every refusal happens before that call.** Added 2026-11-24, see
  `docs/182`. The order is: key present → a currency routes to this rail →
  body → campaign → `checkDonationAmount` → **`checkRaiseCap`** →
  **`quoteCharge`** → the charge against the rail's bounds → phone →
  **`checkPhoneAbuseGuard`** → attribution → **INSERT** → `initiateStkPush` →
  **UPDATE** with the transaction id. Everything before the push can refuse
  for free; after it, refusing means refunding.

  ⛔ **Return OUR `LD-` reference, never Palpluss's transaction id.** That id
  is the key to `GET /transactions/{id}` on a tenant that may be shared with
  another product, so it stays server-side. Mint the reference with
  `mintAccountReference()`: it is only **45 bits**, because Palpluss documents
  `accountReference` as 12 characters and `LD-` takes three — so it must never
  become the key to anything readable by guessing.

  ⛔ **BOTH charge-currency derivations return `string | null`.** This entry
  used to read *"`palplussChargeCurrency()` returns `null`, where
  `payHeroChargeCurrency()` throws — no currency names `gateway: 'palpluss'`
  yet, so zero is the LIVE state"*. `docs/185` flipped KES onto this rail and
  **inverted both halves**: zero is now PayHero's live state, and its throw
  answered a bare 500 four queries deep. `docs/182` §4's justification for the
  asymmetry (*"exactly one currency has always named it, so there it means the
  currency table is broken"*) was true when written and is spent — a function
  cannot answer "the table is broken" for a state the table is meant to hold.
  Do not hardcode `'KES'`: what a rail charges is a fact about the currency
  table (`docs/136` §7).

  ✅ **The donate-page trap this entry used to warn about is FIXED** (2026-11-25,
  `docs/184` §5). It read: *"Before flipping any currency to
  `gateway: 'palpluss'`, fix `donate/page.tsx:208` — it calls
  `payHeroChargeCurrency()` unconditionally for every campaign."* That page now
  reads **`mpesaChargeCurrency()`** and handles null, so the flip no longer
  renders the error boundary inside a 200 on every live donate page, and
  `charge-currency-premise.test.ts` is deleted on its own instruction.

- **The donor's status poll resolves OUR reference, and reads the gateway id
  out of our own row.** Added 2026-11-25, see `docs/183`.
  `GET /api/v1/donations/palpluss/status?reference=LD-XXXXXXXXX`, the twin of
  the PayHero poll. It exists because [VERIFIED] **nothing sweeps
  `palpluss_payment_requests`** — so this is the only path by which a late
  settlement is ever discovered (`docs/159`), and on this rail every callback
  is additionally unsigned until the webhook domain is registered.

  ⛔ **`palplussStatusQuerySchema` pins the whole reference**, in the exact
  shape `mintAccountReference()` produces, and DERIVES the pattern from
  `ACCOUNT_REFERENCE_RANDOM_CHARS` — a literal `{9}` would stop matching the
  day Palpluss's 12-character limit moves, and the symptom would be every poll
  answering 400. Palpluss's own transaction id must never be accepted: it is
  the key to `GET /v1/transactions/{id}` on a tenant that may be shared with
  another product, and a blank or traversing value reads all of it with HTTP
  200 (`docs/180` finding 1).

  ⛔ **Never select `failure_reason` on this table.** It is an operator field:
  the initiate route writes *"Reconcile by matching this row's
  account_reference against external_reference in Palpluss's transaction
  list"* into it (`docs/182` §3). Not selecting it also avoids the dead select
  `docs/159` found on the PayHero twin, where the column is read zero times.
  Likewise the gateway id, the donor's details and the phone number stay out
  of the payload — a 45-bit reference is guessable in principle.

  ⛔ **`amount`/`currency` are the CHARGE**, not the credit (`docs/168`): a
  donor watching their own prompt resolve needs the figure that left their
  account.

  ⛔ **A row with no gateway id answers `pending` with the poll stopped, and
  does NOT call the gateway.** That state exists because `docs/182` §2 made
  the column nullable, and this route is its first reachable caller.
  `getTransactionStatus` refuses a non-UUID before building a URL precisely
  because a blank id reads another tenant's ledger, so the route must not
  reach it at all. ⚠️ `pending`, never `failed`: a push may well have been
  sent (`docs/159` §6), and the loose end is recoverable by hand because
  `GET /v1/transactions` returns `external_reference` on every row.

  ⛔ **`reversed` is its own state.** Money moved and came back, which is
  neither `failed` — whose screen says nothing was charged and then appends
  three ordinary causes, none true of a reversal, which is `docs/160`'s defect
  on a new input — nor `collected_unrecorded`, which opens "Your payment went
  through". ⚠️ [UNVERIFIED by execution] no REVERSED has been seen on this
  tenant. ⛔ And a RE-poll of a reversed row reads as `failed`: the
  discriminator lives only in the operator text this route refuses to read.
  Reported, not fixed (`docs/183` §4) — a fourth enum value is a migration on
  a live money table for a path never observed (`docs/129`).

  ✅ **The form has a `reversed` branch** (2026-11-25, `docs/184` §4) — this
  entry used to ask for one before pointing the form at this rail, and the rule
  that demanded it armed exactly as designed when that happened.
  `settled-collection-claims.test.ts` requires every non-`pending` state a
  status route answers to be explicitly tested by any client that fetches it,
  derived from who fetches what, so it now holds for BOTH rails. `pending` is
  exempt: it is the fall-through by design.

  ⛔ So a new terminal state on either poll needs a client branch in the same
  change. Removing the `reversed` one fails three tests, one of them naming the
  consequence: the state falls through to the `unresolved` screen, which says
  *"We could not confirm this payment"* about an outcome the server just
  confirmed.

- **Every M-Pesa path has a rate-limit tier of its own, in BOTH lookups.**
  Added 2026-11-25, see `docs/183` §7. All of them sit under
  `/api/v1/donations/` and both lookups match by prefix in order, so a
  narrower entry must come first in each. `docs/85` pinned that rule for the
  `sms` tier by test and **nothing pinned it for M-Pesa at all** — which is
  how `docs/182` §7.1's tier-less callback came to inherit `donations` at
  10/60 s keyed by an IP that is always the provider's, and how §7.2's
  fallback table came to list none of them against a 100/60 s catch-all.

  `src/lib/rate-limit.mpesa.test.ts` DISCOVERS the rails from disk — a
  directory under `donations/` holding a `callback/route.ts` — so a seventh
  path fails the build until somebody declares its bucket. ⛔ Do not satisfy
  it by declaring a path into the `donations` tier; a control asserts that
  tier is still what a sibling donations route gets.

  ⚠️ **Exhausting a declared ceiling only discriminates BELOW the fallback
  catch-all.** Both status polls are 120 against 100, so a missing fallback
  entry makes them *tighter* and the obvious assertion stays green — injection
  R11 proved it. For those the discriminator is a request PAST the catch-all,
  which can only be allowed if the route's own entry matched.

- **Which M-Pesa rail collects is asked, never named.** Added 2026-11-25, see
  `docs/184`. Use **`mpesaRailFor(currency)`** and
  **`mpesaChargeCurrency()`** from `src/lib/mpesa-rail.ts`. Four donor-facing
  surfaces each decided this by hand — two hardcoded `/api/v1/donations/payhero/…`
  paths in `MpesaDonationForm`, two `getCurrency(c).gateway === 'payhero'`
  gates, and the throwing `payHeroChargeCurrency()` on the donate page — so the
  form could only ever drive one rail whatever the currency table said, and a
  one-line flip of `KES` to `gateway: 'palpluss'` would have removed the only
  working payment method from all four at once with every test green.

  ⛔ **THE INVARIANT: the rail that charges is the rail whose currency is on
  the pay button.** The form derives it from the **billed** currency — the same
  value it prints — so the figure the donor agreed to and the API that takes it
  cannot come apart. ⚠️ Not the CAMPAIGN's currency: they are the same for a
  KES campaign and differ for every live (USD) one, so that spelling sends
  every cross-currency donor to a refusal screen. Both compile and both read
  sensibly, so the distinction is driven in
  `MpesaDonationForm.test.tsx`, not asserted structurally (`docs/162` §5.1).

  ⛔ **`RAIL_PATHS` is a `Record<MpesaRail, …>` of literal paths, not a
  template.** A `Record` enumerates, so a third rail fails the build until its
  routes are declared (`docs/144`) — and more importantly three guards under
  `src/app/api/v1/donations/` find a route's CLIENTS by asking which files name
  its path, so a `` `…/${rail}/status` `` template would silently disarm them
  for both rails while looking like an improvement.

  ⛔ **`mpesaChargeCurrency()` returns null for NONE and for AMBIGUOUS**, the
  same answer deliberately: picking one of two silently is how a donor is
  charged in the wrong money. The per-rail `payHeroChargeCurrency()` /
  `palplussChargeCurrency()` are kept and still used by each initiate route,
  where they answer a different question — *this rail must charge in exactly
  one currency before it collects* — not *which rail*. ⛔ Both return
  `string | null` and both routes ask **before the body parse**, which is
  before all database work; `mpesa-rail-symmetry.test.ts` holds that, and
  `docs/185` §2 is the 500 that came of one rail drifting out of that shape.

  ⚠️ `MpesaRail` is `Exclude<gateway, 'stripe'>`, derived by exclusion with no
  list to drift. Two things hold that premise and both are load-bearing: the
  `Record` above, and `mpesa-rail.test.ts` reading the route tree from disk to
  assert every non-Stripe gateway really serves both routes — a CARD gateway
  added to that union would otherwise be claimed as M-Pesa.

- **The per-phone abuse guard counts BOTH M-Pesa rails.** Added 2026-11-24,
  see `docs/182` §5. `src/lib/mpesa-abuse-guard.ts` (renamed from
  `payhero-abuse-guard.ts`). The protected party is the phone number, and the
  handset does not care which rail rang it: per-rail counting silently
  **doubles** every ceiling, and five pushes through each is the ten that gets
  a bystander blocked by PayHero for 24 hours.

  ⛔ **`checkPhoneAbuseGuard(phone, rail)` — the rail is REQUIRED**, so `tsc`
  names every call site (`docs/125`: a defaulted parameter is invisible at the
  call site). It selects the cooldown: `cooldownMsFor` gives PayHero 20s and
  Palpluss `MIN_PUSH_INTERVAL_MS` (60s), because Palpluss throttles at two
  pushes per phone per minute and reports a refusal as `result_code: "17"`
  rather than an HTTP error — so a push past its throttle looks sent and is
  not.

  ⛔ **Four sequential queries, deliberately not a `UNION ALL`.** The two
  `status` columns are different Postgres enum types, so a union needs a cast,
  and a cast means a `sql` template on a money path — `docs/101` (an
  unqualified identifier that made a cap silently never fire) and `docs/107`
  (a bare `Date` that 500'd a page) are both exactly that. The pool cap is on
  CONCURRENT queries (`docs/87`), which sequential ones never approach.

  ⛔ **An unsigned callback is PROCESSED; an invalid one is REFUSED.** Palpluss
  signs per domain and `lastdonor.org` is not registered, so every delivery is
  unsigned today — requiring a signature refuses all of them, and accepting a
  bad one accepts forgeries forever. Verify over `request.text()` raw bytes: a
  parse-then-restringify makes every check fail with no symptom but refusals.

  ⚠️ **Same-currency fixtures cannot test the CHARGE/CREDIT split.** 21 green
  integration tests passed with `creditedAmountMinor`/`creditedCurrency`
  swapped for `amount`/`currency`, because every fixture was a KES campaign
  charged in KES. Any new test touching money on this rail needs a
  cross-currency case (`docs/181` §4.2).

- **Outgoing email is written for a reader who left school early, or reads
  English as a second language.** Added 2026-10-21, see `docs/94`. Grade 8 or
  below, no sentence over 20 words, and no word from the glossary in
  `src/lib/email-readability.ts`. A ratchet fails the build on any template
  over the budget. Say who does what ("We refunded your donation", never
  "your donation has been refunded" — a passive sentence hides whether the
  reader must act), one idea per sentence, and name the thing the reader
  would name ("your ID", not "verification documents"). Check your copy with
  `npx tsx scripts/email-readability.ts --verbose`, which names the long
  sentences and the plain replacement for each piece of jargon. **Do not
  raise the budget to make a template pass.**

- **A colour written inline in an email template needs a dark-mode rule in
  the shell.** Added 2026-10-21, see `docs/94` §9 and the `docs/67`
  amendment. The shell's dark block recolours five CLASSES; templates write
  colour inline on the element, and inheritance stops there — so the card
  went dark and the text did not. Measured in Chromium: **light 0 elements
  below WCAG AA, dark 45, worst 1.31:1 where 4.5:1 is required.** Panel
  backgrounds count too: lightening text inside a pale inline `background:`
  leaves light-on-light. `src/lib/email-dark-mode.ratchet.test.ts` fails the
  build on any uncovered colour; verify for real with
  `npx tsx scripts/email-contrast.ts`, and look at it with
  `npx tsx scripts/email-screenshot.ts <dir>`. A reading-level score says
  nothing about whether the words can be seen.

- **The brand mark is generated, never hand-drawn, and `ImageResponse`
  needs the font BYTES.** Added 2026-10-22, see `docs/95`.
  `scripts/generate-bimi-logo.py` emits both `public/bimi-logo.svg` and
  `src/app/icon.svg` from the real DM Serif Display outlines, so they
  cannot drift from each other or from the brand face. `apple-icon.tsx`
  renders through **Satori, which has NO system fonts** — naming a family
  gets you Satori's built-in sans, silently, with a 200 response; it must
  be handed the file, which is why that route is `runtime = 'nodejs'` and
  not `edge`. An apple-touch-icon is also full bleed with no radius,
  because iOS masks it to a squircle and a second radius shows the gap.

- **An explicit email preheader is escaped; a derived one is not.**
  `renderEmail` handles this. Do not move it to the call sites: the obvious
  way to write a preheader is `` `We got your gift to ${p.campaignTitle}` ``,
  which interpolates raw attacker-controlled text into the document. See
  `docs/94` §4.

- **No module may construct a client at import time from credentials the
  build does not have.** Added 2026-10-22, see `docs/97` §5.4.
  `src/lib/supabase-storage.ts` called `createClient(url ?? '', key ?? '')`
  at module scope — and `createClient('')` throws `supabaseUrl is
  required`, so the `?? ''` that looks like tolerance is the opposite, with
  a `console.warn` in front of it saying "not set" as though execution
  continues. `next build` imports every route handler to collect page data,
  so **any build without Supabase credentials failed entirely**, and a
  contributor without them could not build the app. Build the client on
  first use, read `process.env` *inside* the accessor so the laziness is
  real, and raise a named error when it is genuinely needed and missing.
  `src/lib/supabase-storage.lazy.test.ts` pins it.

  The reason this survived is the more useful lesson:
  `test/security/verification-document-privacy.test.ts` had already met the
  wall and **stubbed the variables to get past it**, recording the throw in
  a comment as a fact to work around. If you find yourself setting an env
  var so a module can be imported, that is a defect in the module, not
  setup. Check whether `npm run build` survives without it.

- **A currency the platform KNOWS is not a currency it can COLLECT.** Added
  2026-10-24, see `docs/103`. `CURRENCIES` (`src/lib/money/currencies.ts`)
  means money can be taken in it: it carries a `gateway`, donation bounds and
  a pre-verification cap, and 16 money-path files read it. It still holds two
  entries. `WORLD_CURRENCY_EXPONENTS` (`src/lib/money/world-currencies.ts`)
  holds **152** and means only "real currency, known decimals" — it is for
  formatting and for an approximate converted figure.
  **Adding a country is a data change; making its currency collectable is a
  deliberate edit to `CURRENCIES` once a gateway exists.** `getCurrency` still
  throws for the other 150, and a test pins that. Regenerate the tables with
  `python3 -I scripts/generate-world-currencies.py` — never hand-edit a
  `*.generated.ts`.

  ⚠️ **`WORLD_CURRENCY_EXPONENTS` is a snapshot of ONE CLDR vintage
  (cldr-core@46), and the runtime's ICU carries a different one.** Added
  2026-10-30, see `docs/157`. Those two drift, and when GitHub's runner moved
  to a Node carrying CLDR 48 it took CI red on `main` with five failures in a
  money file nobody had touched — `COP`/`HUF`/`IDR`/`PKR` went 2 → 0 and
  `RSD` 0 → 2. So a difference between the table and the ambient ICU is NOT by
  itself a defect: record it in `CLDR_REVISIONS_AFTER_PINNED_VINTAGE` with both
  values and the release, after confirming the change is real in CLDR's own
  `currencyData.json`. ⛔ That record is not an allowlist — an unrecorded
  divergence, a record that no longer matches the table, and a third vintage
  all still fail the build, because an exponent wrong by one is a money figure
  wrong by a factor of ten. ⛔ And **no code in that record may be
  collectable**: while nothing can be charged in it the gap is a display
  question; the moment it can, the gap is 100x on real money.

  ⚠️ **ISO 4217 and CLDR disagree about 13 currencies** and both are right:
  ISO defines a subunit (the Iraqi fils, the Somali cent) that nobody quotes,
  and CLDR sets the display digits to 0. For IQD that is a factor of **1,000**.
  Display follows CLDR; `ISO_MINOR_UNITS` is kept beside it; and a test
  **forbids any of the 13 becoming collectable** until someone checks which
  convention the gateway expects.

- **Country detection is browser-side, and refuses to guess.** Added
  2026-10-24, see `docs/103`. ⛔ There is **no `CF-IPCountry`**: every
  `lastdonor.org` DNS record is `proxied=false` and responses carry no
  `cf-ray`, so Cloudflare is not in the request path at all and `docs/26`'s
  edge layer does not exist (that doc is amended). Fly supplies no country
  header either. Use `detectLocale` from `src/lib/geo/detect-country.ts`.

  ⚠️ **Never use `Intl.Locale(tag).maximize()` to find a region.**
  `'en'` maximizes to **US** and `'sw'` to **TZ** — CLDR's likeliest regions,
  not facts about the visitor — so it would tell a Kenyan on an English-only
  browser they are American and show them dollars. Only an **explicit** region
  in the tag counts; otherwise render nothing. Timezone beats language,
  because a Kenyan browsing in `en-US` is the common case. And the timezone
  table is built from **`zone.tab`, not `zone1970.tab`**: the latter merges
  countries that share a clock, which puts Kampala in Kenya.

- **The FX snapshot reader must accept everything the writer stores.** Added
  2026-10-24, see `docs/104`. `narrowToSupported` (writer, `fx-providers.ts`)
  and `parseFxSnapshot` (reader, `fx-store.server.ts`) BOTH require the
  collectable currencies and keep the known ones best-effort. They were once
  out of step — the writer stored 152 rates, the reader kept 2 — and country
  detection then displayed KES and nothing else, with no error anywhere.
  **If you narrow one, narrow both.** A missing rate renders as nothing by
  design, so this class of defect is invisible without a browser.

- **A page that reads `searchParams` must not export `revalidate`.** Added
  2026-10-24, see `docs/104` §4. Such a page is dynamic in Next 15, so the
  directive is inert — measured against production, all four such routes
  answer `private, no-cache, no-store` while all five that do not read
  `searchParams` answer `s-maxage=300`.
  `src/app/revalidate-honesty.ratchet.test.ts` fails the build on the
  combination. Same class as the sixteen inert exports `docs/88` removed from
  admin.

- ✅ **Cloudflare fronts the APEX. Re-enabled 2026-11-07** (`docs/179`); first
  enabled 2026-10-24 (`docs/105` §7). **`origin.lastdonor.org` and
  `lastdonor.fly.dev` are deliberately NOT** proxied, and the cron Worker
  targets the latter so the 100s proxy ceiling still does not apply to cron
  (`docs/66`). `send.`/`rsend.` are Resend mail records and would break if
  proxied. `ssl` is **`strict`**, and one WAF skip rule covers the four
  signature-authenticated webhooks — re-verified 2026-11-07 reaching the app
  through the edge with their own JSON, not challenged, against a fabricated
  path's 401 as the control.

  ⛔ **`www` is grey and this entry used to say it was proxied.** It is its own
  `CNAME` to `lastdonor.fly.dev`, not an alias of the apex, so flipping the
  apex does not touch it. `docs/142` §7's open question about `www` is still
  open.

  ⚠️ **The 2026-10-24 cutover was REVERTED the same evening and nobody wrote it
  down** — apex `A`, apex `AAAA` and the `www` CNAME all carry `modified_on`
  inside 0.82s of `2026-10-24T21:02:06Z`, ~6h20m after the v96 deploy. **Why is
  [UNKNOWN].** So do not treat "the proxy is on" as durable: read it, with
  `curl -sI https://lastdonor.org | grep -i cf-ray`. Zone settings were not
  touched by that revert, only the three `proxied` flags.

  ⛔ **Before enabling the proxy, verify the pinned ranges with the test that
  already exists** — do not hand-roll a diff:

  ```
  CF_IPS_LIVE_CONTRACT=1 npx vitest run src/lib/cloudflare-ips.contract.live.test.ts
  ```

  15 IPv4 / 7 IPv6, etag `38f79d050aa027e3be3865e495dcc9bc`, unchanged from
  2026-10-24 through 2026-11-07. `docs/105` says staleness "fails SAFE" and that
  is true only of the *security* property — an unpinned range reads as a direct
  request, so no forged header is trusted. It is **not** safe for
  *availability*: a request through an unpinned datacentre gets keyed by the edge
  address, which is the login lockout the whole ADR exists to prevent. ⚠️ I
  hand-rolled this diff anyway and it raised a **false alarm in that dangerous
  direction**, because `cloudflare.com/ips-v4` ends **without a trailing
  newline** so `cat ips-v4 ips-v6` welds two ranges into one (`docs/179` §3.1) —
  the `docs/150` lesson again. A `↓ (n skipped)` line in the unit-test output is
  where gated instruments like this announce themselves.

  ⛔ **Verify the resolver from the RUNNING MACHINE, never from `fly.toml`.**
  `[env]` is baked in at deploy time, so the file states what the next deploy
  would apply. Use `flyctl machine list --app lastdonor --json` and read
  `config.env`.

  **To ask whether a crawler actually reached us**, use
  `scripts/cf-crawler-reach.sh` — edge analytics sees the **page** fetch, which
  `src/lib/crawler-log.ts` structurally cannot (`docs/178` §3.1).

  ⛔ **Do not hand-build that analytics query.** Three separate ways it returns
  a confident, precise **false negative**, all three measured:
  1. **A `count_DESC` limit truncates the rows you want.** A crawler fetch has
     `count: 1` and sorts LAST, so the limit drops it FIRST. At `limit: 200`
     the query reported **0 Meta fetches**; the real window held **982 groups
     containing 4** (`docs/179` §6.3). The only tell was the group count
     equalling the limit — so the script now **refuses to answer** when it
     does.
  2. **`userAgent_like` is CASE-SENSITIVE.** `%whatsapp%` → 0 groups,
     `%WhatsApp%` → 2; `%googlebot%` → 0, `%Googlebot%` → 5. A lowercase token
     list matches nothing for every capitalised agent, and
     `facebookexternalhit` being genuinely lowercase masks it (`docs/179`
     §6.4).
  3. **A third dimension silently drops groups.** Adding `edgeResponseStatus`
     gave 15 groups / 1 crawler where two dimensions gave 17 / 2, and the row
     it dropped was the `facebookexternalhit` page fetch (`docs/179` §6.2).
     Ask for a status in a query of its own, filtered by
     `clientRequestPath_like`.

  The script runs a broad pass and a server-side targeted pass that **must
  agree**, with the truncation and anti-vacuity guards both proven to fire
  (`CF_BROAD_LIMIT=200` exits 4, an empty window exits 3, a crippled broad
  regex exits 5). ⚠️ Ingestion lags over two minutes, so read it twice. ⚠️ And
  group counts depend on the dimensions requested, so compare like with like.

  ⚠️ **Mind whose traffic you are reading.** A synthetic probe with a crawler
  user agent is indistinguishable from a real one except by version and
  timing: `WhatsApp/2.23.20.0 A` is the fixture string in
  `crawler-log.test.ts`; a real client was `WhatsApp/2.2642.101 W`. Start the
  window after your own probes.

  ⚠️ **Two ingress paths now exist, permanently.** That is what `docs/105` is
  about: a request can arrive through Cloudflare or straight at the origin, so
  **no configuration value can describe "how many proxies are in front"**.
  `getClientIp` decides per request. ⛔ Do NOT set `TRUSTED_PROXY_HOPS` to 2.

  **`CF-IPCountry` now exists on proxied requests** — but it is ABSENT on the
  two grey hostnames, so it is not a reliable input, and country detection
  stays browser-side by the `docs/103` decision. Do not rewire it without
  reading both docs.

  ⚠️ **The flip bought no HTML caching**, as `docs/104` predicted: all ten
  routes measured answer `cf-cache-status: DYNAMIC`. And `s-maxage` on an HTML
  route is **inert at the edge too** — Cloudflare's default rules select by
  file extension, so `/login`'s `s-maxage=31536000` does nothing without an
  explicit Cache Rule (`docs/105` §7.5). Note `docs/26` says `.com`
  throughout and **no `.com` zone exists** — the domain is `.org`.

- **An exchange rate is for display, and never for accounting.** Added
  2026-10-24, see `docs/102`. Convert with `convertMinor` from
  `src/lib/money/fx-convert.ts` and render through `<ApproxMoney>` - the only
  component allowed to show a converted figure, and the one that carries the
  required provider attribution. A converted number is never written to an
  amount column, never summed across currencies, and never decides a payout,
  refund, cap or goal: the one-currency-per-campaign rule is a composite FK
  (`docs/92`), and a rate is the one thing that makes breaking it look
  reasonable. `src/lib/money/fx-display-only.ratchet.test.ts` holds an IMPORT
  ALLOWLIST - a money-writing module that imports FX fails the build.

  Rates come from `open.er-api.com` (fallback `@fawazahmed0` via jsDelivr),
  refreshed daily by `cron/refresh-fx-rates` into one `site_settings` row.
  **Staleness is a refusal**: past `MAX_FX_AGE_HOURS` (48) conversion returns
  `null` and the UI shows nothing rather than an undated figure. Check the
  providers for real with
  `FX_LIVE_CONTRACT=1 npx vitest run src/lib/money/fx.contract.live.test.ts`.
  ⚠️ The primary answers **HTTP 200 for its own errors**, so never read
  `res.ok` as success.

- **An unverified campaign has a raise cap, and a `sql` template must
  qualify its identifiers.** Added 2026-10-24, see `docs/101`. Money in is
  capped per currency until a person has checked the organiser's ID
  (`unverifiedCapMinor` in `src/lib/money/currencies.ts`; exempt states are
  exactly `identity_verified` and `fully_verified`). Enforce it with
  `checkRaiseCap` from `src/lib/campaign-raise-cap.ts` **before** calling a
  payment provider — after the charge, enforcing a cap means refunding. Feed
  it from **`realRaisedMinorSql`** (`src/db/real-raised.ts`), never
  `campaigns.raised_amount`, which is blended with fabricated seed money.
  A ratchet discovers money-in routes from disk, so a new collection route
  without the cap fails the build.

  ⚠️ **The transferable part**: interpolating a Column into a `sql` template
  renders it **unqualified**. `WHERE ${donations.campaignId} = ${campaigns.id}`
  emits `WHERE "campaign_id" = "id"`; inside a subquery both names resolve to
  the inner table, the predicate is never true, and the query returns 0 for
  every row with no error at all. `alias()` does not fix it. Qualify with
  `sql.identifier(getTableName(t))` and `sql.identifier(col.name)`. **A grep
  over SQL text proves the text, not the semantics** — this passed unit tests,
  a text ratchet and typecheck, and was caught only by running it against a
  real database.

- **A `sql` template must not bind a bare `Date`.** Added 2026-10-25, see
  `docs/107`. `gte(donations.createdAt, d)` encodes `d` with that column's
  `mapToDriverValue`; `` sql`${donations.createdAt} >= ${d}` `` cannot - the
  value becomes a parameter with **no encoder** and postgres-js throws
  `The "string" argument must be of type string ... Received an instance of
  Date`. This 500'd **every load of `/admin/reports`** while lint, typecheck,
  6,855 unit tests and the fan-out ratchet all passed. Use
  **`sql.param(value, column)`**, or step out of the template and use
  `gte`/`lte`/`between`. `src/db/sql-template-dates.ratchet.test.ts` asks the
  TypeScript **checker** for the type of every interpolation in every `sql`
  template in `src/` and fails the build on a `Date` - a grep cannot do this,
  because `${since}` is fine as a string and fatal as a Date and the two read
  identically.

  ⚠️ **No admin page's data query is run by any test** (`docs/107` §7). The
  integration suite covers API routes, the E2E suite has no signed-in admin
  fixture, and a unit test cannot reach a server component's database call. An
  admin screen's query is checked by reading it. If you change one, run it.

- **A hand-rolled `role="radiogroup"` must behave like one.** Added
  2026-10-22, see `docs/100`. Seven groups in this codebase are
  `<div role="radiogroup">` holding `<button role="radio">`, because the
  tiles carry icons, two lines of text and badges that a native radio
  cannot style. That trade is fine; what is not fine is claiming the role
  without the behaviour. **A radio group is ONE tab stop with arrow keys
  inside it** — all seven had no key handler and no `tabIndex` management,
  so arrow keys did nothing and the groups were up to 23 tab stops each.
  Use **`onRadioGroupKeyDown` and `rovingTabIndex` from
  `src/lib/radio-group-keys.ts`**, and when the options are a plain list of
  labels prefer a native `<input type="radio">` over either.

  Two things to know before you touch it. The first-option fallback in
  `rovingTabIndex` is **load-bearing**: four groups render with nothing
  selected, and without it every option is `-1` and the group is
  unreachable by keyboard. And `{ selectOnMove: false }` on the two
  review-screen editors is **not a preference** — selecting there unmounts
  the group, so selecting on move would let the first arrow press close the
  panel and strand 22 of 23 options. ⚠️ **axe cannot see any of this**: it
  checks `aria-checked` and the parent role, both of which were already
  right, and three of these groups sat on pages passing a full WCAG 2.1 AA
  run.

- **Every select and menu trigger has an accessible name, and the mechanism
  depends on what is already on the screen.** Added 2026-10-30, see `docs/156`
  (and `docs/155` §6). A `SelectTrigger` renders `<button role="combobox">`, and
  **name-from-content is PROHIBITED for that role** — the contents are the
  VALUE. So `/admin/audit-log`'s filter displayed the words "All events" and was
  announced as a bare "combobox". A control can show text, look perfect in a
  screenshot, and have no name at all; nothing in the type system sees it.
  `src/components/ui/control-names.ratchet.test.ts` sweeps all of `src/` and has
  **no allowlist** — ⛔ do not add one, that is the failure mode it exists to
  prevent.

  Four mechanisms count, and the rule accepts all four because a rule that
  knows fewer fires on correct code: `aria-label`/`aria-labelledby`; an `id`
  paired with `<Label htmlFor>`; text content *where the role permits it*; and
  a `<label>` that **WRAPS** the control, including across a component boundary
  such as `<Field label="Currency">`.

  ⛔ **Pick the mechanism from what the screen already shows.** If a visible
  `<Label>` exists, associate it with `htmlFor`+`id` — an `aria-label`
  **overrides** visible text, so inventing a second name is a WCAG 2.5.3
  Label-in-Name failure. `aria-label` is for a filter with no visible label,
  which is what the sibling search inputs in those same rows already do. A
  per-row control is named **per row** (`` `Actions for ${u.name ?? u.email}` ``):
  five identically-named buttons barely beat five nameless ones.

  ⚠️ The first version of this sweep knew only three mechanisms and flagged
  four controls that were already named. Had it shipped, satisfying it meant
  degrading four screens. A guard over an accessibility property has to model
  the whole property, or it enforces the opposite of what it is for.

- **The root layout must not read a dynamic API, and the signed-in tools have
  no public footer.** Added 2026-10-24, see `docs/106` §10a; extended to
  `/dashboard` 2026-10-25, see `docs/107` §6. `src/app/layout.tsx` is the only
  root layout, so everything it renders wraps every route - which put a
  newsletter signup and a marketing footer on all 24 admin pages and on every
  organiser dashboard screen, both of which have their own navigation shell.
  The footer is now gated by `PublicFooterGate` (a client component taking the
  server-rendered `<Footer />` as children) using `showsPublicFooter` from
  `src/lib/public-chrome.ts`; `PRIVATE_PREFIXES` is `['/admin', '/dashboard']`.

  ⛔ **Do NOT branch on `headers()` in the root layout** to do this. It is the
  obvious fix and a dynamic API there opts EVERY route out of static rendering:
  measured, the build is 216 routes at **181 dynamic / 32 static / 3 ISR**, and
  all 35 would have gone dynamic. The gate keeps it at 181/32/3 exactly.

  ⛔ **The navbar is NOT gated**: the admin sidebar has no sign-out, so it is an
  administrator's only way out. And the predicate is **anchored** -
  `startsWith('/admin')` also matches `/administrator`.

  ⚠️ Verifying this needs the rendered DOM, not `page.content()`: that includes
  the RSC flight payload, where the footer's serialized output still appears, so
  a naive grep matches both the fixed and broken versions.

- **An institutional vouch grants `identity_verified` and nothing else.**
  Added 2026-10-25, see `docs/108`. A verified organisation (hospital, church,
  school, registered charity) can confirm a crisis instead of the organiser
  uploading documents. That lifts the `docs/101` raise cap and is ALL it does:
  it releases no money, and it does not touch `campaigns.status`, so the
  `docs/78`/`docs/79` publication review still happens. ⛔ `fully_verified` is
  refused because the admin verification route writes
  `total_released_amount` in the same transaction that sets it - a third
  party's word must never move money.

  Use `recordVouch` / `revokeVouch` from `src/lib/trust-network/vouch.ts`; the
  decisions are in `decide.ts` and have no database in them.
  `vouch-boundary.test.ts` reads the directory's `.update()` targets and
  `.set({})` keys and fails the build if anything there writes a money column,
  another table, `campaigns.status` or the status literal. ⛔ Do not widen that
  allowlist to let a change through - that reopens the decision.

  ⚠️ **There is no self-serve institution signup, and that is the security
  model.** Anyone who can create an institution can lift the cap on any
  campaign it vouches for. An admin creates one and must say how they checked
  it. `representative_*` on a vouch is ATTRIBUTION, not authentication, and no
  screen may imply otherwise.

  ⚠️ **The vouch budget counts REVOKED vouches.** It is a rate of assertions:
  if revoking returned budget, an institution could vouch, revoke, vouch,
  revoke forever. And revocation only un-verifies a campaign whose
  `verification_source` is `institution_vouch` - a NULL source means UNKNOWN,
  never "this vouch's doing".

  Donors are told, in `VouchedByBadge`: "Confirmed by X - they told us this
  need is real. We have not seen the organiser's ID ourselves." A test forbids
  the words *verified*, *verification*, *document* and *we checked* in that
  copy, because one edit to "Verified" makes it a claim the platform cannot
  substantiate and nothing else would notice.

- **A relative timestamp on a cached page must not be rendered on the server.**
  Added 2026-10-25, see `docs/107` §8.1. `formatRelativeTime` reads
  `Date.now()`, and `/campaigns/[slug]` is ISR with `revalidate = 60`, so the
  cached HTML said "just now" while the client said "5m ago" - **React error
  #418 on every mobile load of a production build**, and clean in `next dev`
  (no ISR cache) and at desktop width (the donor feed is mobile-only). Use
  **`<RelativeTime>`** from `src/components/ui/RelativeTime.tsx`: the server
  renders the absolute date, which is true whenever the cache entry is served,
  and the relative form appears after mount. ⛔ Not `suppressHydrationWarning`
  - that hides the warning and keeps the wrong figure.

- **A label for a figure that may render nothing goes INSIDE the component.**
  Added 2026-10-25, see `docs/107` §8.2. `/campaigns/[slug]` wrote
  `<span>Goal is </span><LocalAmount …/>`, and `LocalAmount` renders nothing
  when converting would tell the reader nothing - including a USD campaign
  read from the United States, which is every production campaign. The public
  page showed "Goal is" and empty space. Pass `label` to `ApproxMoney`/
  `LocalAmount` instead. The general rule: a component that renders nothing by
  design is invisible until somebody looks at it in a browser, and anything
  beside it does not disappear with it.

- **A CSS variable in this project holds a complete colour, so it is never
  wrapped in `hsl()`.** Added 2026-10-25, see `docs/107` §8.3. `--chart-1` is
  `#0F766E`, so `hsl(var(--chart-1))` is `hsl(#0F766E)` - not a colour. The
  browser falls back silently: **every chart in `/admin` drew in the wrong
  colour and the bar chart drew solid black.** The form is correct in the
  shadcn/ui convention the markup was copied from, where tokens are bare HSL
  triplets, and is indistinguishable from it at the call site. Write
  `var(--chart-1)`. `src/app/design-tokens.ratchet.test.ts` fails the build on
  any `hsl(`/`rgb(` wrapper around a variable, and checks first that the
  tokens really are hex - if they ever become triplets, the rule inverts.

- **Where a flow redirects must be able to render what the flow just created.**
  Added 2026-10-25, see `docs/109`. The create-campaign wizard sent organisers
  to `/campaigns/<slug>?launched=true` and they got a **404**: the insert is
  `under_review` (`docs/78`, `docs/79`) and the public page does not serve that
  status. Nothing threw - both ends were right and the line between them was
  stale, the `docs/83` shape. It now goes to
  `/dashboard/campaigns?submitted=1`.

  ⚠️ **A test was holding the defect in place**, and the lesson is sharper than
  the bug: `instant-live-architecture.test.ts` asserted the old redirect by
  reading source TEXT, while section 5 of the same file already asserted the
  new insert. One file, both halves of a contradiction, green throughout -
  because no test compares two assertions to each other.
  `src/app/share-your-story/submit-redirect.test.ts` replaces it by DERIVING
  both ends from source (the status the route inserts, the statuses the page
  serves) and only then deciding what the redirect may be, so it stays correct
  if the review gate is ever reconsidered.

  ⛔ The confirmation copy may not promise an email when a campaign is
  **decided** - `docs/93` removed exactly that sentence, because a refused
  campaign notifies nobody and that is still open - and quotes no turnaround
  time. `LaunchSuccessBanner` ("Your campaign is live") is reachable only from
  the **approval** email now, which is the one moment its words are true.

  ⚠️ **Before rendering ANY link to `/campaigns/<slug>`, call `hasPublicPage`**
  from `src/lib/campaign-visibility.ts`. The same defect had a second door:
  the "View" button on every `/dashboard/campaigns` row linked there for every
  status, so an organiser whose campaign was still in the queue got the same
  404 from their own dashboard. The constant is asserted equal to the page's
  own `getCampaign` filter, parsed from source, so the two cannot drift.

- **A link to a campaign is BUILT, never written by hand.** Added 2026-10-27,
  see `docs/118`. Use **`publicCampaignPath({ slug, status })`** and
  **`organiserCampaignPath(campaignId, screen?)`** from
  `src/lib/campaign-links.ts`. The rule above was enforced for links in the UI
  and **never swept over notifications** - a notification is a link too, just
  stored in a column - so two of them handed real donors a 404:
  `campaign_archived` linked `/campaigns/<slug>` for the one status the page
  does not serve, and the message-moderation route put a **UUID in the slug
  position**. [VERIFIED live: an archived slug and a UUID both 404; an active
  slug 200, which is the control.]

  ⚠️ **The organiser routes are split 3/3 on whether they accept a slug.**
  `[id]`, `[id]/updates`, `[id]/donors` and `[id]/edit` are
  `if (!UUID_RE.test(id)) notFound()`; `verification`, `impact-update` and
  `payout-destination` take either. So two identical-looking lines - one
  passing a slug to a child, one to the bare route - behave differently, which
  is what let the mistake spread. `organiserCampaignPath` keys on the id,
  which is correct on all seven.

  ⛔ **`null` is a real return value and must be handled, not coerced.** Both
  renderers already do (`NotificationsClient.tsx:279-285` shows plain text,
  `NotificationBell.tsx:246-249` does not navigate), so an unlinkable
  notification still says what happened. `campaignStatus` is a **required**
  parameter on the notification helpers precisely so `tsc` names every call
  site; an optional one would have let every existing 404 compile.

  ⚠️ **Write-time guarding is not enough: a stored link ROTS.** `docs/118`
  §2.5 - one production row was a 404, valid for 2m39s before its campaign was
  archived, and the read side revalidates nothing. ✅ Resolved for the common
  case by `docs/118` §9: **`archived` is now served with a closed notice**, so
  that row heals with no backfill. ⛔ Rot is NOT eliminated -
  `ALLOWED_TRANSITIONS` permits `active -> draft` and `draft` has no public
  page - so keep the guard, and keep in mind every newly created campaign is
  `under_review`.

  ⛔ **Serving a status is not indexing it.** `isIndexable` and the two sitemap
  lists stay `active|last_donor_zone|completed`; a URL both submitted in a
  sitemap and served `noindex` is a contradiction Google reports.
  `campaign-visibility.test.ts` reads all three lists from source so making a
  status viewable can never quietly advertise it.

- **A campaign has no public page until a person approved its publication.**
  Added 2026-10-28, see `docs/131`. `/campaigns/[slug]`'s lookup requires
  **`isNotNull(campaigns.publishedAt)`**, and `hasPublicPage` /
  `publicCampaignPath` take **`publishedAt` as a required input** beside the
  status.

  ⛔ **A status allowlist answers the wrong question.** It says *"would this
  page render a campaign in a state like this one"*, never *"did anybody read
  it"* - and FOUR routes moved a `draft` or `under_review` campaign into
  `suspended` or `archived`, which the page served. The first of them is the
  refusal path `docs/93` designated by owner decision, so **refusing a
  campaign published it**: [VERIFIED by execution] HTTP 200, the whole appeal
  about a named real person, and `suspendedReason` - the admin's own typed
  words - on the page, while `campaignRefusedEmail` told the organiser *"Your
  campaign is not public."*

  ⚠️ `docs/120` §5 had already made this argument and acted on ONE door. Do
  not add a fifth guard to a fifth door; `published_at` is the record of
  approval (`docs/120` pinned it to two UPDATE writers) so asking the column
  closes the class.

  ⚠️ **It needs no new status, and that is why it was chosen.** `docs/93`:
  *"one status, two situations"* - a LIVE campaign suspended for investigation
  has donors who must be told their money is safe, and the page renders that
  notice; a REFUSED one was never public. The column tells them apart, so
  `docs/118` §9's decision to serve closed campaigns is untouched.

  ⛔ **Required, not optional** - that is the `docs/118` reasoning inverted:
  an optional parameter would let every call site keep promising a page the
  lookup has started refusing. And **no call site may pass a literal date**:
  the hardcoded-`status: 'active'` notification sites would all have compiled
  with `publishedAt: new Date()` and passed every test, which is the
  `docs/125` Gate-4 trap. Where a route stamps the column and then notifies,
  hoist the stamp into a local and pass that same value - the row read
  beforehand still holds the old `null`. Add the column to a `select` that
  already runs; never a new query (`docs/87`).

- **Everything an organiser is told about getting paid comes from one module.**
  Added 2026-10-25, see `docs/110`. `src/lib/organiser-journey.ts` computes the
  ordered path - each step's state, a plain sentence, **what it unblocks**, and
  the link - and the submitted notice, both dashboard lists, the campaign page
  and the verification screen all render from it. Use `organiserJourney` for a
  full ladder and `nextOrganiserAction` for a single row. ⛔ Do not add a
  seventh partial idea of the journey to a screen; add the step here.

  ⚠️ **"Verified" is two tiers with two different consequences.**
  `identity_verified` lifts the `docs/101` raise cap; `fully_verified` is what
  `withdraw/route.ts` requires. A campaign can be past the cap and still unable
  to pay out. Never label `identity_verified` as "verified" - a test forbids it.

  ⛔ The copy may not promise an email when a campaign is **decided**
  (`docs/93`, still open) and quotes **no turnaround time** (`docs/78`). Tests
  assert both against every state.

- **Refusing a campaign at review carries a reason, and there is exactly one
  path for it.** Added 2026-10-25, see `docs/93`. The organiser is emailed the
  admin's words (`notifyCampaignRefused` / `campaignRefusedEmail`), so the
  reason is required: `POST /api/v1/admin/campaigns/[campaignId]/suspend`,
  whose schema demands at least three characters.

  ⛔ **`PATCH /api/v1/admin/campaigns/[campaignId]` must not regain
  `under_review -> suspended`.** It takes `{ status }` and nothing else, so
  every refusal through it was reasonless AND silent. It was the only route to
  `suspended` that endpoint had, and removing it is what makes the decision
  hold - re-adding it reopens a door that cannot notify anybody.

  ⚠️ **One status, two situations.** Suspending a LIVE campaign is an
  investigation: it has donors, and `notifyCampaignSuspended` tells them their
  money is safe. Suspending an `under_review` campaign is a REFUSAL: it was
  never public, so it has no donors, and the organiser is the one who needs
  telling. The route branches on `previousStatus === 'under_review'` and logs
  `campaign.refused` rather than `campaign.suspended`. The old code called the
  donor function for both, which sent zero emails and returned 200.

  ⚠️ The reason is **admin-typed free text rendered into an email**, so it is
  escaped - the `docs/94` §4 hazard. The copy promises no re-review (the
  revision loop was not taken), no turnaround time (`docs/78`) and nothing
  about money being sent back.

- **A campaign collaborator holds CONTENT capabilities and nothing else.**
  Added 2026-10-25, see `docs/111`. An organiser can invite helpers by email;
  they may `post_update` and `edit_content` and that is the whole list
  (`src/lib/collaborators/capabilities.ts`). Check with `canCollaborate`, and
  evaluate it **after** the ownership check — it issues a query, and the
  owner's path must not pay for it (`docs/87`, pool `max: 5`).

  ⛔ **`NEVER_DELEGATED` is not documentation.** A collaborator can never
  withdraw, change the payout account, upload identity documents, delete a
  campaign, change its status, or invite anybody. Moving an entry between the
  two lists reopens the decision in `docs/111` §1.

  ⚠️ **Why, traced:** `withdraw/route.ts:146-154` resolves the payout
  destination with `eq(users.id, session.user.id)` — the **caller's** Connect
  account — and passes it to `createTransfer` at 405-408, with no later
  `creatorId` re-check. So *"the credited account belongs to the person owed"*
  is held up by the ownership comparison eight lines above and nothing else.
  Delegating ownership pays a family's money to a helper, silently. The
  call-site test carries a **tripwire on that premise**: if the destination
  ever stops being read from the caller, it fails so somebody re-reads the
  decision.

  ⛔ **Two tests, and one is not enough.** The module boundary (what
  `src/lib/collaborators/` may write) plus the **call sites** (six sealed
  routes must not consult `canCollaborate`, found by walking the tree). A
  sealed module is worthless if the withdrawal route calls into it.

  ⚠️ `requireOwner` in `user-campaigns/[id]/route.ts` takes the capability
  **per call site** — `'edit_content'` for GET and PUT, nothing for DELETE.
  Baking it into the shared helper would have widened DELETE by accident.

  ⚠️ The invite route **sends email**, so it has its own `collab` rate-limit
  tier matched by a predicate, not a prefix: the campaign id is mid-path, and
  matching `/api/v1/user-campaigns` would put the withdrawal route in a
  five-a-minute email bucket. Both lookups must agree (`docs/85`). The real
  abuse control is `MAX_LIVE_COLLABORATORS`, not the IP limit.

  ⛔ **`/collaborate/accept` must not accept on load.** Mail clients and link
  scanners fetch emailed URLs before a person sees them, so a GET that mutates
  hands the membership to whichever machine opened the message first. The page
  renders a button.

- **A verification reminder states a consequence, never a countdown.** Added
  2026-10-25, see `docs/110` §7. `cron/verification-reminders` runs daily and
  sends one of four levels - first real donation, approaching the raise cap,
  at the cap, funded but unpayable - each **at most once per campaign for its
  whole life**, with a 24-hour floor between any two. The rules are pure
  (`src/lib/verification-reminders.ts`); the queries are in
  `verification-reminders.server.ts` **so that a test can execute them**
  (`docs/107`); the route is the loop and the mail.

  ⛔ **Do not wire `verificationReminderEmail`** (the older four-level
  ladder). Every level of it opens with "reached its goal N days ago" and
  three threaten to return the donations - and [VERIFIED 2026-10-25, by
  enumerating every refund call site] **no mechanism sends money back on a
  clock**: all refunds are admin-initiated, and `deadlineDays` exists only as
  a field an admin types into an info request. A cron is what turns dormant
  bad copy into mail somebody receives.

  ⚠️ `identity_verified` **lifts the raise cap**, so for that campaign all
  three cap levels are FALSE - the state a naive "not fully verified" filter
  would mail. Measure money with `realRaisedMinorSql`, never
  `raised_amount` (`docs/101`); a failed send still spends its level, by
  design, and `audit_logs.details.emailed` records which.

- **Organiser-facing status words live in `src/lib/campaign-labels.ts`.** Added
  2026-10-25, see `docs/110` §4. There were seven status maps and three
  verification maps; three of the organiser ones had drifted - one invented two
  statuses that do not exist while missing four that do, and another showed
  "Identity Verified (Tier 1)". ⚠️ A missing key is not a blank: every map falls
  back to the raw value, so drift reaches the reader as `under_review`. Use
  `campaignStatusLabel` / `verificationStatusLabel`; the test reads completeness
  from the database enums rather than retyping the list. ⛔ `src/components/admin/`
  is deliberately NOT consolidated - two audiences, two vocabularies.

- **One module mints the attributed share link, and the social intent links
  keep `rel="noopener"`.** Added 2026-10-25, see `docs/112`. Resolve a
  sharer's `/s/<token>` with `mintAttributedUrl` from
  `src/lib/attributed-share.ts` - on demand, never at render (a mint is a
  write, and `docs/58` refused crediting a share to every campaign somebody
  scrolled past), bounded, and falling back to the plain URL on any failure
  including an `unknown` session read (`docs/44`).

  ⛔ **Do not attribute the Facebook or X links.** The only two ways to do it
  are minting before the click, which `docs/58` rejected, and holding a
  `window.open('', '_blank')` handle across the mint - and that handle is
  `null` when `noopener` is passed. Attribution is a growth metric;
  reverse-tabnabbing is a security property. `ShareButtons.test.tsx` asserts
  `noopener` on all three external links precisely because the pressure to
  remove it comes from trying to improve that file.

- **A share card's image is probed before it is rendered, and its money is
  the row's own currency.** Added 2026-10-25, see `docs/112` §7. Build the
  card's decisions with `ogCardModel` and its description with
  `campaignShareDescription` - never a template literal at the call site, and
  never `centsToDollars`, which hardcodes USD while every amount column is in
  its own row's minor units (`docs/92`).

  ⛔ **`ImageResponse` does not fail gracefully.** An image Satori cannot
  decode throws mid-stream and the route answers **HTTP 502** - which is what
  2 of 14 live campaigns were serving. `probeHeroSrc` makes one HEAD request
  and accepts only `image/jpeg`, `image/png`, `image/gif`; everything else
  renders the designed fallback. Do not replace it with an extension check:
  production stores Unsplash URLs with no extension, and uploads accept webp
  and avif (`supabase-storage.ts:149`), neither of which Satori can decode.

  ⛔ **`og:description` must never begin with the title.** Every platform
  renders `og:title` as a heading with the description clamped beneath it, so
  a description that opens with the title shows the same sentence twice and
  is truncated before it adds a fact. A test asserts it, and reads the page
  source so a new literal next door cannot reintroduce it.

  ⚠️ In a Satori card, a character outside the supplied fonts triggers a
  NETWORK font fetch (`docs/95`), and `WebkitLineClamp` does nothing unless
  `display` is `'-webkit-box'`.

  ⛔ **The renderer is handed PIXELS, never the photograph's URL.** Added
  2026-11-06, see `docs/177`. Satori fetches whatever is in `<img src>` and
  paints the bytes; **it reads no EXIF**. So a phone photograph stored
  sideways with an `Orientation` tag was painted sideways - while
  `/_next/image` bakes that rotation in and strips the tag, so the campaign
  page showed the same photograph upright. [VERIFIED on `help-maksym-…`:
  stored **3264x2448 orientation 8**, optimiser output **2448x3264, tag
  absent**.] The page was never wrong; only the card. `heroPixels` from
  `src/lib/og-hero-image.ts` re-encodes the photograph first, so the two
  surfaces agree by construction. It also cuts what the renderer pulls and
  decodes from **1,685KB to 44KB** [MEASURED on that photograph].

  ⚠️ **`.rotate()` with NO ARGUMENT is the mechanism** - it applies the EXIF
  orientation and strips the tag. ⛔ `.rotate(90)` is a DIFFERENT function
  that turns every image a quarter turn whether it needs it or not, and most
  photographs carry no tag, so that mistake breaks the common case to fix the
  rare one. A test exists whose only job is to tell those two apart, and it
  has to sample PIXELS: the resize is to a fixed box, so dimensions are
  identical either way, and [MEASURED] re-encoding drops all metadata by
  default, so the tag is absent either way too.

  ⛔ **Normalising on upload is NOT the fix** (`docs/177` §2.5). It cannot
  reach the photographs already stored - which is where this defect was - and
  re-encoding somebody's original on the way in is a write-path change on a
  live system for a rendering bug. It is recorded there as an open owner
  decision, not made silently.

  ⛔ **The money line is sized from the title AS RENDERED**, via
  `moneyLineSize(title.size)` - never from a constant. Added 2026-11-06, see
  `docs/177` §3. `fitTitle` steps the title DOWN to fit while the money line
  was a fixed 52, and nothing compared them: [VERIFIED by running the real fit
  over the ten live titles] **3 of 10 drew the amount raised LARGER than the
  appeal it belonged to**, worst at title 42 against money 52, confirmed by
  measuring ink bands in the production JPEG (money **45px** against 39/31/30
  for the three title lines). ⛔ **A constant cannot hold the invariant**:
  `TITLE_SIZES` floors at 24, so for any fixed money size there is a title
  long enough to be drawn smaller than it - lowering the constant fixes
  today's campaigns and rearms itself on the next one. The ceiling
  (`OG_TYPE.headline`) is DERIVED as `cardPx(MIN_EFFECTIVE_PX,
  WORST_DOWNSCALE)`, so the owner's decision to shrink it is recorded as a
  derivation rather than as a number.

  ⚠️ **`headline` is SECONDARY and must stay out of `PRIMARY_KEYS`.** A
  primary floor is `ceil(12 x 4.138)` = 50, so listing it would make the
  money line larger than the title again by rule. Demoting it is the
  decision; `og-card-metrics.test.ts`'s anti-vacuity control requires every
  key of `OG_TYPE` to fall under exactly one tier, so a key cannot move
  between them without somebody stating which legibility budget it is held
  to.

  ⛔ **Type sizes come from `src/lib/og-card-metrics.ts`, never a literal.**
  Added 2026-10-25, see `docs/112` §8. One image goes to every platform and
  nothing in it is responsive, so each size must survive the NARROWEST
  rendering: a message bubble gives a 1200px card **290-322px**, a 3.7-4.1x
  downscale, against ~400px (3.0x) in a feed. At the old scale the TITLE
  rendered at **10.6px** and four of six elements were illegible. The rule is
  `cardPx = effectivePx x downscale`, in two tiers - title and amount against
  4.14x, everything else against 3.00x - and a test RECOMPUTES it rather than
  pinning today's numbers.

  ⛔ **The title is sized to FIT, never clamped.** Added 2026-10-25, see
  `docs/112` §9. It used to cut off at three lines with an ellipsis, so a long
  appeal lost the end of its own sentence in every share of it - and the
  validator allows **200 characters**. `fitTitle` walks a ladder from 60px to
  a floor of 24 and takes the largest size that fits.
  ⚠️ It **measures** against the real font and does not count characters: `M`
  advances 2.8x `i` in DM Serif Display, so a character rule is wrong by that
  much. `@shuding/opentype.js` is a DECLARED dependency for this (the
  `docs/97` `glob` lesson), with its probed API in
  `src/types/shuding-opentype.d.ts`.

  ⛔ **The card is emitted as JPEG via `sharp`, not PNG.** `ImageResponse`
  produces PNG only, and production was serving **798-928KB** cards. ⚠️ The
  ~300KB WhatsApp ceiling is **community-observed, not documented by Meta**,
  and sources conflict (300KB vs 600KB) - treat it as a safety target, not a
  fact. Quality 90 lands the same cards at 47-141KB.

- **What an organiser agreed to is RECORDED, as a timestamp, by the server.**
  Added 2026-10-25, see `docs/113` §10.2. The wizard has always shown a real
  clickwrap notice and the client has always posted `agreedToTerms: true`,
  `confirmedTruthful: true` and `beneficiaryConsent: true` as hard-coded
  literals - the validator's `z.literal(true)` is a gate that CANNOT FAIL,
  because the client is what sets it - and the create route persisted none of
  them. The agreement was given; the record was not kept. Build it with
  `consentRecord` from `src/lib/campaign-consent.ts`.

  ⛔ **Timestamps, not booleans** (`docs/41`, `docs/82`): a boolean cannot
  answer "before or after we changed the terms", which is the only question
  ever asked afterwards. ⛔ **The server stamps its own clock** - a consent
  built from a client field is a claim the submitter made about themselves.

  ⛔ **`beneficiary_consent_at` is NULL when the relation is `self`**, because
  the wizard shows no second notice then; recording it anyway fabricates a
  consent nobody was asked for. `requiresBeneficiaryConsent` is read by BOTH
  the screen and the route so the two cannot drift (`docs/109`). ⚠️ Bump
  `TERMS_VERSION` in the same commit that edits `/terms` - nothing enforces
  it, and a stale value attests to the wrong document.

- **Every path that creates a campaign is gated, and the gate test DISCOVERS
  its own inputs.** Added 2026-10-26, see `docs/116` §4. A campaign may not be
  inserted `active` with a `publishedAt` by anything except the admin create
  route `/api/v1/campaigns`, where an administrator choosing 'active' IS the
  human review. There were THREE non-admin creation paths and `docs/78`/`docs/79`
  knew about two: `runNewsPipeline` (`src/lib/news/news-pipeline.ts`, reached by
  the `ingest-news` and `fetch-news` crons) published machine-generated
  campaigns about named real people with nobody reading them.

  ⛔ **It escaped the gate test because the test named two files by hand** and
  searched them for the literal `.insert(campaigns)` - this site spells it
  `.insert(schema.campaigns)`. `src/lib/news/publisher-review-gate.test.ts` now
  walks `src/`, matches both spellings and brace-matches the `.values({…})`
  object. **Do not replace that discovery with a file list**, and do not slice
  a fixed number of characters after the insert: the version that took 2,600
  failed when a comment pushed `status: 'under_review'` past the window.

  ⚠️ **Strip comments before any such sweep.** The comment explaining why an
  insert is no longer `active` necessarily quotes `status: 'active'`, so a
  raw-source match reports the fix as the defect - and the first discovery
  found six inserts in four files, two of them prose.

- **A campaign's currency is chosen at the insert and never written again.**
  Added 2026-10-26, see `docs/116` §3. All four `insert(campaigns)` sites used
  to omit the column, so every campaign ever created took the `'USD'` default
  on a platform collecting only shillings. Both create schemas now carry
  `currency`, restricted to **collectable** currencies (`SUPPORTED_CURRENCY_CODES`,
  not the 152 of `WORLD_CURRENCY_EXPONENTS` - `docs/103`) and defaulting to
  `DEFAULT_CURRENCY`.

  ⛔ `updateCampaignSchema` is `createCampaignBase.partial()`, so it ACCEPTS
  `currency`. What stops a write is that `PUT /api/v1/campaigns/[slug]` builds
  `updateValues` field by field and `currency` is not in the list. **Never
  replace that with `...data`** - `src/lib/validators/campaign-currency-immutable.test.ts`
  fails on a spread and sweeps every `.update(campaigns).set({…})` in `src/`.

  Goal bounds are per currency (`minGoalMinor`/`maxGoalMinor`) and their
  messages render through `formatMoney`, so a shilling goal is never reported in
  dollars. ⚠️ The KES figures are POLICY NUMBERS on the `docs/101` ×100 scale,
  like `unverifiedCapMinor`, not conversions.

- **An organiser chooses the campaign's currency, and no screen assumes
  dollars.** Added 2026-10-27, see `docs/118` §10. `docs/116` §3 made
  `currency` settable by the API and recorded that it was reachable from **no
  screen**, so every campaign ever created took the `USD` default - and
  `docs/118` §6 found the consequence: all 14 active production campaigns are
  USD routed to a Stripe key that does not authenticate, so not one of them
  can take a donation. The create wizard now offers `SUPPORTED_CURRENCY_CODES`
  (the two collectable ones, never the 152 known ones - `docs/103`).

  ⛔ **Convert with `majorToMinor(major, currency)`, never a literal `* 100`.**
  The wizard had `parseInt(form.goalAmount, 10) * 100`, which is right for USD
  and KES and **100x wrong** for UGX, RWF, XOF and XAF (`docs/92`). It was
  latent only because currency was unsettable; making it settable is exactly
  what would have armed it. Render a figure with `formatMoney`, and an input's
  inline prefix with **`currencySymbol`** - derived from `Intl`, because a
  second hand-kept symbol map drifts from the one `formatMoney` already uses.
  ⚠️ `currencySymbol('KES')` is **`"Ksh"`, three characters**, and the goal
  input's left padding switches on that length.

  ⛔ **Use a NATIVE `<select>`, not an eighth hand-rolled `role="radiogroup"`.**
  `docs/100` had to retrofit a key handler and roving `tabIndex` onto seven of
  them, and says so itself: a plain list of labels should be a native control.

  ⚠️ **A currency restored from `localStorage` must be validated.**
  `getCurrency` deliberately throws on an unsupported code, and that value
  reaches it through `majorToMinor` and `currencySymbol`, so a corrupted draft
  would crash the wizard on render. The wizard already guarded
  `fundraisingFor` and `beneficiaryRelation` on restore for the same reason.

  ⛔ Still open: the 14 existing USD campaigns are **untouched** (a currency is
  immutable once any donation exists, `docs/92`), and `DEFAULT_CURRENCY` is
  still `USD`, so an organiser who ignores the selector still creates a
  campaign that cannot collect. Both are owner calls (`docs/118` §10.6).

- **No user-facing surface quotes a processing rate, and only server, admin and
  policy surfaces may name the processor.** Added 2026-10-26, see `docs/116` §5.
  Thirteen sites said "Stripe charges 2.9% plus 30 cents" and several did the
  arithmetic down to "the campaign receives $48.25". Stripe cannot take a
  payment here (`docs/72`), that rate has never been charged to anybody
  (`docs/92`: PayHero's real fee is not the published KES 6 — and ⚠️ it is not
  flat either, which `docs/92` and `docs/147` both say and `docs/168` §10
  corrects: across 1,075 paired collections it is BANDED, 8.90 up to KES 472,
  12.90 to 900, 17.90 to 1,300, rising to 82.90),
  and ⛔ **nothing deducts a processing fee at all** - `create-checkout` sets
  `unit_amount: data.amount` with no `application_fee`, `payment-service.ts`
  credits `raisedAmount + amount`, and `withdraw/route.ts` computes
  `released - withdrawn - pending`.

  ⛔ **Do not substitute another number.** `src/app/fee-claims.test.ts` fails
  the build on a percent-plus-fixed rate, on "30 cents", and on a processor
  name outside a documented allowlist - and asserts positively that the 0%
  disclosure still exists, so the rule cannot be satisfied by deleting the fee
  section. The allowlist covers server code, admin screens and the privacy,
  terms and refund-policy pages, where naming a sub-processor is a COMPLIANCE
  DISCLOSURE rather than a claim.

- **An admin money filter names its currency or is refused.** Added 2026-10-26,
  see `docs/116` §2. `GET /api/v1/admin/donors/segments` compared
  `"totalDonated" >= 50000` - US$500 as a bare integer against a column with no
  currency at all - so a KES 50,000 donor was classified by a dollar rule. The
  threshold is now `CURRENCIES[code].majorDonorMinor` and `minDonated`/
  `maxDonated` take MINOR UNITS, with a 400 when no supported currency is
  passed. Defaulting is what the defect was.

  ⚠️ **A `HAVING` with no `GROUP BY` is one group even over zero rows**, so
  `COALESCE(SUM(amount), 0) <= X` is TRUE for a donor who has given nothing in
  that currency. Proven against real Postgres: `?currency=KES&maxDonated=1`
  returned a USD-only donor. `GROUP BY d.currency` in `givenInCurrency` is
  load-bearing.

- **A step may offer an action only if its target will accept it.** Added
  2026-10-27, see `docs/119`. Use **`isOrganiserEditable`** from
  `src/lib/campaign-editability.ts` before rendering any link to
  `/dashboard/campaigns/<id>/edit`. `organiser-journey.ts` set the `write`
  step's `href`, `action` and the sentence "Done. You can still edit it."
  unconditionally, while `edit/page.tsx` redirects anything outside
  `['draft','active']` - and both renderers show a button on
  `step.href && step.action`, so nothing stood between the step and the
  organiser. Every newly submitted campaign is `under_review`, which is the
  whole time they are waiting.

  ⚠️ This is **`docs/83` inverted**: not a working route with no door, but a
  door always shown onto a room that refuses to open. Same rule as `docs/117`
  §3.3 from the other side.

  ⛔ Do NOT merge this list with `createCampaignSchema`'s
  `status: z.enum(['draft','active'])`. That is which status an **admin may
  create** a campaign in - the same two values for unrelated reasons.

  ⚠️ And note the test shape: once the page CALLS the helper there is one
  decider, so "the two ends agree" is a check that cannot fail. The ratchet
  forbids a fourth site hardcoding the pair, and carries a control asserting
  both screens still call the helper - otherwise deleting the call sites
  would satisfy it.

- **Every nav-gating flag must mean what the page it opens contains.** Added
  2026-10-27, see `docs/119`. `/dashboard/campaigns` was in **neither**
  navigation surface, and `dashboard/layout.tsx` spent one of three permitted
  queries (`docs/87`) computing `hasCampaigns` which `DashboardSidebar`
  destructured as `_hasCampaigns` and discarded. Use **`hasAnyCampaign`** from
  `src/lib/dashboard/my-campaigns.server.ts`: it shares `liveMembership` with
  `listMyCampaigns`, so the nav entry cannot disagree with the list's
  contents. A creator-only count hid the door from exactly the people
  `docs/117` fixed the list for.

  ⚠️ `DashboardMobileNav` **renders `DashboardSidebar`**, so there is one nav
  list, not two to keep in step.

- **A tile is gated by whether its target will serve the viewer.** Added
  2026-10-27, see `docs/119` §5. The Impact Update tile was ungated beside two
  gated siblings while its target filters on `creatorId` and redirects - so a
  collaborator was ejected from the campaign by a control they were shown.
  ⛔ `submit_impact_update` is in **neither** `DELEGATABLE` nor
  `NEVER_DELEGATED`; `isDelegatable` fails closed, so gate the tile. Adding it
  to `DELEGATABLE` reopens `docs/111` §1 - an impact update reports how a
  family's money was spent.

  ⚠️ **A hand-written list of sealed regions is only as good as whoever
  remembered to extend it.** `collaborator-screens.test.ts` named four and
  missed this one. It now also derives every child link from source and
  requires each to be gated or named deliberately open - and the open set is
  exactly the two delegatable surfaces (`updates`, `edit`), because the first
  version of that rule flagged `edit` and **the rule was wrong, not the page**.

- **A badge that states a future allowance must check the future is
  possible.** Added 2026-10-27, see `docs/119` §9.1.
  `PendingVerificationBadge` takes a **required** `isDonatable`, because it
  printed *"This campaign can raise up to $500.00 until we do"* directly above
  *"It can no longer take donations"* - a claim the platform cannot
  substantiate, which CLAUDE.md forbids outright.

  ⚠️ **The class predates serving `archived`** and was found by LOOKING at a
  screenshot, not by any assertion: `isDonatable` is
  `active || last_donor_zone`, so `completed`, `paused`, `suspended` and
  `cancelled` have all been served and non-donatable for months, and a
  `completed` campaign renders the same banner today. Serving `archived`
  (`docs/118` §9) added one more instance and is what made somebody look.

  ⛔ A control test asserts the badge **still renders** on a live unverified
  campaign. Gating it must never become a way to quietly delete a disclosure
  donors are owed.

- **A deploy without `--prerender` blanks SEVEN baked routes, and two of them
  are the sitemaps.** Added 2026-10-27, see `docs/119` §2. The build has no
  `DATABASE_URL`, `src/db/build-phase.ts` fail-softs the read to zero rows, and
  the empty render is frozen into the image for `revalidate` seconds. Measured
  against v111, from the build's own route table - **not the 24 routes
  `scripts/deploy.sh:18-22` and the `Dockerfile` both quote**, which is the
  count of routes *exporting* `revalidate`, most of them dynamic and never
  baked:

  | Window | Routes |
  |---|---|
  | **1h** | `/sitemap.xml`, `/blog/sitemap.xml` |
  | 5m | `/donate`, `/transparency`, `/last-donor-wall`, `/cancelled-campaigns`, `/campaigns/category/[category]` |

  ✅ **It repairs itself** - [VERIFIED on the sitemap itself, 07:10Z, about an
  hour after the deploy] three requests answered `STALE` with **0** campaign
  URLs, then `HIT` with **14** (56 entries against the 42-entry static floor),
  then `HIT` again. Confirmed first on a 5-minute sibling: `/transparency`
  went `STALE` with **0** money figures to `HIT` with **2**, so runtime ISR
  regeneration does read the database. So this is neither a defect in
  `sitemap.ts` nor a recurrence of the permanent docs/46 one. ⚠️ **Measure it
  with TWO requests**: stale-while-revalidate means the first request after
  expiry serves the stale copy and only schedules the refresh, so one request
  reads as a failure.

  Both deploy scripts now print the sitemap's campaign-URL count at the END of
  a deploy, because the build's eight `[build] database read failed` lines
  scroll 200 lines past where the operator is looking, and 42 URLs with no
  campaign entries looks healthy unless you count what is absent. ⛔ Do NOT
  lower the sitemap's `revalidate` to shrink the window - 3600 is argued on its
  own terms in `sitemap.ts:30-52`; the fix is the flag.

  ⚠️ Two of those eight build lines say `The connection pool may be wedged;
  see ... docs/37`. That is the driver waiting out a 15s timeout with no
  `DATABASE_URL` at all - a build artifact, **not** a pool wedge. ⚠️ And the
  whole thing was found because a positive control failed: the archived slug
  was absent from the sitemap, but so was the active one, which **voided the
  measurement** until diagnosed. Take a pre-deploy baseline of anything you
  intend to assert afterwards.

- **A refund on a rail with no refund API still tells the donor, and never
  says the money has been sent.** Added 2026-10-27, see `docs/122` §2.
  `PATCH /api/v1/admin/donations/[id]`'s non-Stripe branch corrects the ledger
  and must call **`notifyManualRefundPending`** before it returns — it used to
  return ~60 lines above `notifyDonationRefund`, so every real donor this
  platform has had would have been refunded in silence. ⛔ Do not reuse
  `donationRefundedEmail` there: it opens *"We sent your money back"* and
  quotes 5 to 10 working days, and on that rail no gateway was called at all.
  ⚠️ The admin UI must read the route's `manualRefundRequired` rather than
  assume success, and must not name a gateway it did not use.

- **`/settings` must work signed out.** Added 2026-10-27, see `docs/122` §3.
  `renderEmail`'s footer points **every** template there under "Manage your
  notifications" and no caller passes `footerLinks`, so it is the only opt-out
  link in the product's outgoing mail. It was an unconditional
  `redirect('/dashboard/settings')`, i.e. a login wall — and the M-Pesa rail
  creates only guests. ⛔ It offers a human (`support@lastdonor.org`), not a
  one-click button: there is no stored suppression for an address with no
  `newsletter_subscribers` and no `donor_campaign_subscriptions` row, and
  `unsubscribeMechanism(null)` already reaches that conclusion.
  ⛔ **Still open and larger than a link** (`docs/122` §8.3): `sendEmailOnly`
  applies no suppression at all, `notifyCampaignStatusChange` mails every
  un-refunded real donor with no preference check, and the three opt-out
  stores are independent — there is no "stop all contact" switch.

- **`isCapExempt` and `hasCheckedOrganiserId` are separate predicates, and
  must stay separate.** Added 2026-10-27, see `docs/121` §10.1. One answers
  "may this campaign raise without limit", the other "has a person seen this
  organiser's ID". The lists are identical today. `PendingVerificationBadge`
  was keyed on the cap one, so widening the cap exemption — a money decision —
  silently **hid a donor disclosure** on every campaign in document review.
  ⛔ Do not re-share them to remove a duplicate list. ⚠️ The only thing between
  that money edit and the donor-facing claim was the control `docs/119` §9.1
  left behind, written for a different change.

  ⚠️ And a fix that OPENS a path owns what is down it. `docs/121` §2 made
  `documents_uploaded` reachable by organisers for the first time, which armed
  two defects that had sat harmlessly behind the dead end: the journey ladder
  told them to redo the ID check they had just passed, and the raise cap came
  back. Both found by looking at a screenshot, not by any assertion — the
  third time in three days.

- **The status the ID check grants must be a status the organiser can act
  from.** Added 2026-10-27, see `docs/121`. The path to being paid is
  `identity_verified` → upload documents → **submit them** → an admin presses
  `approve_t2` → `fully_verified`, which is the only status
  `withdraw/route.ts` accepts. `identity_verified` was missing from
  `submittableStates`, `canSubmitForReview` excluded it, and Step 2's upload
  form renders only once the ID check has passed — so **the only state in
  which an organiser could attach a first document was the only state from
  which they could not submit it**, and no admin was told, because the
  notification lives on the route they could not reach.

  `verification-submittable.test.ts` derives the route's list AND the
  component's gate from source and requires them to agree, rather than pinning
  either. ⛔ Do not add a status to one end only. ⚠️ That test found a second
  divergence the moment it was written (`submitted_for_review` was
  route-submittable and component-hidden), which is the point of comparing two
  ends instead of asserting one.

- **One module formats money, and the ratchet checks that property, not
  `<Money>` tags.** Added 2026-10-27, see `docs/121` §3.
  `GET /api/v1/user/balance` summed `released − withdrawn` across every
  currency into one integer and `UserNav` rendered it with
  `toLocaleString('en-US', { currency: 'USD' })` — the **seventh** hand-rolled
  formatter after the six `docs/88` F4/F5 and `docs/114` removed — so a KES
  10,000-minor balance printed as **$100.00** in the navbar of every signed-in
  page. Both currency sweeps missed it because
  `money-currency.ratchet.test.ts` globbed `<Money …>` JSX and a hand-rolled
  `Intl` call has no tag.

  That ratchet now also matches `Intl.NumberFormat(…, {currency})` and
  `.toLocaleString(…, {currency})` across `src/**/*.{ts,tsx}`. ⛔ **It has no
  call-site allowlist and must not grow one** — the last legitimate formatter
  (a literal `EXAMPLE_CENTS` in an explainer, never wrong) was converted to
  `formatMoney` rather than excepted, because an exception that has to be
  maintained is how the seventh one came to be written. Group per currency in
  **SQL** where you can, so two currencies never share an accumulator.

- **Only a currency the payout rail can pay may be offered a withdraw form.**
  Added 2026-10-27, see `docs/121` §4. `withdraw/route.ts` refuses anything but
  `PLATFORM_PAYOUT_CURRENCY` with `400 WRONG_PAYMENT_RAIL` — deliberate, and
  the one line between the KES ledger and `stripe.transfers.create` under
  `'usd'`. `FinancesClient` gated its form on `isVerified && balance > 0` and
  nothing else, so a shilling campaign showed a live Withdraw button the server
  rejects (`docs/119`'s rule). The predicate is derived from the route's own
  constant so the two cannot drift.

  ⚠️ And `notifyWithdrawalFailed` is called on the **definite**-failure branch
  only. The other branch is the UNKNOWN outcome, where the platform does not
  know whether the transfer went through — "your withdrawal failed" there is a
  claim it cannot substantiate, and it is the one case where the money may
  actually have moved.

- **`organiser-journey.ts`'s `payoutAccount` fact is deliberately left
  unset.** Added 2026-10-27, see `docs/121` §9.3. It looks like an oversight —
  nothing sets it, so the payout step is permanently "later". ⛔ **Do not wire
  it until the Connect rail works.** `isConnectAvailable` returns `true` on an
  authentication error by design, so the "Connect with Stripe" button renders
  and the POST answers `500 "Payment service configuration error"`. Setting the
  fact to `'missing'` would make the journey tell organisers to add a payout
  account and send them to a 500 — creating the `docs/119` violation the field
  looks like it would fix.

- **A campaign is published by ONE route, and the editor never carries a
  status.** Added 2026-10-27, see `docs/120`. Publishing means
  `PATCH /api/v1/admin/campaigns/[campaignId]`, which checks
  `ALLOWED_TRANSITIONS`, stamps `published_at` **only when it is null**, writes
  the `campaign.published` audit row and emails the organiser "Your Campaign Is
  Live!" - plus the dedicated pause / resume / suspend / cancel routes for the
  states that carry a reason. `src/db/campaign-publication-writers.ratchet.test.ts`
  sweeps `src/` and allows exactly two UPDATE writers of `published_at`.

  ⛔ **`PUT /api/v1/campaigns/[slug]` answers 400 to any `status`.** It used to
  accept one and, on `'active'`, stamp `published_at` - with no transition
  check, no audit row and no email. And `/admin`'s own "Review" link, the
  `[Admin] Review needed` email and the in-app notification all pointed at
  `/admin/campaigns/<id>/edit`, which coerced anything not `draft` to
  `'active'` and PUT the whole form back. **So an admin who opened the review
  link and fixed a typo published the campaign**, and the row it produced is
  indistinguishable in `audit_logs` from one nobody ever read - the evidence
  `docs/116` §8's forensics depend on. ✅ An organiser could never do it: a
  campaign owner is restricted to seven content fields and `status` is not one.

  ⛔ **Edit mode DELETES `status` from the payload, and that is the fix, not
  tidiness.** `createCampaignSchema` declares
  `status: z.enum(['draft','active']).default('draft')` and `CampaignEditor`'s
  resolver IS that schema, so zod fills the field whether or not a control
  renders it. Removing the select alone would make every admin save post
  `status: 'draft'` and **unpublish** the campaign.

  ⚠️ **A sweep over `.update(campaigns)` must resolve `.set(variable)`.** The
  approval route builds `const updates = {...}`, then
  `updates.publishedAt = new Date()`, then `.set(updates)` - six of the 43
  sites in `src/` pass a variable, and a literal-only sweep sees nothing at the
  one that matters. My own first pass reported `published_at` as having a single
  writer for exactly that reason. The `docs/108` lesson again: a grep proves
  text, not semantics.

  ⚠️ **And an injection run needs a verified clean restore between
  injections.** `docs/120` §11.1: the first run's backup set omitted one file,
  so one injection persisted and seven later rows were measured against a
  polluted tree while printing PASS. The tell was a non-zero failure count
  after the final restore.

- **Refusing a campaign at review is `suspend`, never `cancel`.** Added
  2026-10-27, see `docs/120` §5. `under_review` is not in `CANCELLABLE` and not
  in `canCancel`, because cancelling notifies **nobody** (there is no
  organiser-facing call in the route, and the donor refund mails short-circuit
  when a campaign has no donations, which an unpublished one never does), is
  **terminal** (`ALLOWED_TRANSITIONS.cancelled` is empty and nothing resumes
  it), and `cancelled` is publicly viewable - so it would give a never-reviewed
  appeal about a named real person a permanent public page. This enforces
  `docs/93`'s decision rather than making a new one.

  ⚠️ **The Cancel button had the `docs/93` defect in the adjacent statement.**
  It sent `governanceReason || 'policy_violation'` into
  `z.enum(CANCELLATION_REASONS)`, which does not contain `policy_violation`, and
  the dialog's only input was free text - so the default 400'd and so did every
  sentence a human typed. **Cancel had never worked.** The comment directly
  above those lines is `docs/93`'s own record of fixing that class on the
  Suspend line; the fix did not sweep one statement down. The dialog now builds
  a native `<select>` from `CANCELLATION_REASONS` itself.

- **An admin surface that links to `/campaigns/<slug>` needs the same guard as
  every other surface.** Added 2026-10-27, see `docs/120` §11.3. `docs/118`'s
  rule was swept over the public UI and over notifications and **not** over
  `src/components/admin/`, where six sites built the link by hand.
  `CampaignDetail`, `GovernancePanel` and `VerificationQueue` now use
  `publicCampaignPath` - every campaign in the verification queue is
  `under_review`, so that link was a 404 on every row. Found in a browser:
  Next **prefetches** the link, so it surfaced as an unexplained console 404
  during the review walk. ⛔ Three more (`AdminDashboard`, `UserDetail`,
  `admin/screening`) are reported and unfixed in `docs/120` §12 - their row
  shapes carry no status, so guarding them means changing the queries too.

- **A collaborator must be able to REACH what they were granted, and see
  nothing else.** Added 2026-10-27, see `docs/117`. `/dashboard/campaigns`
  lists campaigns a person created OR helps with, via `listMyCampaigns` from
  `src/lib/dashboard/my-campaigns.server.ts`; the three campaign screens admit
  a collaborator by capability. Before this the API admitted them and no
  screen did, so accepting an invitation landed on "You haven't created any
  campaigns yet".

  ⛔ **The hiding is the load-bearing half.** A helper must not see the team
  panel, the verification link, "Where the money goes", the organiser journey
  prompt or the donors list - `invite_collaborator`, `upload_identity` and
  `change_payout_account` are in `NEVER_DELEGATED` and those routes answer
  403. A control that can only fail is worse than no control.
  `collaborator-screens.test.ts` brace-matches each gate and fails the build
  if a section escapes one.

  ⚠️ **Viewing is MEMBERSHIP, not a capability.** The detail page calls
  `resolveCampaignRole`, never `canCollaborate` - every entry in the
  `DELEGATING` map PERFORMS the capability it names, and a view-only page
  there would read as though rendering were a delegated power.

  ⛔ **A query that must name a money column does not belong in
  `src/lib/collaborators/`.** That directory is sealed by
  `collaborator-boundary.test.ts`; this module needed `raisedAmount` for a
  dashboard row, so it lives under `src/lib/dashboard/` instead. The
  allowlist was not widened, and must not be.

  ⚠️ Use `exists`, not a `leftJoin`, to fold membership into the list: the
  partial unique index is per `(campaign_id, invited_email)`, so one person
  who accepted two invitations to one campaign holds two live rows and a join
  lists it twice.

- **A scheduled job that decides to do nothing says so in `audit_logs`.**
  Added 2026-10-27, see `docs/123`. The cron Worker logs the HTTP status of
  each call and **deliberately never reads the response body** (`docs/66`,
  the 10 ms CPU ceiling), so `200 { ok: true, skipped: true }` is
  indistinguishable from a run that did the work. `blog-generate` returned
  exactly that for nine days: [VERIFIED] `blog_posts` has **0 rows ever**,
  `blog_pipeline_completed` has **never been written**, 28 topics sit
  `pending`, and `/blog` serves "No posts published yet" with 0 sitemap and
  0 feed entries.

  ⚠️ **The cause is [INFERRED], and that is the point.** All three ways that
  route could do nothing - flag off, lock held, pipeline threw - wrote
  nothing, so they could not be told apart in the database and the diagnosis
  had to be made by elimination. Two of them now leave a row
  (`blog_pipeline_skipped` warning, `blog_pipeline_failed` error); the lock
  skip is left alone, because it goes through the shared `lockSkipPayload`
  and is transient contention, not a configuration decision.
  `src/app/api/v1/cron/scheduled-skips-are-recorded.test.ts` derives the job
  list from **`CRON_JOBS`**, which is what applies it to a job added
  tomorrow and what correctly exempts the unscheduled `simulate-donations`.

  ⛔ Its block finder must **walk out of object literals** - a `skipped:
  true` is always a property, so the nearest brace pair is never the branch -
  and must stop at the **first** statement block, because the handler body
  audits on its success path and a rule that reaches it passes against
  anything. ⚠️ And do not assert `auditLogs` over a whole file: that was my
  own control, and an injection removing the refusal row left it green.

- **`autoPublish` governs every path in the blog pipeline, not just the
  insert.** Added 2026-10-27, see `docs/123` §3. Step 8 inserts a post
  `published: autoPublish && seoScore >= 70`, so with `BLOG_AUTO_PUBLISH`
  unset a machine-written article waits for a person - the `docs/78`/
  `docs/79` shape for content. ⛔ Step 9 then swept
  `published = false AND source = 'ai_generated' AND seo_score >= 70` and
  published five of them in the SAME run, gated only by `canPublishNow`,
  which is purely a cadence check (weekly cap 7, category cap 3, one-day gap)
  and reads the flag nowhere. Its comment says these are drafts "deferred by
  cadence limits", but the predicate cannot tell one of those from a draft
  nobody has read.

  ⚠️ **`.env.example` ships `BLOG_AUTO_PUBLISH=false`, so the documented
  configuration was the vulnerable one**, and it was latent only because
  `BLOG_PIPELINE_ENABLED` kept the route from running. Step 9 now returns
  early when the flag is off, and nothing legitimate is lost: a
  cadence-deferred draft only exists because a run with the flag ON made it.
  `src/lib/blog/draft-promotion.integration.test.ts` executes BOTH
  directions against a real Postgres - deleting step 9 would otherwise
  satisfy the rule. ⚠️ No model is called: step 7 returns early on an empty
  queue, but a topic BELOW `minPriorityScore` is `continue`d past generation
  and still reaches step 9.

- **Mail is rendered by the shell, or the sender is allowlisted with a
  reason.** Added 2026-10-27, see `docs/123` §4. `EMAIL_SOURCE_FILES` in
  `src/lib/email-readability.ts` is a **hand-written list of two files**, and
  it is the input to BOTH email sweeps - the plain-language budget and the
  dark-mode contrast ratchet - so a template written inline in a route
  handler is measured by nothing. `docs/74` found two that way; the
  newsletter welcome was the third, a bare `text:` body telling four real
  subscribers they would get "updates about campaigns making a real
  difference in people's lives" on a platform with zero blog posts and zero
  newsletters sent.

  `src/lib/mail-senders.ratchet.test.ts` **discovers** every
  `resend.emails.send` / `resend.batch.send` call site from disk and requires
  each to reach `renderEmail` or to carry a written reason. ⛔ Adding a path
  to that allowlist exempts the body from both sweeps - prefer moving the
  copy into `src/lib/email-templates.ts`, which costs nothing. Extending
  `EMAIL_SOURCE_FILES` instead is not the fix: the list is the defect.

  ⚠️ A welcome/confirmation is **transactional**, not `commercial: true`.
  The shell omits the CAN-SPAM postal block when `MAILING_POSTAL_ADDRESS` is
  unset and leaves refusing to the caller - and it IS unset - so marking it
  commercial would send it without the address anyway, while refusing to
  send it withholds the only unsubscribe link and `List-Unsubscribe` header
  the subscriber will ever get. Keep the copy to the confirmation so the
  classification is true.

- **Removing a person anonymises the `users` row; it never deletes it.** Added
  2026-10-27, see `docs/124`. Use **`anonymiseAccount`** from
  `src/lib/account-erasure.ts` - both delete routes call it, inside the
  caller's transaction, and the caller writes its own audit row.

  ⛔ **Do not reinstate `delete(users)`.** [VERIFIED from the live schema] 36
  foreign keys reference `users.id` and **31 are `NO ACTION`**, so a delete
  raises a violation for anyone holding a reference the transaction did not
  happen to name - which was 3 of 9 real users, each by a different column.
  Keeping the row is what makes erasure unable to fail. It is erasure of the
  **person**, not of the **record**: a withdrawal still says who requested it,
  it just no longer says who that was.

  ⛔ **`badges` and `preferences` are `NOT NULL`** (`schema.ts:389-390`). The
  admin path set both to `null`, so its UPDATE threw and that branch had never
  worked. They are reset to their defaults (`[]`, `{}`), not nulled.

  ⚠️ **A mock cannot raise a foreign-key or NOT NULL violation.** Both defects
  lived under a green route test that mocks drizzle at the table-identity
  level. Erasure behaviour is executed for real in
  `src/lib/account-erasure.integration.test.ts`; keep it there.

  ⚠️ **Adding a personal column to `users` fails the build** until it is
  either in `USER_PII_SCRUB` or in that test's written "kept on purpose" set.
  The old scrub predated `phone_e164`, `sms_consent_at` and
  `stripe_connect_account_id` and silently never covered them - a hand-written
  list is only as good as whoever remembered to extend it (`docs/119`).

  ⛔ **An administrator may not erase themselves** through `/api/v1/users/me`.
  A foreign-key violation used to stop it by accident; scrubbing an admin
  takes the attribution on settings, vouches and verification reviews with it,
  and there is one admin.

- **Every money figure in an outgoing email names its own currency, and no
  helper defaults one.** Added 2026-10-27, see `docs/125`.
  `formatCents(cents, currency = 'USD')` in `src/lib/email-templates.ts`
  carried a default that **twelve call sites took**, so seven templates stated
  money in dollars whatever currency it was raised in. A defaulted parameter
  is **invisible at the call site** - `formatCents(p.amount)` reads exactly
  like a correct call - which is why `docs/114`, `docs/115` and `docs/121`
  each swept currency rendering and each missed it.

  ⛔ The worst was not the default: `notifyCampaignStatusChange` had **no
  currency field at all**, and both admin callers selected
  `{ slug, goalAmount }` without the column - so the "your campaign reached
  its goal" email, sent to EVERY donor, rendered a KES 50,000 goal as
  **$50,000.00**. Measured by executing the template.

  ⚠️ **A suggested campaign renders in ITS currency, not the reader's.**
  `campaignCancelledRefundEmail` lists other people's campaigns; they need not
  share the reader's currency, so `findSimilarCampaigns` carries each one's.
  The bulk-refund path uses the CAMPAIGN's currency, which is every donation's
  too (the composite FK, `docs/92`), and the two withdrawal emails derive from
  `PLATFORM_PAYOUT_CURRENCY` rather than a `'USD'` literal, so they follow the
  rail if it changes (`docs/121` §4).

  Four rules in `src/components/ui/money-currency.ratchet.test.ts`: no
  one-argument `formatCents`, no defaulted currency, no `currency?` on a
  template, and **no currency literal in `notifications.ts`**.
  ⚠️ That fourth rule exists because Gate 4 beat the first three: injecting
  `currency: 'USD'` at the call site passed all 41 tests. A shape rule cannot
  see a wrong literal; the dispatcher never knows a currency of its own, so a
  literal there is wrong by construction.

  ⚠️ **`Intl` puts a NON-BREAKING space (U+00A0) after a multi-character
  symbol**, so `toContain('Ksh 50.00')` with an ordinary space never matches -
  while the `$` assertions pass, because `$1,000.00` has no space. Normalise
  before asserting on formatted money.

- **The failed-login lockout lives in `src/lib/auth-lockout.ts`, and its
  counter is incremented by the DATABASE.** Added 2026-10-28, see `docs/126`.
  `recordFailedAttempt` used to SELECT the count and then write `count + 1`
  across an `await`, so concurrent failed sign-ins all read N and all wrote
  N+1 and every increment but one was lost. Measured: **5 concurrent attempts
  recorded 2** against a threshold of 5, 10 recorded 1, 20 recorded 1 - the
  control got weaker the harder it was attacked.

  ⛔ **The window decision belongs in the SQL `CASE`, not in TypeScript.**
  That is the root cause, not a style point: a branch and the write that acts
  on it have to be one statement. In an UPDATE's SET list every right-hand
  column reference reads the row's PRE-UPDATE value, so both arms see the same
  window start and cannot disagree.

  ⚠️ **The `auth` rate-limit tier does not subsume this.** It is
  `slidingWindow(10, '60 s')` per IP - ABOVE `LOCKOUT_THRESHOLD` of 5 - so the
  lockout is the binding control, and the limiter is keyed per IP so more
  addresses multiply it. Do not weaken the lockout on the belief that the
  limiter covers it.

  ⛔ **Do not move these helpers back into `auth.ts`.** That file imports
  NextAuth, which imports `next/server`, which the node-environment
  integration suite cannot load - so nothing there can execute SQL, and a
  lost-update survived in a file carrying 47 unit tests. `docs/107` moved a
  query for the same reason. `auth.enumeration.test.ts` reads the owning file
  as TEXT, so it reads `auth-lockout.ts` now.

  ⚠️ There is an unrelated `recordFailedAttempt` in
  `admin/settings/verify-security/route.ts` - in-memory, admin step-up, same
  name, different thing.

- **A password-reset email is bounded per ADDRESS, not per IP.** Added
  2026-10-28, see `docs/127`. `POST /api/v1/auth/forgot-password` mails an
  address taken from an anonymous body and **deletes the live reset token**
  before minting a new one, so its cost lands on a mailbox and on the one
  shared Resend quota - neither of which is keyed by who asked. Claim the send
  with **`claimResetSend`** from `src/lib/password-reset-tokens.ts` before
  anything else in that route.

  ⛔ **The `auth` tier does not cover this.** It is
  `slidingWindow(10, '60 s')` per IP - [VERIFIED live: POSTs 1-10 answered
  400, 11-13 answered 429] - so one stranger who knew an address could put ten
  emails a minute into that inbox and kill the recovery link roughly every six
  seconds. [VERIFIED against a real Postgres: a second request takes
  `token_one_valid` from `t` to `f`.] ⚠️ It is a **race, not a permanent
  lockout** - each request mails a fresh valid link to the victim's own inbox -
  but it composes with the per-email account lockout (`docs/126` §7).
  `phone-verification.ts:145` already made this argument for SMS, and
  `docs/85` states the general form: an IP limit does not protect a resource
  keyed by something else.

  ⛔ **The claim is ONE statement** (`ON CONFLICT DO UPDATE … WHERE expires <=
  now RETURNING`). Concurrency is not an accident on this endpoint, it is the
  attack, and a read-then-write is the exact shape `docs/126` measured losing
  increments on the login lockout.

  ⚠️ **It is claimed BEFORE the account lookup**, so all three `docs/74`
  outcome branches share one decision; a cooldown applied only where a token
  is minted would leave every non-account address unprotected and make the
  difference observable. The HTTP response is byte for byte identical either
  way, so `docs/32`'s oracle stays closed, and `docs/74`'s property survives -
  a send inside the last minute is exactly what suppresses the next one.

  ⛔ **Do NOT reuse it on `POST /api/auth/register` without solving the timing
  first.** That route has the same hazard and is reported, not fixed
  (`docs/127` §6). Throttling only its duplicate branch makes the second
  request for an existing address skip a Resend round trip the same request
  for a fresh address still makes - the oracle `notifications.ts:250` names
  ("keep the call shape identical ... so response time does not encode the
  outcome") and `docs/32`/`docs/39` closed. Throttling both branches withholds
  the welcome email the screen tells a new user to look for.

- **The password policy is ONE definition, and a screen never restates it.**
  Added 2026-12-03, see `docs/186`. `PASSWORD_MIN_LENGTH` (**6**, owner decision,
  down from 10), `passwordSchema` and `PASSWORD_RULES` all live in
  `src/lib/validators/user.ts`; a form imports them.

  ⛔ **A password form must not declare its own password schema.**
  `src/app/register/page.tsx` had its own `const registerSchema` carrying its own
  `.min(10)` and never imported `passwordSchema`, while
  `api/auth/register/route.ts` parses the shared one — two schemas under one
  name, two independent policies. So lowering the floor in the validator made the
  API accept a six-character password while the screen went on refusing it and
  **the request was never sent**. A form may keep its own schema for fields that
  genuinely differ (this one still does, for `name` and `email`); the password
  field is `passwordSchema`.

  ⛔ **The on-screen checklist is not a second copy of the policy either.** Both
  password screens hand-wrote `{ label: 'At least 10 characters', test: (v) =>
  v.length >= 10 }`, so a checklist could mark a rule unmet for a password the
  schema accepts. `password-policy.test.ts` runs the checklist and the schema
  against one corpus and requires them to agree — EXECUTED, because a text rule
  cannot see which way a comparison points (`docs/162` §5.1) — and DISCOVERS the
  consumer screens from disk, so a third one is covered the day it is written.

  ⚠️ **`.min(1, 'Password is required')` is a presence check, not a floor**, and
  the sweep permits it forever: `loginSchema` and `src/app/login/page.tsx` both
  need it. Anything above 1 outside the validator is a second policy.

  ⚠️ **Length is not the only control, and that matters more at 6.**
  `checkPwnedPassword` (HaveIBeenPwned) runs on both set-password routes after
  validation and before hashing, so a short breached password is still refused —
  but it **fails open** on timeout by deliberate decision
  (`src/lib/password.ts:84-87`). Do not remove it, and do not describe it as a
  guarantee.

  ⚠️ **The checklist has no maximum row, so the MESSAGE is the only feedback
  above 128 characters** (`docs/186` §5). Do not remove the `errors.password`
  paragraph on either password screen: the register page had none, and pointing
  it at the shared schema brought `.max()` with it, which turned a server-side
  message into a **silent client-side block** with every rule green — a
  regression this change introduced and then fixed. A test drives it.

- **A page carries the words its own job needs and no more.** Added 2026-12-04,
  owner decision, see `docs/187`. On a form that is the heading, the fields, the
  submit and the way out — not a pitch. `/register` measured **81 → 33 words**
  and its first input came back above the fold.

  ⛔ **An auth screen renders no `<ul>`/`<li>`.**
  `src/app/auth-screens-are-forms.test.ts` discovers the screens from disk
  (`/register` plus everything under `/login`) and forbids list markup, with an
  anti-vacuity rule that the signup form still collects name, email and password
  and still submits — **deleting the form satisfies the first rule perfectly**.

  ⚠️ **Three things are not cuttable under this, and "avoid text" could be
  misread to delete them**: live validation feedback (the password checklist is
  the only weak-password feedback that screen has, `docs/186` §5), a disclosure
  a donor is owed (`docs/119` §9.1), and the way out of the page.

  ⛔ **No surface may claim it never shares your email.** `/privacy:154`
  discloses **Resend** as a recipient and `/privacy:12` qualifies its own claim
  with *"for profit"*; the signup page dropped the qualifier and promised more
  than the policy. The rule carries a premise test on `/privacy`, so if that
  disclosure changes it is re-decided rather than left standing for a reason
  that expired.

  ⚠️ **If a guard goes red here, read it before changing it.**
  `account-promises.test.ts` pinned the removed bullets *on purpose* — its two
  rules are absence rules and an empty page satisfies them. That control was
  amended, not deleted: it now requires the page to still be a signup form,
  which also catches a case the old one could not — a page that keeps its pitch
  and loses its form.

- **A screen that sells an account may not name a feature the product lacks.**
  Added 2026-10-28, see `docs/127`. `/login` said *"…track your donations and
  saved campaigns"* when the words **"saved campaign" appeared in exactly one
  place in the whole codebase** - that sentence. `/register` offered *"Ask for
  your money back without digging out a receipt"* while `/refund-policy` asks
  the donor for the donation date, campaign name, amount and an explanation,
  and every refund route is under `/api/v1/admin/`.

  `src/app/account-promises.test.ts` sweeps `src/app/login` and
  `src/app/register` and **derives both ends**: a saved-campaigns claim
  requires storage in `schema.ts`, a refund promise requires a donor-facing
  refund route discovered from disk. Build either feature and the rule passes
  on its own. ⛔ Its surface set stops at screens that SELL an account - the
  first version also swept `src/components/user/` and fired on a notification
  toggle's label, where naming refunds is factual. The rule was narrowed on
  that boundary rather than given an allowlist entry (`docs/121` §3).

- **Erasing a person deletes their password-reset rows.**
  `verification_tokens.identifier` stores the address as **plaintext**
  (`reset:<email>`, `reset-cooldown:<email>`), the table has no foreign key to
  `users`, and nothing else ever deletes those rows -  so they outlived the
  person until `docs/127`. `anonymiseAccount` asks
  **`resetTokenIdentifiersFor`** for the identifiers, from the module that
  writes them, and matches them **exactly**: `%` and `_` are legal in the
  local part of an address, so a `LIKE` built from one reaches other people's
  rows. A control test asserts a bystander's rows survive.

- **A breadcrumb is a link, so it is BUILT, not assembled from the pathname.**
  Added 2026-10-28, see `docs/128`. `Breadcrumbs.tsx` created an href for every
  path segment and rendered each as a `<Link>` with nothing checking the target
  resolved. Four of them were 404s, and one was **public and indexable**:
  [VERIFIED live] `/campaigns/category` answers 404 while
  `/campaigns/category/medical` answers 200, carried
  `href="/campaigns/category"`, and advertised that URL in its
  `BreadcrumbList` JSON-LD as a navigable ancestor - on **23 category URLs in
  the production sitemap**. This is `docs/118`'s rule one level up: that sweep
  covered the UI and then notifications, and nobody swept the component that
  assembles a link out of a pathname.

  Check with **`isNavigablePath`** from `src/lib/navigable-routes.ts`. A crumb
  with no page renders as plain text and is omitted from the JSON-LD, because
  such an item is a claim that the URL is a navigable ancestor.

  ⛔ **`UNSERVED_PREFIXES` is checked BEFORE `ROUTE_PATTERNS`, and that order
  is the fix.** Asking only "does a route exist here" answers **true** for
  `/campaigns/category`: `/campaigns/[slug]` yields the pattern
  `/campaigns/*`, and a wildcard matches the literal segment `category`. A
  Next route really does resolve; `getCampaign('category')` then finds nothing
  and calls `notFound()`. `category` and `updates` are routing NAMESPACES -
  literal directories in the route tree - so a wildcard matching one is a
  coincidence of shape, not evidence anything is served.

  ⚠️ `navigable-routes.ratchet.test.ts` derives BOTH lists from `src/app/` and
  fails the build on drift, so adding or deleting a route needs no edit here.
  Its own first version computed the unserved set by calling
  `isNavigablePath` - the list validating itself, a check that could not fail.

- **⚠️ Playwright's `isMobile: true` can HIDE a horizontal overflow.** Added
  2026-10-28, see `docs/128` §5. At a 390px viewport Chromium widens the
  layout viewport to fit the content instead of scrolling, so
  `window.scrollTo(9999, 0)` lands at 0 and the page reads as fine; at the
  same width with `isMobile: false` it slides sideways and cuts off the left
  edge. Measure with `documentElement.scrollWidth > clientWidth`, which
  catches it in both modes, and never conclude "no overflow" from a scroll
  test alone. ⚠️ And `getBoundingClientRect()` ignores clipping, so a naive
  scan for elements past the viewport blames the table inside its own
  `overflow-x-auto` scroller - exclude anything with a clipping ancestor.

- **An E2E test that needs a single-use fixture mints its own.** Added
  2026-10-28, see `docs/131` §5.5. `playwright.config.ts` is `fullyParallel`
  with **two Chromium projects behind one `globalSetup`**, so both run against
  **one seeded database** - and `seed-data.ts` seeds exactly ONE live
  collaborator invitation. Three tests shared it, one of them accepted it, and
  the other two then rendered the *"invitation cannot be used"* screen on
  whichever project ran second. Use **`createE2EInvite`**; the fixture's own
  comment already said so (*"Each test that accepts therefore mints its own"*)
  and the accepting test was the one that did not.

  ⛔ **And do not assert a global when you mean a specific row.** The same
  test checked *"a GET must not mutate"* with
  `getByText('Helping')).toHaveCount(0)` - a claim about the **whole helper
  account**, false the moment any sibling accepts anything, and silent about
  the invitation actually under test. Ask the row: `isInviteAccepted(token)`.
  Its two call sites expect opposite answers, so a broken helper fails one.

  ⚠️ A test can pass for the wrong reason on the second project: with the
  invitation already used, the double-accept loop did nothing and its
  `toHaveCount(1)` succeeded only on the membership the FIRST project left
  behind (`docs/104`'s class). Running one project alone is the cheap
  falsifier for any cross-project fixture suspicion.

- **An admin page in an `adminOnly` nav group must gate itself; a page in an
  open group must serve an editor.** Added 2026-10-28, see `docs/132`.
  `src/app/admin/layout.tsx:30` admits **`editor`** as well as `admin`, and
  only one of the 35 admin pages calls `requireRole` of its own - so the
  sidebar's `adminOnly` flags were the only statement of policy and nothing
  made the pages obey them.

  ⛔ **Hiding a link is not access control.** `Trust & Verification` and
  `Operations` are `adminOnly`, so an editor never saw those links - and the
  pages had no gate, so the URLs were served to them. Use the established
  pattern: `const session = await auth(); if (session?.user?.role !== 'admin')
  redirect('/admin');`

  ⛔ **And a group whose pages all refuse a non-admin must say `adminOnly`**,
  or it offers three links that bounce (`docs/119`'s rule, admin side).
  `src/components/admin/admin-nav-role.ratchet.test.ts` derives BOTH ends from
  source and fails the build either way.

  ⚠️ `requireRole(['admin', 'editor'])` is **not** an admin gate, and a rule
  that greps `requireRole` will call it one. ⚠️ Adding `auth()` costs a query -
  check `src/db/pool-fanout.ratchet.test.ts` (`docs/87` caps an entry point at
  three).

- **A prop that decides what a role may see must be READ, and the data must
  not be SENT.** Added 2026-10-28, see `docs/132` §4.1. `AdminDashboard`
  declared `isAdmin: boolean` and destructured only `{ stats }` - one
  occurrence of the name in the file - so an editor saw donor NAMES against
  gift AMOUNTS on their landing screen.

  ⛔ Hiding the section in JSX is only half the fix and cannot be the whole of
  it: that component is `'use client'`, so anything in `stats` is serialized
  into the RSC payload whether or not it renders. **The page narrows the
  object; the component then also hides the section** so an empty table does
  not imply "no donations". Same shape as `docs/119`'s `hasCampaigns`,
  computed and discarded as `_hasCampaigns`.

- **An admin control's own predicate carries the role, and the page narrows
  what it sends.** Added 2026-10-28, see `docs/133`. `/admin/campaigns` and
  `/admin/campaigns/[id]` are deliberately open to an **editor** — they are the
  only door to the campaign whose updates
  `POST /api/v1/admin/campaigns/[campaignId]/updates` admits them to post
  (`.../messages/[messageId]/moderate` too, which has no UI at all) — and they
  offered that editor **twelve controls answering 403**, among them "Approve
  and publish", "Suspend" and "Delete". `CampaignDetail` and `CampaignsList`
  now take a **required** `isAdmin`, and the role goes **inside** each `can*`
  predicate: *"will the route behind this button accept this viewer in this
  state?"* is one question, and splitting the status half from the role half is
  how a screen comes to render a control its route refuses.

  ⛔ **`Add Update` and `View Details` must stay ungated** — they are what an
  editor is there for, and `campaign-controls-role.ratchet.test.ts` asserts it,
  because without those controls deleting every button would satisfy the rule.
  Its first rule **derives every campaign route's `requireRole` list from
  disk**, so widening one fails the build instead of leaving a stale guard on a
  route that would now serve them.

  ⚠️ **"Every route this button calls requires admin" is not "every route in
  this area requires admin."** Six route files chosen by the buttons all said
  `['admin']`, which is what nearly led to gating these pages and making an
  `['editor','admin']` route unexercisable (`docs/76`, `docs/77`, `docs/81`).
  Ask the directory, not the screen.

  ⛔ **Gating in JSX is half the fix.** The page removes `donorName`,
  `donorEmail` and `donorLocation` for a non-admin and does **not run** the
  vouch queries: `CampaignDetail` is `'use client'`, so a query whose rows are
  passed down is in the RSC payload (`docs/132` §4.1). An empty donor cell also
  reads as *Anonymous*, so a non-admin is told "Admins only" instead.

  ⚠️ `NavItem` has its own optional `adminOnly`, because the **group** flag
  cannot say *"hide New Campaign, keep Campaigns"*. And `role !== 'admin'`
  alone is not a refusal: `/admin/blog/[id]/edit` reads
  `role !== 'admin' && role !== 'editor'`, which admits one.

- **An admin component that calls an admin-only route must know the viewer's
  role — and this is now enforced by a SWEEP, not per-screen assertions.**
  Added 2026-10-28, see `docs/134`. Three instances of one rule (`docs/119`
  organiser side, `docs/133` campaigns, `docs/134` content) is a sweep —
  `docs/110` §9.2. `src/components/admin/admin-control-role.ratchet.test.ts`
  resolves every `fetch` in `src/components/admin/` to its route file, reads
  that handler's own `requireRole`, and flags any admin-only caller whose
  render site neither gates out editors nor wraps it in `isAdmin &&`.

  ⛔ **There are TWO valid protections and the rule accepts either**: a
  required `isAdmin` prop, or **not rendering the component at all** — which
  is what `/admin/campaigns/[id]` does for `<CampaignVouches>`. Not rendering
  beats passing a flag down, because the data never reaches the payload.

  ⚠️ **Put the role INSIDE the control's existing condition**
  (`{isAdmin && actions.includes('delete') && …}`), not beside it: "will this
  route accept this viewer for this row" is one question.

  ⚠️ **A probe that reads `innerText` cannot see this UI's destructive
  controls.** Both Delete buttons are `<Button>`s whose only child is a
  `<TrashIcon>`, named by `aria-label` — so an `innerText` sweep silently
  reports "no Delete" for *every* role and looks like a pass. Read the
  accessible name, and **always pair an "absent for X" measurement with the
  same one taken as an admin**: that control is what caught it.

- **The schedule an operator is shown is derived from the one that runs, and a
  settings screen may not claim more than the system does.** Added 2026-10-28,
  see `docs/138`. `/admin/settings` hardcoded its own list of seven cron jobs —
  a **third** list, matching neither `CRON_JOBS` (twelve, and the only one
  bundled into the Worker) nor `vercel.json` (nine, and inert on Fly since
  `docs/65`). Render the rows with **`cronScheduleRows()`** from
  `src/lib/cron-schedule-display.ts`.

  ⛔ One of those seven rows was **`Process Donations`**, in neither other list
  and matching no route on disk. `PipelineMonitor.tsx:605` maps
  `cron.simulate_donations` to that exact label — so the one job this project
  deliberately does **not** schedule (`docs/33`, `docs/41`, `docs/66`; verified
  inert four ways by `docs/136`) was shown to the operator with a hardcoded,
  unconditional **`Active`** badge.

  ⛔ **Do not make that badge a liveness badge from `audit_logs`.** `docs/136`
  §10 measured that signal per job and it is wrong for the two that run most
  often: `update-phases` wrote 22 rows against 288 dispatches because it audits
  only when it changed something, and `screen-documents` writes nothing when
  idle. `Scheduled` is true by construction. Liveness is in the Worker's own
  observability log (`docs/136` §4.1).

  ⚠️ The helper is a **separate module** from `cron-schedule.ts` on purpose:
  that file is bundled into the Worker, which runs under a 10 ms CPU ceiling.

  ⛔ And a key saved through "Environment Configuration" is **not in use**:
  `resolveEnvVar` is its only reader and its only call site is the GET that
  draws that screen, while `stripe.ts` and `resend.ts` read `process.env`
  directly. The badge says `Saved · not in use` for that reason. Wiring the
  consumers is an owner decision (it puts a money path's credential behind a
  database read); the test's rule 1 auto-relaxes the moment one is wired, so it
  cannot block that.

  ⚠️ A `/* */` comment **cannot contain a cron cadence with a slash-star** — the
  `*/` ends the comment early. `cron-schedule.ts` records this about itself and
  it still cost two build failures here. ⚠️ And the failure arrives as an
  esbuild transform error, so vitest collects nothing and prints `Tests  no
  tests` with **no `×` line** — which an injection harness counting `×` reads as
  zero failures (`docs/124` §5.1).

- **A constant shared across the server/client boundary lives in a plain
  module.** Added 2026-10-28, see `docs/139` §7. A server component that
  imports a plain VALUE out of a `'use client'` module receives a
  client-reference proxy, not the object - so the admin impact-update page's
  `STATUS_LABEL.submitted` was `undefined` and its tile rendered with **no
  label**. ⚠️ Nothing in the toolchain says so: `tsc` sees a valid
  `Record<string, string>`, the build succeeds, and there is no console error.
  Components import fine; values do not. Put the constant in a module neither
  side owns (here `src/lib/impact-update-labels.ts`).

  ⚠️ The controlled comparison that identified it is the transferable part:
  the SAME constant rendered correctly inside the client component and blank
  in the server page, in one response.

- **An audit event type is a literal, never assembled from a variable.**
  Added 2026-10-28, see `docs/139` §6.1. The impact-update review route wrote
  `` eventType: `impact_update.${action}d` ``, which for `action: 'reject'`
  emitted **`impact_update.rejectd`** - caught by pressing the button and
  reading the row, after lint, typecheck and the whole unit suite passed over
  the line. ⛔ It is also the exact case `docs/137` §5 recorded as the one
  thing its event-type sweep could not see: *"an event type assembled from a
  variable yields nothing. No such site is known, and none was searched
  for."* A constructed type is invisible to that sweep AND hides its own
  spelling.

- **The impact-update loop notifies at both ends, and a refusal carries a
  reason.** Added 2026-10-28, see `docs/139`. Submitting tells an admin
  (`notifyAdminImpactUpdateSubmitted`, skipping the submitter per `docs/93`);
  approving or refusing tells the organiser. ⛔ `notes` is REQUIRED on a
  reject, at both ends (`docs/109`) - the route answers 400 and the button is
  disabled - because the organiser is emailed the admin's own words, and an
  empty reason renders *"What they said:"* and nothing.

  ⛔ Those two emails go through `src/lib/email-templates.ts`, never an inline
  `html:` literal. `createAndEmail` hands a caller's `html` straight to
  `resend.emails.send`, so an inline body is outside `renderEmail` and
  therefore outside BOTH email sweeps (`docs/123` §4). They were the only 2 of
  40 notification functions that did it. `reviewerNotes` is an admin's typed
  words going into markup, so it is escaped - the `docs/93` hazard.

- **A wired notification may not promise a clock we do not run.** Added
  2026-10-28, see `docs/140` PART A. `src/lib/notification-promises.test.ts`
  derives which `notify*` have a caller anywhere in `src/` and what their
  templates say, and fails the build if a WIRED one renders *"N days left"*,
  *"N days remaining"*, *"send the money back"*, *"return funds to donors"* or
  *"extend deadlines"*. [VERIFIED three ways, twice now] no mechanism returns
  money on a clock: every refund call site is an admin route, and the only two
  crons mentioning refunds are the comment recording this finding and
  `reconcile`'s `refunded = false` reads.

  ⛔ **It does not forbid dates.** `infoRequestCampaignerEmail` is wired and
  renders an admin's OWN TYPED date as "Send it by" - a person asking, not an
  automated threat - and does not match. ⛔ **And its control does not pin the
  two offending templates**, because that would make FIXING their copy fail
  the build; the control proves the matcher works against synthetic samples.
  The rule auto-relaxes in both directions: fix the copy, or leave the
  function dead.

  ⚠️ It checks the INLINE copy in `notifications.ts` too, and that half is
  load-bearing: `:1702` puts the same countdown in the in-app message, so a
  template-only rule would let it through.

  ⚠️ `src/lib/email-adaptive.ts` is an entirely unreachable module - one
  importer, every importing function dead. Wiring any of it is a product call
  (`docs/110` §7: *"a cron is what turns dormant bad copy into mail somebody
  receives"*), and it is additionally gated by `MAILING_POSTAL_ADDRESS` being
  unset and no template declaring `commercial: true` (`docs/135`).

- **The homepage promotes categories that have campaigns, and the sitemap
  advertises all 23.** Added 2026-10-29, see `docs/144`. Build the grid with
  **`selectShowcaseCategories`** from `src/lib/homepage-categories.ts`;
  `CategoryShowcase` takes the result as a **required** prop and renders
  `null` when it is empty. `CategoryShowcase.tsx:77` is the **only** site in
  the repo that links `/campaigns/category/*`, so the hand-curated
  `TOP_CATEGORIES` it used to hold was the entire crawler-visible internal
  link graph for 23 URLs — and it had drifted: `military` (3 campaigns, tied
  for the most on the platform) was linked from nowhere while `family` and
  `education`, both empty, occupied grid slots.

  ⛔ **`CATEGORY_CARDS` is a `Record` over `CampaignCategory`, not an array.**
  That is what makes `tsc` enumerate all 23, so a 24th category fails the
  build until somebody decides what its card looks like. An array with a
  lookup compiles with a hole in it, which is how `military` went missing.

  ⛔ **Cache the TALLY, not the cards.** `getHomepageData` is wrapped in
  `unstable_cache`, which serializes what it returns, and a
  `ShowcaseCategory` carries an icon **component**. `selectShowcaseCategories`
  is pure and runs per render.

  ⚠️ The count requires **`published_at IS NOT NULL`** while the category page
  filters on status alone. Deliberate, and the safe direction: the count is a
  subset of what that page lists, so the grid can under-promote but can never
  put a card in front of a visitor whose page is then empty (`docs/131`).

  ⛔ **`MAX_SHOWCASE_CARDS` stays 8.** `docs/60` measured this grid at eight
  cards; raising it re-opens that measurement rather than merely showing more.

  ⚠️ **REVERSED 2026-11-03 by owner decision (`docs/169` §5).** This entry
  used to end *"and ⛔ do not drop the empty categories from the sitemap —
  promotion and advertisement are separate decisions, `generateStaticParams`
  builds all 23, and a test pins it because deleting them is the obvious
  tidy-up."* The empty ones are now dropped, after Search Console measured
  17 of 23 category pages holding nothing (⛔ the "60 URLs known and zero
  indexed" figure originally cited here was a misreading — **26 are
  indexed**, `docs/173`). See the sitemap convention below. The grid half of this entry is
  unchanged, and `generateStaticParams` still builds all 23 pages.

- **A listing's "more" control is a LINK, and `page` is not a filter.** Added
  2026-10-29, see `docs/145`. `/campaigns` read no `page` param and its query
  had `.limit(PAGE_SIZE + 1)` with **no `.offset()`**, so `?page=1`, `?page=2`
  and `?page=99` returned the identical twelve slugs, and the only way to see
  more was a `<button>`. Build the strip with **`paginationModel`** and
  **`parsePageParam`** from `src/lib/pagination.ts`, the URLs with
  **`campaignsPageHref`**, and render **`<Pagination>`** — plain `<Link>`s, no
  client JavaScript.

  ⛔ **`page` must stay out of `BROWSE_PARAM_KEYS`.** That list is what
  `campaignsHref` builds filter links from and what `/search` forwards, so a
  `page` in it would carry page 4 across a category change and land the
  visitor past the end of a one-page result. ⛔ And page 1 carries **no**
  param, so `/campaigns` and `/campaigns?page=1` are never two addresses for
  one document.

  ⛔ **An out-of-range page is served, not clamped, and never `notFound()`.**
  Clamping would put page 2's rows under `?page=99`, which `generateMetadata`
  could only detect by re-running the count — a fourth concurrent query,
  breaking `docs/87`. And `notFound()` is unsafe on this route because
  `campaigns/(index)/loading.tsx` exists: `docs/80` proved a `loading.tsx`
  above a `notFound()` flushes the 200 first. The empty page says which page
  does not exist and how many there are — the stock *"Check back soon"* there
  would blame the platform for the visitor's URL (`docs/45`).

  ⛔ **The Load More cursor is `offset + PAGE_SIZE`, never the bare
  `PAGE_SIZE`.** `CampaignGrid` hands it to the API as `cursor`, which
  `api-helpers.ts:47-49` reads as an absolute offset. The constant was correct
  only while page 1 was the only page; on page 2 it re-requests the visible
  rows and the id dedupe discards them all, so the button spins and appends
  nothing. `load-more-cursor.test.tsx` exists because the cursor is not in the
  DOM and nothing else can see it.

  ⚠️ **A responsive utility that hides text removes the accessible name.**
  `hidden sm:inline` on the Prev/Next labels left those links with no name at
  all below `sm` (axe `link-name`, **Mobile Chrome only — desktop passed**).
  Use `sr-only sm:not-sr-only`. And an inert control is **not** dimmed below
  the legibility floor: `text-muted-foreground/40` measured **1.72:1** against
  AA's 4.5:1, and `aria-hidden` does not exempt contrast (`docs/91`).

- **The predicate that COUNTS a group is the predicate that LISTS it.** Added
  2026-10-29, see `docs/146`. `/campaigns` rendered a tab reading
  **"Completed 1"** linking to `/completed-campaigns`, which showed nothing:
  the badge counted `status IN ('completed','archived')` and the page it linked
  listed `status = 'completed'`. A count rendered as a link is a promise about
  what is behind the link. Use **`COMPLETED_STATUSES`** from
  `src/lib/campaign-visibility.ts` — the badge, the listing, `/api/v1/stats`,
  the homepage tile, `/transparency` and `browse-params.ts` all read it.

  ⛔ **`archived` is not a kind of completed, and that is structural, not a
  judgement call.** `ALLOWED_TRANSITIONS` permits **`draft -> archived`**, and
  **both delete routes implement deletion AS archiving**
  (`user-campaigns/[id]/route.ts:254`, `campaigns/[slug]/route.ts:221`), so the
  set contains campaigns that were deleted having completed nothing.
  `completed-statuses.test.ts` derives that reason from the transition table and
  both routes rather than restating it.

  ⛔ **`archived` stays in `PUBLICLY_VIEWABLE_STATUSES`** (`docs/118` §9, owner
  decision) and a control test asserts it. This rule is only that archived is
  not a **success** — it must never grow into "archived is banned everywhere".
  Three uses of the same two words are legitimate and pinned as such: the
  pgEnum, `NOTIFY_STATUSES` (a donor should hear when a campaign completes **or**
  closes), and `completed: ['archived']` in the transition map, which means the
  opposite of what it looks like.

  ⚠️ **`completed_at` is a real alternative that was rejected in writing**
  (`docs/146` §2.2). It has exactly two writers, both meaning genuine
  completion, so counting it would be sound — but holding the invariant means
  **both** ends move, and the listing end is a public page, so it would change
  what `/completed-campaigns` is for. That is a product call, not a fix.

  ⚠️ And the symptom cannot be reproduced by editing the constant: with one
  definition both ends move together and agree, wrongly but consistently. The
  original bug needed two predicates **written separately**, which is why the
  rules sweep for a hardcoded pair in a `completed`-named projection **and** in
  any `campaigns.status` predicate — the second half was added because an
  injection restoring the public stats API's `.where()` passed everything else.

  ⛔ **The homepage's `completed` tally was DELETED, not fixed** (`docs/146`
  §4.0b). `docs/51` removed `ImpactCounter` and left its query behind, so
  [VERIFIED] `featuredCampaign`, `totalDonors`, `campaignsCompleted` and
  `peopleSupported` were computed, cached and discarded — **three of the
  homepage's six queries**, on the busiest public route, in the file whose own
  comment records that its fan-out was already a `docs/87` problem. The
  remaining three now run as one batch, which is the cap exactly. The
  `docs/119` `_hasCampaigns` shape, three times over. **If a counter comes
  back, add its query WITH its renderer.**

  ⚠️ Verifying that needs a cleared `.next/cache` AND a seeded fixture: the
  measurement was void twice, once because the integration suite had truncated
  the database and once because `unstable_cache` was still serving the empty
  result (`docs/144` §5.2). Both read as a broken homepage.

- **A public LISTING filters campaigns with `listedCampaignFilter()`; only an
  ELIGIBILITY site may name the raw active status.** Added 2026-10-29, see
  `docs/147`. `or(eq(status,'active'), eq(status,'last_donor_zone'))` answers
  *"may this campaign take money"*, and nine public surfaces were using it to
  answer *"should this campaign appear in a list of appeals"*. Those came apart
  when the platform's own **general fund** had to hold a listed status —
  `payhero/initiate/route.ts:99-119` collects for nothing else — which would
  have put it in the homepage grid, `/campaigns` and its **"Active N" count**,
  the category page, the listing API, search, the blog link graph,
  similar-campaigns, the newsletter's featured campaign, and `sitemap.xml`,
  which filters on status alone and would have advertised a URL that 404s
  (`docs/131`).

  Use **`listedCampaignFilter()`** from `src/db/public-campaigns.ts`.
  ⛔ A per-site `ne(id, …)` is the shape broken four times already
  (`docs/119`, `docs/124`, `docs/144`, `docs/146`) — a hand-maintained list is
  only as good as whoever remembered to extend it.

  ⚠️ **The nine eligibility sites keep the raw pair deliberately** — the three
  money-in routes, the by-slug detail/donate/og/messages routes, and
  `/donate`'s own existence check. Each asks about ONE campaign the caller
  already named, and the fund must answer **yes** to all of them; filtering
  there would make it unable to take the donation `/donate` collects.
  `public-campaigns.ratchet.test.ts` names each with a reason and fails on a
  **stale** entry.

  ⛔ **Rule 1 is absolute, because two weaker versions each passed against the
  defect**: asking whether a file `includes('listedCampaignFilter')` is
  satisfied by the leftover **import**, and asking whether it *calls* it is
  satisfied by a second call elsewhere in the same file
  (`campaigns/(index)/page.tsx` has two).

- **`/donate` picks its form from the fund's own currency, and the general fund
  has no public page.** Added 2026-10-29, see `docs/147`. The page read a
  boolean and hardcoded the Stripe form while telling donors their money was
  taken *"in U.S. dollars by Stripe"* — and [VERIFIED by live probe]
  `create-checkout` answers **503** for a real campaign while
  `payhero/initiate` is the rail that has taken money (`docs/92`). It now
  reads `{ currency }`, renders `MpesaDonationForm` for a `payhero` currency
  and `DonationForm` for `stripe`, and refuses a currency the platform cannot
  collect rather than guessing.

  ⛔ **`MpesaDonationForm` takes `backTo: { href, label } | null`, never a
  slug.** Two sites hand-wrote `` `/campaigns/${campaignSlug}` `` (`docs/118`),
  which for the general fund is a **404 handed to a donor the instant their
  money leaves their phone**. The caller resolves it with
  `publicCampaignPath`, because the caller is what holds `status` and
  `published_at`.

  ⛔ **The rail is never named in prose.** `RAIL_WORDS` is a
  `Record<'stripe' | 'payhero', string>`, so a third gateway fails the build
  instead of rendering `undefined` — `docs/136` §7's lesson.

- **A fixed overlay reserves its own space, on the DOCUMENT.** Added
  2026-10-31, see `docs/163`. `StickyMobileDonateBar` is
  `fixed inset-x-0 bottom-0 … lg:hidden`, so it is out of flow — and you
  cannot scroll past the end of a document, so the last ~65px of every page
  carrying it were permanently behind it. On the campaign detail page that was
  the footer's copyright line and its **"Switch to dark mode" button**:
  [VERIFIED] a real click on that button timed out, while the same click
  succeeded on `/campaigns` and `/about`, which render no bar.

  ⛔ **The reservation is a bottom padding on `document.body`, not a spacer in
  the component.** My first fix rendered an in-flow spacer and an A/B in one
  session reported the IDENTICAL covered count at 65px and at 0px: the
  component renders inside the page's content column while the **footer is
  rendered after the page by the root layout**, so a spacer there reserves
  room at the end of the PAGE and the document still ends with the footer.

  ⛔ **The height is MEASURED from the bar's own box, never written down.** A
  hardcoded `pb-20` is a number that drifts — the bar's height is
  content-driven (one line unfunded, a progress bar plus a line funded). The
  measurement also carries the breakpoint for free: above `lg` the bar is
  `display: none`, so its height and the padding are both 0.

  ⛔ **The cleanup restores what it found**, or padding set on a campaign page
  survives a client-side navigation to every other route.

  `src/components/campaign/fixed-overlay-reserves-space.test.ts` DISCOVERS
  fixed bottom overlays from disk rather than naming the file, because the
  next one somebody adds is the one that will forget. ⚠️ Its own first version
  found **zero** — `className={cn(` and the class string are on different
  lines and `[^\n]*` stops at the newline — and the two substantive rules
  passed vacuously over the empty list, so only the anti-vacuity row caught
  it.

- **A filter value we cannot apply is REPORTED, never dropped.** Added
  2026-10-31, see `docs/164`. `src/app/campaigns/browse-params.ts` has said
  this in its own header since `docs/45` — *"never silently widen the result
  set ... which reads as 'all 12 of these match your filter'"* — and the rule
  had never been swept over `/blog` or `GET /api/v1/blog`, both of which
  silently served every post for an unrecognised `?category=`. Resolve with
  **`resolveBlogCategory`** from `src/lib/blog-categories.ts`; the page renders
  `unappliedCategoryNotice`, the API adds `meta.unappliedCategory`.

  ⛔ **Return a DISCRIMINATED result, not a nullable value.** The root cause
  was that one value meant two things: `CATEGORIES.find((c) => c.value ===
  params.category)?.value` against an entry `{ label: 'All', value: null }`
  gave `undefined` for *no filter* **and** for *a filter we reject* — and,
  because **`null === undefined` is false**, it also meant the All tab was
  highlighted on no URL at all. A resolver typed `BlogCategory | null`
  reintroduces exactly that.

  ⛔ **Which tab is active, and what the empty state says, are PURE
  FUNCTIONS** (`blogCategoryTabs`, `blogEmptyState`) — not conditionals in
  JSX. A text rule cannot see which way a branch points (`docs/162` §5.1), and
  an injection that inverted the active test passed every structural rule
  until the judgement was executable. ⚠️ `All` is active for **both** `all`
  and `unapplied`: in both states the unfiltered list is what is on screen, so
  that is the tab describing it.

  ⛔ **Never restate the category list.** The source of truth is
  `blogCategoryEnum`; there were **eight** hand-written copies across seven
  files. `BlogCategory` is `BlogPost['category']`, which `InferSelectModel`
  derives from the enum, so `Record<BlogCategory, string>` fails to compile
  on a fourth value — whereas `/blog/[slug]`'s `Record<string, string>`
  compiled with a hole and would have shown readers the raw enum value
  (`docs/144`). Four copies remain behind the admin gate and are recorded in
  `docs/164` §4.2, not half-fixed.

- **A public listing of COMPLETED campaigns uses `completedCampaignFilter()`,
  and so does every count of them.** Added 2026-10-31, see `docs/165`.
  `/completed-campaigns` and the `status=completed` branch of
  `GET /api/v1/campaigns` filtered `inArray(campaigns.status,
  [...COMPLETED_STATUSES])` and nothing else — so a public listing showed the
  platform's own general fund as somebody's appeal, with a card whose href
  **404s** (the fund carries `published_at NULL` by owner decision,
  `docs/147`).

  ⛔ **`docs/147`'s sweep could not see it, and the reason generalises.**
  `public-campaigns.ratchet.test.ts` rule 1 asks *"who names the raw ACTIVE
  status?"*; a listing that filters on `COMPLETED_STATUSES` names nothing it
  searches for. The gap was the shape of the question, not the length of the
  nine-entry list — so rule 4 asks the second question the same absolute way.
  **A new status set for a public listing needs its own predicate here, and
  its own rule.**

  ⛔ **Five call sites move together, because `docs/146` says so**: the
  predicate that COUNTS a group must be the predicate that LISTS it. Excluding
  the fund from the listing alone makes the `/campaigns` tab read
  "Completed 1" over an empty page — `docs/146`'s reported defect, recreated.
  The two listings, the tab badge, `/api/v1/stats` and `/transparency` all
  read the one function.

  ⛔ **`isNotNull(publishedAt)` belongs in it.** A card in a public listing is
  a LINK, and `docs/131` made `published_at` the record of approval the public
  page requires, so a row without it is a card whose href 404s. Both
  predicates answer *"would a visitor be able to open this?"*, which is what a
  listing and its count both mean.

  ⚠️ `listedCampaignFilter()` now composes `excludePlatformFunds()` rather
  than inlining it, and renders **byte-identical** — verified by rendering the
  SQL, not by reading it (`docs/130`). Columns come out qualified, so
  `docs/101`'s trap does not apply here.

- **A public browse surface REPORTS a category it could not apply.** Added
  2026-10-31, see `docs/165` §3. This is `docs/45`'s rule on its third
  surface, so it is now a **sweep**:
  `src/app/browse-filter-honesty.sweep.test.ts` discovers every public file
  that resolves a caller-supplied category and requires it to render a notice
  or be named with a reason. Resolve with **`resolveCategory`** from
  `browse-params.ts` — never a local list, which is how
  `/completed-campaigns` came to lack the alias table and answer
  `?category=disaster-relief` with twelve unfiltered cards where `/campaigns`
  answers with one.

  ⛔ **The report matcher must require a RENDER, not a mention.** The first
  version matched bare `FilterNotice` — which `FilterNoticeDisabled` contains
  as a substring (`docs/149` §5.1) — and bare `unapplied`, which matches the
  local variable declaration, so a surface that computes the list and drops it
  would have passed (`docs/119`'s `_hasCampaigns` shape). Injection row 2
  found both.

  ⚠️ The SORT list is deliberately **not** shared with `browse-params.ts`:
  that has a fourth option, `closing_soon`, and a completed campaign has no
  deadline left to close.

- **An out-of-range listing page is `noindex, follow`, and a real one is not.**
  Added 2026-10-31, see `docs/166`. Decide with **`paginationRobots`** from
  `src/lib/pagination.ts`; `generateMetadata` on `/campaigns` reads the matched
  total from **`browseCounts`**, the same function the page body uses.

  ⛔ **`follow` is never withdrawn — only indexing.** The page still carries
  the site navigation and, on a real page, `rel="prev"`, and `docs/145` built
  crawlable pagination so a crawler could WALK it.

  ⛔ **And "noindex anything above page 1" is the wrong rule.** It needs no
  query, which is exactly why it is tempting, and it de-indexes the pages
  `docs/145` exists to expose. The boundary is the TOTAL, and the total must
  respect the active filters — `?category=medical&page=9` is past the end of
  the *filtered* set even when the unfiltered listing has more pages.

  ⛔ **The matched count is a third `count(*) FILTER` over the SAME scan as
  the two tab counts — never a query of its own.** That is the concurrency
  property, not tidiness: the page body is 2 queries and `generateMetadata`'s
  own execution makes 3, which is `docs/87`'s cap. Reinstating a standalone
  count takes it back to 4, [VERIFIED by `log_statement='all'`].

  ⚠️ **Do NOT reach for React `cache()` to share the count.** It is the
  obvious design and it does not work on this route: measured, a
  zero-argument `cache()`d function ran **three times in one request** on
  `/campaigns`, while the same mechanism dedupes correctly on the ISR
  `campaigns/[slug]` page. ISR-vs-dynamic is [INFERRED] as the difference and
  the mechanism is [UNKNOWN]; what is established is that it cannot be relied
  on for a dynamic route.

  ⚠️ **`src/app/campaigns/page.test.tsx` mocks drizzle as a FIFO queue of
  result sets**, so it encodes the query SHAPE. Change the queries and that
  fixture must follow — and keep it faithful: `matched` defaults to `active`
  because an unfiltered aggregate really does reduce to the listed count, and
  a fixture Postgres could never produce is not evidence (`docs/128` §6).

- **A filter value quoted back to the visitor is capped, wraps, and never
  reaches the canonical.** Added 2026-10-31, see `docs/167`. `docs/45`'s rule
  means three public pages render a string a stranger put in the URL. Prepare
  it with **`reportedValue`** from `src/lib/reported-value.ts` — one cap, not
  the three different answers that existed (none / 60 / 40).

  ⛔ **A cap is not the fix on its own.** [VERIFIED live on v171 at 390px with
  a 500-character value] `/campaigns` slid **4,520px** sideways, and the
  *capped* `/completed-campaigns` still slid 239px and `/blog` 36px, against
  0px for a short value and 0px with no param. A flex item defaults to
  `min-width: auto`, so one unbroken word sets the row's minimum however short
  it is. The rendering surface needs **`wrap-anywhere`** and **`min-w-0`** too.
  ⚠️ `wrap-anywhere` (`overflow-wrap: anywhere`), NOT `break-words`
  (`overflow-wrap: break-word`): only the former contributes to min-content
  sizing, which is what the flex parent reads.

  ⚠️ The cap is 40 because it must **exceed the longest value any surface
  could recognise** (`first-responders`, 16), or a visitor who typed something
  nearly right sees their own near-miss truncated. A test derives that floor
  from the live category list.

  ⛔ **The canonical is built from RESOLVED params**
  (`campaignsCanonicalHref`), never raw ones. [VERIFIED live]
  `/campaigns?category=garbage-not-real` answered `index, follow` with a
  canonical pointing at **itself** over the unfiltered listing — byte-identical
  to `/campaigns` — so any string minted another indexable URL on this domain
  rendering that string back. ⛔ `campaignsPageHref` must KEEP carrying the raw
  value: if pagination dropped it the notice would vanish on page 2. The two
  functions disagreeing is the design, and a test pins both halves because
  dropping it everywhere satisfies the canonical rule and deletes the
  disclosure.

  ⛔ **An active-filter CHIP truncates, it does not wrap.** `q` and `location`
  are free text capped at 100, which is not short: an unbroken 100 made that
  button **898px wide at a 390px viewport** and slid the page 524px. `max-w-full`
  on the button, `min-w-0 truncate` on a span around the value, `shrink-0` on
  the icons, and `title` carrying the whole string.

  ⚠️ **Escaping is not part of this and must not be added.** React escapes a
  text child, [VERIFIED by execution]: markup in the URL renders as literal
  text with 0 dialogs, 0 page errors and 0 injected elements. HTML-stripping
  here would imply the renderer needs it.

- **A campaign's image is decided while RENDERING, and a stock photo never
  stands in for a named person.** Added 2026-11-04, see `docs/170`. Resolve
  with **`resolveCampaignHero`** from `src/lib/campaign-hero.ts`, which
  returns `{ src, isPanel, alt }`. A campaign with no photograph **from its
  own organiser** gets a designed brand plate
  (`/images/categories/<cat>-panel-<n>.webp`) that depicts nobody.

  ⛔ **Never put this decision in `onError`.** That handler runs only in a
  browser, so a crawler reads whatever `hero_image_url` holds — which is how
  8 of 10 live campaigns came to be indexed as a photograph of somebody who
  is not the person named beside them. A fix in the error path looks correct
  on screen and changes nothing about what Google sees.

  ⛔ **`isOrganiserPhoto` is an allowlist and must stay one.** It is true
  only for an https URL on our Supabase host under the public `media`
  bucket; anything unrecognised reads as not-theirs and renders the panel.
  The worst case is therefore a real photograph replaced by a panel, never a
  stranger's face under a real name. A denylist of stock-photo hosts fails
  the other way the moment somebody adds a source nobody listed.

  ⚠️ **The alt text moves with the image**, which is why one function
  returns both. A panel captioned *"Keisha Wallace Fights to Keep Her Four
  Kids Off Atlanta Streets"* describes a teal graphic as a photograph of a
  named person — the same inaccuracy one layer down.

  ⛔ **No `<Image>`/`<img>` may be bound to a campaign's stored
  `heroImageUrl`** — pass it into `<CampaignHeroImage>`, or call the resolver
  and render what it returns. Added 2026-11-04, `docs/170` §11.4: the original
  fix changed one component and pinned the **pure function**, so four render
  sites went on showing the stored photo (`/dashboard`, `/dashboard/supported`
  and `/dashboard/subscriptions` ×2). All are `noindex` and behind auth, so
  they were never an indexing problem — a donor reading *"campaigns you
  supported"* simply saw a stranger under the beneficiary's name. **A resolver
  that is correct and uncalled is the defect**, so
  `src/lib/campaign-hero-render-sites.test.ts` sweeps the render sites.
  Resolve on the **server** where a page already serialises finished values to
  a client component, so the third-party URL never reaches the browser; and
  take `category` from the select that already runs, never a new query
  (`docs/87`).

  ⚠️ **A Google Images result is not evidence that a page is indexed.** Image
  indexing is a separate association (*this image appears on this page*) built
  while crawling, so it survives a page sitting at *Crawled — currently not
  indexed*. And because `next/image` rewrites to `/_next/image?url=…`, the
  indexed URL is on **our** domain proxying the third party — which is why
  such a result is attributed to LastDonor. Removing it from the page does not
  remove it from the index; it drops on recrawl, on Google's timing
  (`docs/170` §11).

  ⛔ **An organiser's upload is served from OUR domain, at `/media/<key>`.**
  Added 2026-11-04, see `docs/172`. **Supabase Storage stamps
  `X-Robots-Tag: none` on every public object** — Google's own definition of
  `noindex, nofollow`, and the mechanism it documents for blocking **image**
  indexing — and `sitemap.ts` advertised organiser photos by their raw
  Supabase URL, announcing them at an address Google is told to ignore.
  `resolveCampaignHero` returns the first-party path; the sitemap needed no
  change, because `absoluteImage` already prefixes a relative one.

  ⚠️ **The page was never the problem**, and the falsifier is what showed it:
  `/_next/image` does **not** forward the upstream header [VERIFIED, with our
  own panels returning no header as the control]. Only the sitemap pointed at
  the forbidden URL.

  ⛔ **A route handler, not a `rewrite`** — a rewrite proxies the upstream
  response and the entire defect is a header, so every response header here is
  written explicitly. ⛔ **Outside `/api/`**, which `robots.ts` disallows for
  every agent group bar `/api/v1/og/` (`docs/142`). ⛔ **The mapping is TOTAL
  over what `isOrganiserPhoto` accepts** — `/api/v1/upload` takes a
  caller-supplied folder, so a mapping that knew only `campaign-photos/` would
  let such a hero keep its Supabase URL. ⛔ **It fails toward the panel**:
  traversal and the private-document prefixes resolve to a panel, never to the
  stored URL.

  ⛔ **A plate is a stock photograph used as TEXTURE, never as the picture of
  a person.** Added 2026-11-06, see `docs/176`. The owner's complaint was
  about the FIX, not the original defect: `docs/170` left **eight
  near-identical teal rectangles, three byte-identical** [VERIFIED by
  classifying every `<img>` on the live `/campaigns`], and a flat rectangle at
  the 112px phone thumbnail reads as a failed image load. Each plate is now a
  people-free landscape printed in a brand duotone with the category word over
  it. ⛔ **No identifiable person and no signage** — that is a licence term,
  not only a trust rule (Pexels: *"Identifiable people may not appear in a bad
  light"*, *"Don't imply endorsement … by people or brands on the imagery"*),
  so the portraits `docs/170` removed were never licensed either. Three
  candidates were rejected for people the contact sheet was too small to show:
  **the zoom is the check, not the sheet.** ⚠️ The pool is SHARED across
  categories — a picture that tries to depict the category drags in the
  specifics; the category is carried by the WORD.

  ⚠️ **Variants reduce repetition and cannot eliminate it.** `plateVariant` is
  FNV-1a over the campaign TITLE so one campaign keeps one plate on its card,
  its detail page, the dashboard lists and the sitemap. Three items into
  `PLATE_VARIANTS` (3) buckets collide 78% of the time, and [MEASURED against
  the live grid] the three `medical` cards give **2 distinct plates, not 3**.
  A better hash cannot fix that; only a page-local or stored choice could, and
  both cost more than they buy (`docs/176` §4). ⛔ Do not raise
  `PLATE_VARIANTS` for that — the trigger is the **category page**, which
  serves 12 cards from at most 3 pictures.

  ⛔ **`PLATE_VARIANTS` is exported from `campaign-hero.ts` and IMPORTED by the
  generator.** Two counts would drift into a path that was never written — a
  broken image on the busiest public surface.

  Regenerate plates with
  `npx tsx scripts/generate-category-panels.ts` (in this sandbox, prefix
  `PW_CHROMIUM_EXECUTABLE=/opt/pw-browsers/chromium`; needs
  `images.unsplash.com` on a cold run, cached under the OS temp dir after).
  The category list is derived from `CATEGORY_CONTENT`, and a test fails the
  build if **any variant of any known category** has no file on disk — a path
  that 404s renders an empty box, which is worse than the stock photo it
  replaced.

  ⚠️ **`object-cover` CROPS, so testing by resizing is the wrong test.**
  `CampaignCard.tsx:91` keeps **56% of the width** on a phone and 90% on
  desktop, which is why the composition is centred inside `SAFE_WIDTH` and the
  generator **throws** rather than emit a label that would be cut. The footer
  is measured too: a disclosure whose ends are cropped off no longer says what
  it meant. ⚠️ And `.normalise()` before the duotone is the obvious contrast
  fix and a **no-op** here — all sources already span 0..255; the flatness is
  the scrim, which is the legibility guarantee.

- **A brand explainer is registered, rendered by a page, and advertised in the
  sitemap — in that order.** Added 2026-11-04, see `docs/171`. Add one to
  **`src/lib/brand-graphics.ts`** (slug, alt, caption, page), draw it in
  `scripts/generate-brand-graphics.ts`, and the page renders
  `<BrandGraphicsFor page="…" />`.

  ⛔ **An image on no page is never indexed.** Google Images indexes images on
  pages it has crawled, so the `page` field is load-bearing and three rules
  enforce it: the route must exist on disk, must actually render
  `<BrandGraphicsFor>` for itself, and must appear in the sitemap. A graphic
  that fails any of them reaches nobody however good it looks.

  ⛔ **`<BrandGraphic>` stays a SERVER component.** The point is that a crawler
  reading server-rendered HTML finds the `<img>` and its alt text — `docs/170`
  is the lesson, where a browser-only decision was invisible to Google.

  ⛔ **The copy is a published claim and an image cannot be grepped.** Each
  graphic records what makes it true, and `brand-graphics.test.ts` forbids
  card payment, any completed payout, a percent-plus-fixed rate and impact
  updates. Those rules are all `not.toMatch`, so do not remove the
  anti-vacuity control that proves they can see the copy at all.

  ⚠️ **A campaign's sitemap image comes from `resolveCampaignHero`**, never
  `hero_image_url` — that column still holds the stock photograph the page no
  longer renders (`docs/170`), and advertising it points Google at another
  domain for an image we do not show.

  Regenerate with `npx tsx scripts/generate-brand-graphics.ts` (prefix
  `PW_CHROMIUM_EXECUTABLE=/opt/pw-browsers/chromium` in this sandbox).

- **Every public, indexable page is advertised in the sitemap.** Added
  2026-11-05, see `docs/173`. `staticPages` in `src/app/sitemap.ts` is a
  hand-written list and nothing compared it to the pages that exist, so
  `/newsletter` — 200, `index, follow`, self-canonical, and linked from the
  footer on **every page** — went unadvertised from the day it shipped.
  `sitemap-advertises-public-pages.test.ts` now fails the build on the next
  one.

  ⛔ **A route is exempt only if `robots.ts`'s `PRIVATE_PATHS` disallows it,
  or its `page.tsx` or ANY ANCESTOR `layout.tsx` declares
  `robots: { index: false }`.** There is no hand-written exclusion list, and
  adding one reintroduces the root cause. The ancestor walk is load-bearing:
  `/login`, `/login/reset-password` and `/register` inherit `noindex` from a
  layout, and a page-file-only check reports correct code as broken.

  ⛔ **The guard EXECUTES `sitemap()`** against an empty fake database, where
  `advertisedCategorySlugs` returns nothing so the result is exactly the
  static section. A rule that regex-matched the array literal would pass
  against a `staticPages` the route no longer returns (`docs/162` §5.1).

  ⚠️ **If you add a public page, add it here too** — or give it
  `robots: { index: false }` and the guard will exempt it on its own.

- **A link-preview crawler hit is logged, and nothing else is.** Added
  2026-11-06, see `docs/178`. `logCrawlerHit` from `src/lib/crawler-log.ts` is
  called by both OG routes **before any work**, because a crawler that fails
  midway is the interesting case and logging after the render drops exactly
  those requests. It exists because production keeps **no access log**, so
  "Meta fetched us and rejected it" and "Meta never fetched us" were
  indistinguishable (`docs/123`'s shape).

  ⛔ **It sees the CARD fetch, not the PAGE fetch**, and the limit is not
  fixable cheaply: `/campaigns/[slug]` is ISR so its server component does not
  run per request, and the only per-request hook above it is the middleware —
  which is `export default auth(…)` and calls `checkRateLimitAsync` as its
  first statement. Adding `/campaigns/:path*` to that matcher would put a
  session decode **and rate limiting** on the busiest public route, and
  `docs/169` records that no public page is rate limited today. A line's
  absence therefore has two readings; `docs/178` §3.1 says which.

  ⛔ **No IP is ever read** — a test forbids `getClientIp` and the three IP
  headers. `docs/140` PART B refused to populate `actor_ip` on 27 admin routes
  for reasons that bind harder on a public route. And a user agent is written
  **only after a known bot has matched**, so an ordinary visitor produces no
  line at all. That is control flow, not a promise: the mutation making the
  matcher answer for everyone fires two tests.

  ⚠️ **`KNOWN_CRAWLERS` is ORDERED and the order is load-bearing.** Telegram
  identifies as `TelegramBot (like TwitterBot)` — it *contains* `twitterbot` —
  so with twitter first every Telegram fetch was recorded as Twitter. WhatsApp
  has the same shape against `facebookexternalhit`. Put the more specific token
  above the one it contains, and test with **real** agent strings; invented
  ones would not have caught it.

  ✅ **It has now answered its question: Meta DOES fetch us.** 2026-11-09, a
  share of a URL Meta had never seen produced
  `[crawler] whatsapp og-card subject=danielle-sutton v=3 ua="WhatsApp/2.2642.101 W"`,
  and Cloudflare recorded the same client taking **both** the page and the card
  at **HTTP 200** (`docs/179` §6.3). So `docs/178`'s thirteen refutations were
  refuting the right things and the failure is **downstream of our origin**.
  ⛔ What the preview then *rendered* is still unknown and is the open question.

  ⛔ **An empty log after a RE-SHARE proves nothing.** Meta caches scraped
  Open Graph data **per URL** — `docs/142` and `docs/112` §9.2 both record it —
  so no fetch on a URL it has already seen is *expected*. `docs/178` §6's
  original table offered only *"nothing → Meta never reached us"* and that was
  wrong; it is corrected in its §6.1. **Test with a slug that has never been
  shared**, and note `?x=1` cannot substitute because `og:url` carries the
  clean URL and the share sheet strips the parameter.

- **The AI model rungs are PRIMARY paid, fallbacks `:free`.** Added 2026-11-06,
  see `docs/178` §4. `openrouter.test.ts` pins the fallback to contain
  `:free`, and that is the whole safety property: a primary outage must not
  start spending money.

  ⛔ **When a free slug rots, do NOT take the paid replacement OpenRouter
  suggests in its own 404.** It answers 200, so adopting it turns the safety
  net into a bill with every test still green. `openrouter.ts`'s header carries
  a measured list of working candidates and names the next one to promote —
  use it, and **re-measure rather than trust it**, because the list is a
  dependency on someone else's catalogue and decays silently.

- **ISR needs a shared cache handler** above one instance. 26 pages use
  `revalidate` and 36 files call `revalidatePath`/`revalidateTag`; without a
  shared handler, multi-instance deploys serve stale HTML silently. See
  `docs/26` §5.

- **The IndexNow key lives in three places and all three must agree.** Added
  2026-11-03, see `docs/169`. The filename `public/<key>.txt`, that file's
  contents, and `INDEXNOW_KEY` in `src/lib/indexnow.ts`. ⛔ **Rotating the
  key means renaming the file in the same commit**, which is why
  `indexnow.test.ts` rule 1 reads the file off disk rather than comparing the
  constant with itself.

  ⚠️ **A divergence is WORSE than an error, and this entry used to say it
  answers 403.** Measured 2026-11-03 (`docs/169` §8.1): a wrong key answers
  **202** — *received, validation pending* — which `classifyIndexNowResponse`
  correctly maps to `pending_key_validation` and which is **indistinguishable
  from a healthy first submission**. A 403 has also been observed, so the API
  is not consistent here. Either way there is **no symptom anywhere on this
  site**: the submission is accepted, nothing is ever indexed, and the only
  signal is the `seo.indexnow_submitted` audit row.

  ✅ **A validated key answers 200, and that is the only acceptance signal.**
  `outcome: 'submitted'` with `detail: 'HTTP 200'` is what a working
  submission looks like; `pending_key_validation` on a *later* submission
  means the key is not validating. Do not read 202 as success.

  ⛔ **Submit only same-host HTTPS URLs.** One foreign URL makes the API
  refuse the **whole batch** with 422, so `buildIndexNowSubmission` filters
  rather than trusting its caller. For the same reason `INDEXNOW_ORIGIN` is
  **not** read from `NEXT_PUBLIC_APP_URL` or `NEXTAUTH_URL`, which resolve
  to `lastdonor.fly.dev` in some environments.

  ⛔ **`submitted` means received, never indexed** — the specification says
  200 confirms receipt only (`docs/158`, `docs/160`, `docs/162`). And
  **Google does not participate in IndexNow**: its channel is the `Sitemap:`
  directive in `robots.ts`, which it reads out of robots.txt unprompted.
  Nothing here should be described as helping Google.

  ⚠️ The endpoint is `https://api.indexnow.org/indexnow`. A widely-copied
  third-party guide recommends `/submit-bulk`; [VERIFIED] that path answers
  400 with an Edge HTML page, identical to a fabricated control, and does
  not exist. A bare GET to *any* path on that host answers 400, so a
  path-existence probe run that way cannot discriminate.

- **A `has: [{ type: 'host' }]` header rule is an ANCHORED regex, and the
  apex must be a must-NOT-match control.** Added 2026-11-03, see `docs/169`
  §4. `origin.lastdonor.org` and `lastdonor.fly.dev` serve `X-Robots-Tag:
  noindex, nofollow` from `next.config.ts`; the apex and `www` must not.
  [VERIFIED from Next's source,
  `prepare-destination.js:104`] the matcher is `new RegExp("^" + value +
  "$")` — anchored, with the host lowercased and the port stripped — which
  the published docs do not state. Escape the dots.

  ⛔ **Never make these a redirect.** `docs/66`'s cron Worker targets
  `lastdonor.fly.dev` to dodge Cloudflare's 100s proxy ceiling and
  `origin.lastdonor.org` is grey-clouded on purpose (`docs/105`);
  redirecting either to the apex breaks both. `noindex` removes them from
  search while leaving them reachable.

  ⚠️ The blast radius of a wrong pattern is **the apex going `noindex`**,
  i.e. de-indexing the whole site, invisible until traffic vanished. So
  `next-config-noindex-hosts.test.ts` asserts the apex receives **no**
  `X-Robots-Tag` at all — a rule that only checks "the duplicates match" is
  satisfied by a pattern matching everything.

- **The sitemap advertises a category only while it holds a LIVE campaign.**
  Added 2026-11-03, see `docs/169` §5 — an owner decision **reversing**
  `docs/46` and `docs/144`. Decide with **`advertisedCategorySlugs`** from
  `src/app/sitemap.ts`. [VERIFIED live] 17 of the 23 category pages hold
  nothing (⛔ an earlier version of this line added "60 URLs known and zero
  indexed" — a misreading corrected in `docs/173`: **26 are indexed**, and 60
  is the NOT-indexed count). ⛔ The **pages are untouched**: `generateStaticParams` still
  builds all 23 and each answers 200. Advertisement moved; rendering did not.

  ⛔ **The invariant: an advertised category renders at least one campaign.**
  The sitemap decides from `LIVE_SITEMAP_STATUSES`; the category page decides
  from `listedCampaignFilter()`. Nothing connects those declarations, so
  `sitemap.test.ts` derives both from source and fails if either moves. The
  sitemap's test is strictly narrower (it also requires `published_at`), so
  it can under-advertise and can never advertise an empty page — and a
  category holding only `completed` campaigns is correctly dropped, because
  that page shows the live set.

  ⛔ **Key on `campaignsLoaded`, never on `newestByCategory.size`.** An empty
  map means *"no category has a live campaign"* when the read succeeded and
  *"we never found out"* when it failed, and a size check collapses the two —
  dropping all 23 URLs on any database failure, against `sitemap()`'s own
  requirement that the dates *"fall back to the editorial constant rather
  than disappearing"*. `sitemap.test.ts` pins both halves against each other.
  Same rule as `docs/106` and `docs/159`: absence of data is not emptiness.

  ⛔ **Do not pair this with `noindex`.** A URL both submitted in a sitemap
  and served `noindex` is the contradiction `campaign-visibility.ts` names;
  an unadvertised URL is not. That would be a second, larger decision.

  ⚠️ Accepted costs, both real: the advertised set now **flaps** as
  categories empty and refill (`docs/46`'s objection, outweighed not
  refuted), and a deploy without `--prerender` bakes **19** URLs instead of
  42 for up to an hour (`docs/119`; the campaign URLs already vanish there).

---

## Working autonomously

Owner instruction, 2026-10-18: **when you find a bug or a defect while
doing something else, fix it.** Do not stop to ask whether a clear
defect is in scope - investigate it, fix it, test it, document it, and
say what you did. Reserve questions for things only the owner can
decide: a credential, a product or policy call, a trade-off with no
right answer, or an action that destroys data.

This is why several docs here read as "found while doing something
else". That is the intended way to work on this codebase, not a
digression.

---

## Claims and verification

This project handles other people's money and publishes appeals on behalf of
real people. Accordingly:

- **Never add a claim the platform cannot substantiate.** A "501(c)(3)
  nonprofit" disclaimer was deliberately removed in `13a2726`; a stale test
  still asserting it was corrected rather than the claim restored. Trust copy is
  a factual assertion, not microcopy.
- **Prefer verifying to assuming.** When a test and the code disagree, work out
  which one drifted before changing either — in the last audit, 7 of 8 failures
  were stale tests and 1 was a real config regression.
- **Report test and CI results as they are**, including failures and anything
  skipped.
