import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';

// Credentials come from the environment so this suite can run against a
// deployed environment, where the admin password is NOT the local default.
// The fallbacks match what `npm run seed` writes when SEED_ADMIN_PASSWORD
// is unset, so a plain local run needs no setup.
const ADMIN_EMAIL    = process.env.E2E_ADMIN_EMAIL    || 'pcgallege@gmail.com';
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD || 'Admin@1234!';
const E2E_API        = process.env.E2E_API_URL        || 'http://localhost:5055/api';

test.describe('Admin Authentication Flow', () => {
  test('unauthenticated users are redirected to login', async ({ page }) => {
    // A fresh Playwright context has no refresh cookie (PF-147) and no session.
    await page.goto('/admin');
    // Should redirect to login
    await expect(page).toHaveURL('/admin/login');
  });

  test('admin login page displays the form', async ({ page }) => {
    await page.goto('/admin/login');
    // PF-109 — the Phase 2 heading is "Admin sign in" (the second word
    // is the outlined one). exact: true pins the copy; without it
    // Playwright matched the old casing by substring, case-insensitive,
    // and this line would have kept passing against either page.
    await expect(page.getByRole('heading', { name: 'Admin sign in', exact: true })).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  // PF-119 — Google sign-in. What this CAN cover: our button reaches our
  // API, which sends the browser to Google with every parameter the flow's
  // security rests on. What it CANNOT: Google's consent screen, and the
  // callback → handoff → session leg after it (real Google cannot be driven
  // by a test). That leg is covered by backend google.auth.test.js with
  // real ID-token verification, and by the owner's manual round trip.
  test('CONTINUE WITH GOOGLE sends the browser to Google with PKCE, state and nonce', async ({ page }) => {
    // ⚠️ Intercept OUR start route, not accounts.google.com: page.route
    // never sees a redirect hop, so a handler on Google's host is skipped
    // and the browser really goes to Google (measured — the first version
    // of this test landed on Google's "invalid_client" page). Fetch the
    // real API response WITHOUT following the 302 and read where it points.
    let googleUrl = null;
    await page.route('**/api/auth/google/start**', async (route) => {
      const response = await route.fetch({ maxRedirects: 0 });
      expect(response.status()).toBe(302);
      googleUrl = new URL(response.headers().location);
      return route.fulfill({ status: 200, contentType: 'text/html', body: '<p>stub google</p>' });
    });

    await page.goto('/admin/login');
    await page.getByRole('link', { name: 'CONTINUE WITH GOOGLE', exact: true }).click();
    await expect(page.getByText('stub google')).toBeVisible();

    expect(googleUrl).not.toBeNull();
    expect(googleUrl.origin).toBe('https://accounts.google.com');
    const p = googleUrl.searchParams;
    expect(p.get('response_type')).toBe('code');
    expect(p.get('scope')).toBe('openid email');
    expect(p.get('code_challenge_method')).toBe('S256');
    expect(p.get('code_challenge')).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(p.get('state')).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(p.get('nonce')).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(p.get('redirect_uri')).toMatch(/\/api\/auth\/google\/callback$/);
    expect(p.get('client_id')).toBeTruthy();
  });

  test('a refused Google sign-in comes back as a readable error, password door intact', async ({ page }) => {
    await page.goto('/admin/login#google_error=not_allowed');
    await expect(page.getByRole('alert')).toHaveText(/isn't an admin account/);
    // The fragment is wiped once read.
    await expect(page).toHaveURL(/\/admin\/login$/);
    await expect(page.locator('input[type="email"]')).toBeVisible();
  });

  test('wrong credentials show error message', async ({ page }) => {
    await page.goto('/admin/login');
    await page.fill('input[type="email"]',    'wrong@email.com');
    await page.fill('input[type="password"]', 'wrongpassword');
    await page.click('button[type="submit"]');

    await expect(page.getByText(/incorrect email or password/i)).toBeVisible({ timeout: 5000 });
  });

  test('correct credentials log in and redirect to dashboard', async ({ page }) => {
    await page.goto('/admin/login');
    await page.fill('input[type="email"]',    ADMIN_EMAIL);
    await page.fill('input[type="password"]', ADMIN_PASSWORD);
    await page.click('button[type="submit"]');

    // Should redirect to /admin after successful login
    await expect(page).toHaveURL('/admin', { timeout: 8000 });
    await expect(page.getByRole('heading', { name: 'Overview' })).toBeVisible();
  });

  // PF-107 renamed this control and moved it. The Phase 1 sidebar had a
  // "View Site" link that opened a new tab; the rebuilt shell has the
  // prototype's "↗ HOME" in the header and "← BACK TO HOME PAGE" in the
  // new footer, both same-tab react-router links. The feature moved, it
  // did not disappear — which is exactly the case where a stale E2E
  // assertion goes red while every unit test stays green.
  test('the shell offers a way back to the public site', async ({ page }) => {
    await page.goto('/admin/login');
    await page.fill('input[type="email"]',    ADMIN_EMAIL);
    await page.fill('input[type="password"]', ADMIN_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/admin');

    // exact: true — getByRole matches by SUBSTRING in Playwright, and
    // "HOME" is contained in "BACK TO HOME PAGE". Without it this is a
    // strict-mode violation, not a pass.
    const home = page.getByRole('link', { name: '↗ HOME', exact: true });
    await expect(home).toBeVisible();
    await expect(home).toHaveAttribute('href', '/?nosplash=1');

    const back = page.getByRole('link', { name: '← BACK TO HOME PAGE', exact: true });
    await expect(back).toHaveAttribute('href', '/?nosplash=1');
  });

  test('the shell shows the signed-in account, not a hardcoded address', async ({ page }) => {
    await page.goto('/admin/login');
    await page.fill('input[type="email"]',    ADMIN_EMAIL);
    await page.fill('input[type="password"]', ADMIN_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/admin');

    // Scoped to the header: the footer's session column shows the same
    // address, so an unscoped locator is a strict-mode violation.
    await expect(
      page.locator('header').getByText(ADMIN_EMAIL, { exact: true }),
    ).toBeVisible();
  });

  // PF-110. The Overview's four stat cards and the sidebar badges read
  // ONE request, GET /api/dashboard/stats. This drives the real endpoint
  // against the seeded e2e database rather than a stub, so a route that
  // 401s, a badge that stays blank, or a card that never leaves its
  // skeleton all fail here and nowhere in the unit suite.
  test('the overview shows the dashboard counts from one request', async ({ page, request }) => {
    // Sprint 16 close — a message for the Messages check at the end of this
    // test, sent BEFORE the sign-in so the first load already has it. Through
    // the real public route (mail is off under E2E, so nothing is emailed).
    // The token makes it findable among messages left by earlier runs: the
    // seed does not wipe Contact.
    const token = `e2e-${Date.now()}`;
    const sent = await request.post(`${E2E_API}/contact`, {
      data: { name: 'E2E Visitor', email: 'e2e.visitor@example.com', message: `Hello from the browser test ${token}.` },
    });
    expect(sent.status()).toBe(201);

    const statsRequests = [];
    page.on('request', (r) => {
      if (r.url().includes('/api/dashboard/stats')) statsRequests.push(r.url());
    });

    await page.goto('/admin/login');
    await page.fill('input[type="email"]',    ADMIN_EMAIL);
    await page.fill('input[type="password"]', ADMIN_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/admin');

    // Every card's value is a digit once the request lands. Scoped to
    // main: the sidebar repeats "Projects" / "Skills" as nav labels.
    const main = page.getByRole('main');
    for (const label of ['PROJECTS', 'SKILLS', 'PUBLISHED POSTS', 'UNREAD MESSAGES']) {
      const card = main.getByText(label, { exact: true }).locator('..');
      await expect(card).toHaveText(/[0-9]+/);
    }

    // The seed writes projects and skills, so those two badges carry a
    // number; Overview and About never do (the prototype's own choice).
    const nav = page.getByRole('navigation', { name: 'Admin sections' });
    await expect(nav.getByRole('button', { name: /Projects/ })).toHaveText(/[1-9][0-9]*/);
    await expect(nav.getByRole('button', { name: /Skills/ })).toHaveText(/[1-9][0-9]*/);
    await expect(nav.getByRole('button', { name: /Overview/ })).not.toHaveText(/[0-9]/);

    // One call feeds the cards, the badges and the footer — not one each.
    expect(statsRequests).toHaveLength(1);

    // Sprint 16 close — Messages had no E2E coverage (PF-154 Outstanding).
    // Folded in here, not a new test: every sign-in spends the authLimiter
    // budget. Inbox → search → card → big view (?message=) → close → SENT box.
    await nav.getByRole('button', { name: /Messages/ }).click();
    const inbox = page.getByRole('region', { name: 'Messages', exact: true });
    await inbox.getByRole('textbox', { name: 'Search messages', exact: true }).fill(token);
    await inbox.getByRole('button', { name: 'Open message from E2E Visitor', exact: true }).click();

    const view = page.getByRole('dialog');
    await expect(view.getByRole('heading', { name: 'E2E Visitor', exact: true })).toBeVisible();
    await expect(view.getByText(`Hello from the browser test ${token}.`, { exact: true })).toBeVisible();
    await expect(page).toHaveURL(/[?&]message=/);   // the big view is shareable by address
    await view.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(view).toHaveCount(0);
    await expect(page).not.toHaveURL(/[?&]message=/);

    // SENT: its own box, by address (`?box=sent`). Replies need real mail, so
    // this run proves the box opens and answers, not a reply round trip.
    await page.getByRole('group', { name: 'Messages box' }).getByRole('button', { name: /^SENT/ }).click();
    await expect(page).toHaveURL(/[?&]box=sent/);
    await expect(page.getByRole('region', { name: 'Sent replies', exact: true })).toBeVisible();
  });

  test('the overview quick actions land on their panels', async ({ page }) => {
    await page.goto('/admin/login');
    await page.fill('input[type="email"]',    ADMIN_EMAIL);
    await page.fill('input[type="password"]', ADMIN_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/admin');

    // + NEW POST is the one that needs more than a tab switch: the blog
    // panel mounts in list view and must arrive with its editor open.
    await page.getByRole('button', { name: '+ NEW POST', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Blog', exact: true })).toBeVisible();
    // PF-115: the prototype's casing, `New post` (Admin.dc.html:1191).
    await expect(page.getByRole('heading', { name: 'New post', exact: true })).toBeVisible();

    // Back to the overview by the sidebar, then a plain tab-switch action.
    await page.getByRole('navigation', { name: 'Admin sections' })
      .getByRole('button', { name: /Overview/ }).click();
    await page.getByRole('button', { name: 'EDIT PROFILE', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'About', exact: true })).toBeVisible();

    // PF-131. Folded into this test, not a new one: every sign-in spends the
    // authLimiter budget. Settings is reached from the sidebar, and its Account
    // card names the address this login typed — through the real /auth/me.
    await page.getByRole('navigation', { name: 'Admin sections' })
      .getByRole('button', { name: /Settings/ }).click();
    await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible();
    const account = page.getByRole('region', { name: 'Account', exact: true });
    await expect(account.getByText(`SIGNED IN AS ${ADMIN_EMAIL}`, { exact: true })).toBeVisible();   // folded
    await account.getByRole('button', { name: /VIEW DETAILS/ }).click();   // PF-135: the fold
    await expect(account.getByText('Signed in as', { exact: true }).locator('xpath=following-sibling::dd'))
      .toHaveText(ADMIN_EMAIL);

    // PF-124. A wrong current password, through the real server: refused
    // with its own sentence (a 400, never a 401) and the session survives.
    // Nothing is changed — the e2e password stays the seed's.
    const password = page.getByRole('region', { name: 'Password', exact: true });
    await password.getByRole('button', { name: /CHANGE PASSWORD/ }).click();   // the fold
    await password.getByLabel('Current password', { exact: true }).fill('not the password');
    await password.getByLabel('New password', { exact: true }).fill('a long new pass phrase');
    await password.getByLabel('Repeat new password', { exact: true }).fill('a long new pass phrase');
    await password.getByRole('button', { name: 'SEND CODE', exact: true }).click();
    await expect(password.getByText('Your current password is wrong.', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible();

    // PF-135. A REAL backup file through the browser, then restore THAT file:
    // check → preview → password → one transaction on the server. The content
    // is the same before and after (ids and dates kept), so later specs still
    // see the seed; the e2e database gains one safety copy (the newest 3 kept).
    const backupCard = page.getByRole('region', { name: 'Backup', exact: true });
    const dialog = page.getByRole('dialog');
    await backupCard.getByRole('button', { name: /BACKUP & RESTORE/ }).click();   // the fold
    await backupCard.getByRole('button', { name: 'DOWNLOAD BACKUP', exact: true }).click();
    await dialog.getByLabel('Your password', { exact: true }).fill(ADMIN_PASSWORD);
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      dialog.getByRole('button', { name: 'DOWNLOAD', exact: true }).click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/^portfolio-backup-\d{4}-\d{2}-\d{2}\.json$/);
    // Saved under its own name: the card only accepts a .json file.
    const saved = test.info().outputPath(download.suggestedFilename());
    await download.saveAs(saved);
    const backup = JSON.parse(await readFile(saved, 'utf8'));
    expect(backup.format).toBe('portfolio-backup');
    expect(backup.counts.projects).toBeGreaterThan(0);
    await expect(backupCard.getByRole('alert')).toHaveCount(0);   // the self-check: restorable

    await backupCard.locator('input[type="file"]').setInputFiles(saved);
    await expect(dialog.getByText(`${backup.counts.projects} projects · ${backup.counts.skills} skills`, { exact: false })).toBeVisible();
    await dialog.getByLabel('Your password', { exact: true }).fill(ADMIN_PASSWORD);
    await dialog.getByRole('button', { name: 'RESTORE', exact: true }).click();
    // A restore is ~26 sequential steps in ONE transaction. Locally against
    // Atlas (Colombo → Mumbai) that measured 4–5 s, past expect's 5 s default;
    // in production the API sits beside the database (PF-128). The client
    // allows 60 s and shows RESTORING… meanwhile.
    await expect(page.getByText(/^Site restored from the backup of /)).toBeVisible({ timeout: 30_000 });
    await expect(backupCard.getByRole('list', { name: 'Safety copies' }).getByRole('listitem').first()).toBeVisible();

    // The same content after the restore: the sidebar counts (refetched by
    // the restore) match the file. Not by opening a panel — the Password card
    // above is still dirty, so the unsaved-changes guard would hold the exit.
    const nav = page.getByRole('navigation', { name: 'Admin sections' });
    await expect(nav.getByRole('button', { name: `Projects ${backup.counts.projects}`, exact: true })).toBeVisible();
    await expect(nav.getByRole('button', { name: `Skills ${backup.counts.skills}`, exact: true })).toBeVisible();
  });
});

// ── PF-118 batch 2 — leaving unsaved work asks first ────────────────────────
// In THIS file, not a new spec: CI's credential-scan allows the seed password
// only in seed.js, e2e/admin.spec.js and postman/, and these tests sign in.
// None of them saves anything — every path is Keep or Discard — so the e2e
// database is not written to.
test.describe('Unsaved changes guard (PF-118 batch 2)', () => {
  const signIn = async (page) => {
    // Start on the home page so the browser's Back has somewhere to go.
    await page.goto('/?nosplash');
    await page.goto('/admin/login');
    await page.fill('input[type="email"]',    ADMIN_EMAIL);
    await page.fill('input[type="password"]', ADMIN_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/admin');
  };
  const nav = (page) => page.getByRole('navigation', { name: 'Admin sections' });
  const openProjectsAndType = async (page) => {
    await nav(page).getByRole('button', { name: /Projects/ }).click();
    await page.getByLabel('Title', { exact: true }).fill('E2E unsaved idea');
  };
  const dialog = (page) => page.getByRole('dialog');

  // ⚠️ ONE sign-in for these three checks, on purpose. authLimiter (10 logins /
  // 15 min) is live under E2E, and five separate sign-ins pushed a repeated run
  // into "Too many login attempts" — measured 2026-10-12. A shared storageState
  // is NOT an option: the refresh token ROTATES, and replaying a used one trips
  // reuse detection and revokes the whole session family.
  test('in-app exits: zero case, panel switch (KEEP / DISCARD) and ↗ HOME', async ({ page }) => {
    await signIn(page);

    // Zero case first: nothing typed → panels switch with no question.
    await nav(page).getByRole('button', { name: /Projects/ }).click();
    await nav(page).getByRole('button', { name: /Skills/ }).click();
    await expect(dialog(page)).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Skills', exact: true })).toBeVisible();

    // A half-typed project, then a panel switch: asked; KEEP keeps the typing.
    await openProjectsAndType(page);
    await nav(page).getByRole('button', { name: /Skills/ }).click();
    await expect(dialog(page)).toContainText('Your new project has changes');
    await dialog(page).getByRole('button', { name: 'KEEP EDITING', exact: true }).click();
    await expect(dialog(page)).toHaveCount(0);
    await expect(page.getByLabel('Title', { exact: true })).toHaveValue('E2E unsaved idea');

    // ↗ HOME (a router link) is held too.
    await page.getByRole('link', { name: '↗ HOME', exact: true }).click();
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole('button', { name: 'KEEP EDITING', exact: true }).click();
    await expect(page).toHaveURL('/admin');

    // DISCARD actually goes.
    await nav(page).getByRole('button', { name: /Skills/ }).click();
    await dialog(page).getByRole('button', { name: 'DISCARD & LEAVE', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Skills', exact: true })).toBeVisible();
  });

  test('the browser Back button is held while dirty', async ({ page }) => {
    await signIn(page);
    // ⚠️ Build the history IN-APP. `page.goto` loads a new DOCUMENT, and Back
    // across documents is a real browser navigation React cannot intercept —
    // that case gets the browser's own beforeunload prompt (the next test).
    // Back WITHIN the app is a popstate, and that is what the dialog holds.
    await page.getByRole('link', { name: '↗ HOME', exact: true }).click();
    await page.waitForURL(/\/\?nosplash/);
    await page.getByRole('link', { name: 'ADMIN', exact: true }).click();
    await page.waitForURL('/admin');
    await openProjectsAndType(page);

    await page.goBack();
    await expect(dialog(page)).toBeVisible();
    await expect(page).toHaveURL('/admin');
    await dialog(page).getByRole('button', { name: 'DISCARD & LEAVE', exact: true }).click();
    // The home page drops `?nosplash` from the URL once it has read it.
    await expect(page).not.toHaveURL(/\/admin/);
  });

  test('closing the tab while dirty raises the browser prompt', async ({ page }) => {
    await signIn(page);
    await openProjectsAndType(page);

    const prompt = new Promise((resolve) => page.once('dialog', async (d) => {
      resolve(d.type());
      await d.accept();
    }));
    await page.close({ runBeforeUnload: true });
    expect(await prompt).toBe('beforeunload');
  });
});

// PF-140 — the whole loop in a real browser, against the real server, with
// Chromium's own virtual authenticator standing in for the fingerprint reader:
// the browser's WebAuthn, the real signature, the real checks. Nothing is mocked.
// In this file because CI's credential scan allows the fixture password only here.
test.describe('Passkeys (PF-140)', () => {
  const openSettings = async (page) => {
    await page.getByRole('navigation', { name: 'Admin sections' })
      .getByRole('button', { name: /Settings/ }).click();
    await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible();
  };

  const signOut = async (page) => {
    await page.getByRole('button', { name: /SIGN OUT/ }).first().click();
    await expect(page).toHaveURL(/\/admin\/login/);
  };

  test('add a passkey, sign out, sign in with it, remove it, and it stops working', async ({ page, context }) => {
    // A device with a fingerprint reader that always says "yes, it's them".
    const cdp = await context.newCDPSession(page);
    await cdp.send('WebAuthn.enable');
    await cdp.send('WebAuthn.addVirtualAuthenticator', {
      options: {
        protocol: 'ctap2',
        transport: 'internal',
        hasResidentKey: true,
        hasUserVerification: true,
        isUserVerified: true,
        automaticPresenceSimulation: true,
      },
    });

    await page.goto('/admin/login');
    await page.fill('input[type="email"]',    ADMIN_EMAIL);
    await page.fill('input[type="password"]', ADMIN_PASSWORD);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/admin', { timeout: 8000 });

    // ── Add: password first, then its own press ────────────────────────────
    await openSettings(page);
    const card = page.getByRole('region', { name: 'Passkeys', exact: true });
    const dialog = page.getByRole('dialog');
    await card.getByRole('button', { name: /MANAGE PASSKEYS/ }).click();

    await card.getByRole('button', { name: '+ ADD A PASSKEY', exact: true }).click();
    await dialog.getByLabel('Your password', { exact: true }).fill('not the password');
    await dialog.getByRole('button', { name: 'CONTINUE', exact: true }).click();
    await expect(dialog.getByText('Your password is wrong.', { exact: true })).toBeVisible();

    await dialog.getByLabel('Your password', { exact: true }).fill(ADMIN_PASSWORD);
    await dialog.getByRole('button', { name: 'CONTINUE', exact: true }).click();
    await dialog.getByRole('button', { name: 'CREATE PASSKEY', exact: true }).click();
    await expect(dialog).toBeHidden();

    const rows = card.getByRole('list', { name: 'Your passkeys' }).getByRole('listitem');
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText('NOT USED YET');

    // ── Sign in with it: no address, no password ───────────────────────────
    await signOut(page);
    await page.getByRole('button', { name: 'SIGN IN WITH A PASSKEY', exact: true }).click();
    await expect(page).toHaveURL('/admin', { timeout: 8000 });

    await openSettings(page);
    const account = page.getByRole('region', { name: 'Account', exact: true });
    await account.getByRole('button', { name: /VIEW DETAILS/ }).click();
    await expect(account.getByText('Signed in with', { exact: true }).locator('xpath=following-sibling::dd'))
      .toHaveText('Passkey');
    await expect(account.getByText('Sign-in methods', { exact: true }).locator('xpath=following-sibling::dd'))
      .toContainText('Passkey');

    // ── Survives a reload: the same session and cookie as any other door ───
    await page.reload();
    await expect(page.getByRole('heading', { name: /Overview|Settings/ }).first()).toBeVisible();
    await expect(page).toHaveURL(/\/admin/);
    await expect(page).not.toHaveURL(/login/);

    // ── Remove it ──────────────────────────────────────────────────────────
    await openSettings(page);
    await card.getByRole('button', { name: /MANAGE PASSKEYS/ }).click();
    await expect(rows.first()).toContainText('LAST USED');
    await rows.first().getByRole('button', { name: 'REMOVE', exact: true }).click();
    await dialog.getByLabel('Your password', { exact: true }).fill(ADMIN_PASSWORD);
    await dialog.getByRole('button', { name: 'REMOVE', exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(card.getByRole('list', { name: 'Your passkeys' })).toBeHidden();

    // ── The device still holds it, and the site now refuses it ─────────────
    await signOut(page);
    await page.getByRole('button', { name: 'SIGN IN WITH A PASSKEY', exact: true }).click();
    await expect(page.getByRole('alert')).toContainText("We couldn't sign you in with that passkey.");
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test('a browser with no passkey on it: closing the prompt is a quiet notice', async ({ page, context }) => {
    const cdp = await context.newCDPSession(page);
    await cdp.send('WebAuthn.enable');
    // No fingerprint check available and no stored key: the browser ends the
    // attempt with the same answer as the person pressing Cancel.
    await cdp.send('WebAuthn.addVirtualAuthenticator', {
      options: {
        protocol: 'ctap2',
        transport: 'internal',
        hasResidentKey: true,
        hasUserVerification: true,
        isUserVerified: false,
        automaticPresenceSimulation: true,
      },
    });

    await page.goto('/admin/login');
    await page.getByRole('button', { name: 'SIGN IN WITH A PASSKEY', exact: true }).click();
    await expect(page.getByRole('status').filter({ hasText: 'Passkey sign-in was cancelled.' })).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('alert')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'SIGN IN WITH A PASSKEY', exact: true })).toBeEnabled();
  });
});
