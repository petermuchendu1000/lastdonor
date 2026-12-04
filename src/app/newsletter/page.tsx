import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { NewsletterForm } from './form';
import { seoKeywords } from '@/lib/seo/keywords';

export const metadata: Metadata = {
  title: 'Newsletter',
  description: 'Updates about reviewed campaigns on LastDonor.org.',
  keywords: seoKeywords('campaigns', 'trust', 'donor', 'medical', 'emergency'),
  alternates: { canonical: 'https://lastdonor.org/newsletter' },
  openGraph: {
    title: 'Newsletter | LastDonor.org',
    description: 'Updates about reviewed campaigns on LastDonor.org.',
    images: [
      {
        url: '/api/v1/og/page?title=Newsletter&subtitle=Updates+about+reviewed+campaigns.',
        width: 1200,
        height: 630,
        alt: 'LastDonor.org Newsletter',
      },
    ],
  },
};

/*
 * This page is a subscribe form. It was a landing page, and what it promised
 * could not be kept (`docs/187` §4).
 *
 * ⛔ Removed, and none of it was merely long:
 *
 *  - "One email every Thursday." [VERIFIED 2026-12-04] `send-newsletter` IS
 *    scheduled `0 14 * * 4` (Thursday), and it REFUSES EVERY RUN:
 *    `send-newsletter/route.ts:55-66` returns `skipped: true, sent: 0` when
 *    `MAILING_POSTAL_ADDRESS` is unset, and that secret is ABSENT from
 *    production's 35 (`flyctl secrets list`). A cadence the job cannot keep.
 *    It also contradicted the chip beside it, "Only when there is something
 *    to say" -- a fixed schedule and no schedule, one screen apart.
 *
 *  - "Linda R., donor from Ohio" and her quote about receiving receipts. A
 *    NAMED ENDORSEMENT with nothing behind it, on a page asking strangers for
 *    their address. This file's own comment called it "a single real
 *    testimonial" / "real donor voice", which is the thing that made it worth
 *    checking rather than reading past.
 *
 *  - '"47 donors raised $3,200 for Maria\'s family." Real numbers, real
 *    names' -- an invented figure about an invented family, labelled as real.
 *    `docs/36` is this project's recorded history of forged attribution about
 *    named people.
 *
 *  - "No spam or data selling." The same claim removed from `/register` the
 *    same day: `/privacy` discloses Resend as a recipient and qualifies its
 *    own promise with "for profit". `auth-screens-are-forms.test.ts` sweeps
 *    all of `src/` for it.
 *
 *  - The "what's inside" spec (~50% / ~30% / ~20%) -- a structure for an
 *    email that has never been sent.
 *
 * ⚠️ What the email ACTUALLY contains, derived rather than written: the cron
 * builds it from ONE featured campaign plus an OPTIONAL recent impact, via
 * `callAI` (`send-newsletter/route.ts:108-131`). So the line below promises a
 * subject and no frequency, which is all that can be substantiated today.
 */
export default function NewsletterPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <Breadcrumbs />

      <div className="mt-8 text-center">
        <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Newsletter
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
          Updates about reviewed campaigns.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <NewsletterForm />
      </div>
    </div>
  );
}
