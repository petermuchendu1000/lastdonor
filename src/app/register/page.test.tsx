/**
 * The registration page must not be an account-existence oracle (audit A4).
 *
 * `POST /api/auth/register` answers a duplicate address with the SAME status
 * and the SAME body as a creation (commit 9a14dc6). This page used to hand
 * that back: it auto-signed-in after the 201 and branched on the result, so a
 * fresh address was pushed to the callback URL and a registered one to
 * `/login`. Submitting an address with a junk password and reading which
 * screen came back re-opened the oracle one request later.
 *
 * These tests drive the real page against the two API responses that the route
 * can actually return — they differ only in `data.id`, which the route
 * randomises on the duplicate path — and assert the rendered result is
 * byte-identical, with no navigation and no credentials sign-in on either.
 *
 * They also pin the behaviour that must NOT be collapsed: a submission that
 * fails validation still gets its own specific message, because that describes
 * the caller's own input rather than the state of someone else's account.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_RULES,
  registerSchema as serverRegisterSchema,
} from '@/lib/validators/user';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RegisterPage from '@/app/register/page';

const router = vi.hoisted(() => ({ push: vi.fn(), refresh: vi.fn(), replace: vi.fn() }));
const nextAuth = vi.hoisted(() => ({ signIn: vi.fn() }));

vi.mock('next/navigation', () => ({
  useRouter: () => router,
  useSearchParams: () => new URLSearchParams(''),
}));
vi.mock('next-auth/react', () => ({ signIn: nextAuth.signIn }));

/** Every request the page made, in order. */
let calls: { url: string; method: string; body: Record<string, unknown> }[] = [];

function mockApi(response: { status: number; body: unknown }) {
  global.fetch = vi.fn(async (url: string, init?: RequestInit) => {
    calls.push({
      url: String(url),
      method: init?.method ?? 'GET',
      body: init?.body ? JSON.parse(String(init.body)) : {},
    });
    return {
      ok: response.status >= 200 && response.status < 300,
      status: response.status,
      json: async () => response.body,
    };
  }) as unknown as typeof fetch;
}

const EMAIL = 'someone@example.com';
const GOOD_PASSWORD = 'CorrectHorse1';

/**
 * The 201 the route sends when the address was FREE: a real row id.
 * (`route.ts` → `newUser.id`)
 */
const CREATED_RESPONSE = {
  status: 201,
  body: { ok: true, data: { id: 'created-user-id', email: EMAIL, name: 'Someone' } },
};

/**
 * The 201 the route sends when the address was ALREADY REGISTERED: same shape,
 * same status, a throwaway UUID in place of the existing account's id.
 * (`route.ts` → `randomUUID()`)
 */
const DUPLICATE_RESPONSE = {
  status: 201,
  body: {
    ok: true,
    data: {
      id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
      email: EMAIL,
      name: 'Someone',
    },
  },
};

async function submitRegistration(opts: {
  email?: string;
  password?: string;
  name?: string;
} = {}) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Name'), opts.name ?? 'Someone');
  await user.type(screen.getByLabelText('Email'), opts.email ?? EMAIL);
  await user.type(screen.getByLabelText('Password'), opts.password ?? GOOD_PASSWORD);
  await user.click(screen.getByRole('button', { name: /create account/i }));
}

/** Render the page against one API response and return its final markup. */
async function outcomeFor(response: { status: number; body: unknown }) {
  mockApi(response);
  const { container, unmount } = render(<RegisterPage />);
  await submitRegistration();
  await screen.findByRole('status');
  const html = container.innerHTML;
  const text = container.textContent ?? '';
  unmount();
  return { html, text };
}

beforeEach(() => {
  vi.clearAllMocks();
  calls = [];
});

describe('registration outcome is identical whether or not the address exists', () => {
  it('renders the same markup for a created account and an existing one', async () => {
    const created = await outcomeFor(CREATED_RESPONSE);
    const duplicate = await outcomeFor(DUPLICATE_RESPONSE);

    expect(duplicate.html).toBe(created.html);
    expect(duplicate.text).toBe(created.text);
  });

  it('shows the check-your-email screen on both paths', async () => {
    for (const response of [CREATED_RESPONSE, DUPLICATE_RESPONSE]) {
      mockApi(response);
      const { unmount } = render(<RegisterPage />);
      await submitRegistration();

      expect(await screen.findByRole('heading', { name: 'Check your email' })).toBeInTheDocument();
      expect(screen.getByText(EMAIL)).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Go to sign-in' })).toHaveAttribute(
        'href',
        '/login',
      );
      unmount();
    }
  });

  it('never redirects, so the destination cannot encode the outcome', async () => {
    for (const response of [CREATED_RESPONSE, DUPLICATE_RESPONSE]) {
      mockApi(response);
      const { unmount } = render(<RegisterPage />);
      await submitRegistration();
      await screen.findByRole('status');
      unmount();
    }

    expect(router.push).not.toHaveBeenCalled();
    expect(router.replace).not.toHaveBeenCalled();
    expect(router.refresh).not.toHaveBeenCalled();
  });

  it('never attempts a credentials sign-in, which is what used to leak', async () => {
    for (const response of [CREATED_RESPONSE, DUPLICATE_RESPONSE]) {
      mockApi(response);
      const { unmount } = render(<RegisterPage />);
      await submitRegistration();
      await screen.findByRole('status');
      unmount();
    }

    expect(nextAuth.signIn).not.toHaveBeenCalled();
  });

  it('makes the same single request on both paths', async () => {
    mockApi(CREATED_RESPONSE);
    const first = render(<RegisterPage />);
    await submitRegistration();
    await screen.findByRole('status');
    const onCreate = calls;
    first.unmount();

    calls = [];
    mockApi(DUPLICATE_RESPONSE);
    render(<RegisterPage />);
    await submitRegistration();
    await screen.findByRole('status');

    expect(calls).toHaveLength(1);
    expect(calls).toEqual(onCreate);
    expect(calls[0].url).toBe('/api/auth/register');
    expect(calls[0].method).toBe('POST');
  });

  it('does not render the account id the API returns', async () => {
    const duplicate = await outcomeFor(DUPLICATE_RESPONSE);

    expect(duplicate.html).not.toContain('f47ac10b');
    expect(duplicate.html).not.toContain('created-user-id');
  });

  it('keeps the sign-in link pointing at the submitted callback, not the outcome', async () => {
    // The link target comes from the URL, so it is the same on both paths.
    mockApi(DUPLICATE_RESPONSE);
    render(<RegisterPage />);
    await submitRegistration();
    await screen.findByRole('status');

    expect(screen.getByRole('link', { name: 'Go to sign-in' })).toHaveAttribute(
      'href',
      '/login',
    );
  });
});

/**
 * Which state the live password checklist shows for one rule.
 *
 * The met/unmet signal is carried only by the class, so the class is what is
 * asserted.
 *
 * ⚠️ This comment used to say the password field "renders no `errors.password`
 * message at all (unlike name and email)", and that was true until 2026-12-03.
 * It does render one now (docs/186 §5): pointing this screen at the shared
 * `passwordSchema` brought `.max(128)` with it, which the local copy did not
 * have, so an over-long password would have been blocked client-side with every
 * rule green and nothing shown. The checklist is still the whole of the
 * per-RULE feedback, which is what this helper reads.
 */
function passwordRuleState(label: string): 'met' | 'unmet' {
  return screen.getByText(label).className.includes('text-brand-green')
    ? 'met'
    : 'unmet';
}

describe('genuinely invalid submissions still get a specific error', () => {
  it('rejects a malformed address client-side without calling the API', async () => {
    // `someone@example` is deliberate: it satisfies the browser's own
    // `type="email"` constraint (jsdom enforces that one and would swallow the
    // submit event entirely for something like `not-an-email`, so the page
    // code would never run), while zod's stricter `.email()` rejects it. That
    // is the path where the page's own message is the only feedback.
    mockApi(CREATED_RESPONSE);
    render(<RegisterPage />);
    await submitRegistration({ email: 'someone@example' });

    expect(await screen.findByText('Enter a valid email')).toBeInTheDocument();
    expect(calls).toHaveLength(0);
    expect(screen.queryByRole('heading', { name: 'Check your email' })).not.toBeInTheDocument();
  });

  it('refuses a weak password and still names the rule that failed', async () => {
    mockApi(CREATED_RESPONSE);
    render(<RegisterPage />);

    // One character below the floor, and satisfying all three character
    // classes, so exactly one rule is unmet. Both the sample and the label it
    // asserts are DERIVED from the shared policy: this test used to submit
    // `'short1A'` against the literal label 'At least 10 characters', and when
    // the floor dropped to 6 (docs/186) that seven-character password became
    // VALID — the page would have submitted and the test would have been
    // measuring a successful registration while claiming to measure a refusal.
    const lengthRule = PASSWORD_RULES[0];
    const tooShort = `Aa1${'b'.repeat(PASSWORD_MIN_LENGTH - 1 - 3)}`;
    expect(tooShort).toHaveLength(PASSWORD_MIN_LENGTH - 1);

    await submitRegistration({ password: tooShort });

    // Blocked before any request, so the page cannot have claimed to send mail.
    expect(calls).toHaveLength(0);
    expect(screen.queryByRole('heading', { name: 'Check your email' })).not.toBeInTheDocument();

    // And the feedback is still per-rule, not a single generic refusal:
    // EXACTLY ONE rule is unmet, and it is the length one.
    //
    // Asserted by property, not by copy. These three used to be the literal
    // strings 'One uppercase letter' / 'One lowercase letter' / 'One digit', so
    // rewording any of them failed this test — a MUST-PASS mutation row caught
    // it (docs/160 §5.2, docs/163 §5.2). Reading the labels off PASSWORD_RULES
    // also means a reordered or added rule needs no edit here.
    const unmet = PASSWORD_RULES.filter((r) => passwordRuleState(r.label) === 'unmet');
    expect(unmet.map((r) => r.label)).toEqual([lengthRule.label]);
  });

  /**
   * The POSITIVE half, and the one that actually proves the floor moved: a
   * password of exactly the minimum is accepted BY THE SCREEN, reaches the
   * API verbatim, and is accepted by the SERVER's own schema.
   *
   * Refusing a 5-character password is not evidence that a 6-character one
   * works — before this change the screen carried its own `.min(10)`, so it
   * would have refused this password while `POST /api/auth/register` accepted
   * it, and no request would have been made. Asserting both ends in one test is
   * what makes "wired end-to-end" a measurement rather than a claim.
   */
  it('accepts a password of exactly the minimum and sends it to the API', async () => {
    mockApi(CREATED_RESPONSE);
    render(<RegisterPage />);

    const atFloor = `Aa1${'b'.repeat(PASSWORD_MIN_LENGTH - 3)}`;
    expect(atFloor).toHaveLength(PASSWORD_MIN_LENGTH);

    await submitRegistration({ password: atFloor });
    await screen.findByRole('status');

    // The screen did not block it, and sent exactly what was typed.
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toContain('/api/auth/register');
    expect(calls[0].body.password).toBe(atFloor);

    // Every rule reads met, so the checklist does not contradict the outcome.
    expect(PASSWORD_RULES.filter((r) => !r.test(atFloor))).toEqual([]);

    // And the SERVER would accept the very body that was sent. This is the
    // client/server agreement the local duplicate schema used to break.
    const server = serverRegisterSchema.safeParse(calls[0].body);
    expect(server.success).toBe(true);
  });

  /**
   * A password over the maximum is refused WITH A MESSAGE, not silently.
   *
   * This is the one behaviour change that came out of pointing the screen at
   * the shared schema: `passwordSchema` carries `.max(PASSWORD_MAX_LENGTH)` and
   * the local copy did not, so an over-long password went from "sent, and the
   * server's message displayed" to "blocked client-side, every checklist rule
   * green, nothing shown". The checklist has no maximum row to turn red, so the
   * message is the only possible feedback (docs/186 §5).
   */
  it('refuses a password over the maximum with a visible message', async () => {
    mockApi(CREATED_RESPONSE);
    render(<RegisterPage />);

    const tooLong = `Aa1${'b'.repeat(PASSWORD_MAX_LENGTH - 2)}`;
    expect(tooLong.length).toBeGreaterThan(PASSWORD_MAX_LENGTH);

    await submitRegistration({ password: tooLong });

    // Blocked before any request...
    expect(calls).toHaveLength(0);
    // ...every checklist rule reads met, which is exactly why a message is
    // required: there is no red row to explain the refusal.
    expect(PASSWORD_RULES.filter((r) => !r.test(tooLong))).toEqual([]);
    // ...and the user is told why.
    const alert = await screen.findByRole('alert');
    expect(alert.textContent ?? '').toMatch(new RegExp(String(PASSWORD_MAX_LENGTH)));
  });

  it('rejects a missing name', async () => {
    mockApi(CREATED_RESPONSE);
    render(<RegisterPage />);
    const user = userEvent.setup();
    await user.type(screen.getByLabelText('Email'), EMAIL);
    await user.type(screen.getByLabelText('Password'), GOOD_PASSWORD);
    await user.click(screen.getByRole('button', { name: /create account/i }));

    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(calls).toHaveLength(0);
  });

  it('surfaces a server-side 400 verbatim and does not claim an email was sent', async () => {
    mockApi({
      status: 400,
      body: {
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message:
            'This password has appeared in a known data breach. Please choose a different one.',
          field: 'password',
        },
      },
    });
    render(<RegisterPage />);
    await submitRegistration();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(
      'This password has appeared in a known data breach. Please choose a different one.',
    );
    expect(screen.queryByRole('heading', { name: 'Check your email' })).not.toBeInTheDocument();
    expect(nextAuth.signIn).not.toHaveBeenCalled();
  });

  it('falls back to a generic message when the API returns no message', async () => {
    mockApi({ status: 500, body: { ok: false } });
    render(<RegisterPage />);
    await submitRegistration();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Registration failed. Please try again.');
    expect(screen.queryByRole('heading', { name: 'Check your email' })).not.toBeInTheDocument();
  });
});
