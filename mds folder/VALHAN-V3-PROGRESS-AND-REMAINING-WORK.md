# VALHAN MUSCLES --- V3 Progress & Remaining Work

**Document status:** Working handoff / continuation note\
**Project:** VALHAN MUSCLES\
**Current working branch:** `feature/valhan-ai-v3`\
**Target release branch:** `main`\
**Last reported state:** Codex stopped because its usage limit was
reached. The reported reset time was **2 January 2027, 19:33**.

> This document records the work and status reported so far. It does not
> claim that the production Worker has been deployed or that V3 has been
> released.

------------------------------------------------------------------------

## 1. V3 Goal

Complete the VALHAN AI assistant's production setup and release:

-   Keep the existing assistant experience and its Arabic/English
    support.
-   Run the assistant backend securely outside GitHub Pages.
-   Deploy a Cloudflare Worker that connects the website to the Gemini
    API.
-   Keep the local Node.js backend for development and testing.
-   Connect the deployed website to the production Worker.
-   Verify the complete production flow.
-   Safely release the completed V3 work through Git.

V3 is limited to completing the AI assistant and its production
integration. Broader website design, responsiveness, usability, and
public-readiness review are intended for **V4**.

------------------------------------------------------------------------

## 2. Work Completed / Confirmed

### 2.1 Existing assistant implementation

The project already contains the V3 assistant implementation and its
supporting files, including:

-   `js/init-head.js`
-   `js/features/assistant-loader.js`
-   `js/features/assistant.js`
-   `css/assistant.css`
-   `server.js`
-   `server/assistant-core.js`
-   `server/assistant-core.test.js`
-   `workers/assistant.js`
-   `workers/assistant.test.js`
-   `wrangler.toml`
-   `package.json`
-   `package-lock.json`

Existing capabilities reported in the project include:

-   Arabic and English support, including RTL/LTR handling.
-   Theme integration.
-   Session history and local feedback.
-   Mascot interactions.
-   Allowlisted navigation actions.
-   Request/payload limits.
-   Local fallback and Mock modes, which must be labelled honestly.
-   Fitness-domain boundaries and safe redirection of unrelated
    questions.
-   Secret-handling protections and input validation.

### 2.2 Local development and testing

The latest Codex report before the Cloudflare handoff confirmed:

-   The local Node.js backend returned successful responses.
-   Real Gemini responses were received in both English and Arabic
    during testing.
-   The local frontend displayed Gemini responses in both languages.
-   The project test suite passed **14/14 tests**.
-   Lint checks passed.
-   Build checks passed.
-   `wrangler deploy --dry-run` passed.
-   `@google/genai` version `3.7.0` was in use.
-   Project-local Wrangler dependency `^4.171.0` had been added to
    `package.json` and the lockfile.
-   A custom scan found no high-confidence credential literals in
    project source files.
-   `.env` remained ignored by Git and its value was not displayed.

**Important:** These are results from the latest reported local checks.
They do not prove that the production Worker is deployed or that the
public website is connected to it.

### 2.3 Cloudflare account connection and permissions

The following steps were reported as completed:

-   Cloudflare account was created.
-   Cloudflare Skills were installed.
-   Cloudflare MCP was registered in Codex.
-   OAuth authentication completed successfully.
-   Account identity checks succeeded.
-   A read-only authorization was completed.
-   The additional `workers-scripts.content_read` permission was
    successfully authorized.
-   Cloudflare Worker listing then succeeded.

### 2.4 Cloudflare resource inspection

The successful read-only Worker listing returned an empty list.

Therefore, at the time of the latest report:

-   No existing Worker was found in the selected Cloudflare account.
-   `valhan-ai-assistant` had **not** been created yet.
-   No production Worker URL had been confirmed.
-   No remote `VALHAN_GEMINI_KEY` secret had been verified.
-   No Worker deployment had been completed.

Codex also reported:

-   Wrangler was already authenticated.
-   The selected Cloudflare account did not yet have a `workers.dev`
    subdomain.
-   Cloudflare indicated that opening the account's **Workers & Pages**
    dashboard would create the default subdomain.
-   Codex opened the Workers & Pages dashboard, which showed no existing
    projects.

### 2.5 Git and preservation status

The latest reports confirmed:

-   The active branch was `feature/valhan-ai-v3`.
-   Existing assistant-related modifications were preserved.
-   No commit, push, merge, or production deployment was completed
    during the blocked release attempt.
-   The worktree contained nine existing assistant edits at the time of
    the earlier report; Wrangler dependency changes added two more
    modified project files.
-   The earlier branch comparison reported the feature branch as six
    commits ahead and one behind `origin/main`. This must be rechecked
    before release because the repository may have changed since that
    report.

------------------------------------------------------------------------

## 3. Current Blockers

### Blocker A --- Cloudflare Workers Admin permission

Read-only access is working, but creating a new Worker requires a write
permission.

Codex identified the next required permission as:

-   `workers-scripts.admin`

The intention is to request only the narrow Workers Admin permission
needed to create and deploy the project Worker, not Full Access.

**Status:** A request for this permission was initiated, but the
available report does not confirm that it was approved.

### Blocker B --- `workers.dev` subdomain

The Cloudflare account did not have a default `workers.dev` subdomain
when inspected.

Codex opened the Workers & Pages dashboard to trigger or complete the
account's initial setup.

**Status:** The dashboard was opened, but creation/availability of the
subdomain was not confirmed before Codex hit its usage limit.

### Blocker C --- Production deployment and secret

Because the Worker does not yet exist, the following remain unverified:

-   Worker creation.
-   Production deployment.
-   Production Worker URL.
-   Remote Gemini secret configuration.
-   Production health endpoint.
-   Public website-to-Worker communication.

------------------------------------------------------------------------

## 4. Remaining Work --- Required V3 Completion

Continue from the latest state. Do not restart completed work or discard
existing changes.

### Phase 1 --- Resume and verify Cloudflare access

1.  Check the current Codex Cloudflare MCP connection.
2.  Confirm that `workers-scripts.content_read` remains authorized.
3.  Check whether `workers-scripts.admin` was approved.
4.  If it was not approved, request only the required Workers Admin
    permission through the official authorization flow.
5.  Do not request Full Access.
6.  Confirm whether the account's `workers.dev` subdomain now exists.
7.  If the subdomain is still unavailable, identify the exact account
    setup action required and complete it only with the necessary
    authorization.

### Phase 2 --- Create and configure the production Worker

1.  Create the Worker named `valhan-ai-assistant`, following the
    existing `wrangler.toml` and project architecture.
2.  Use the existing implementation in `workers/assistant.js`; do not
    create an unrelated replacement.
3.  Configure only the required runtime settings and bindings.
4.  Add the Gemini API key as a Cloudflare Worker secret named
    `VALHAN_GEMINI_KEY`.
5.  Never print, log, commit, or expose the secret value.
6.  Do not ask the user to paste the key into chat.
7.  If the secret is not available in the authorized local environment,
    pause and request that the user add it through Cloudflare's secure
    secret interface. Never invent a value.
8.  Deploy the Worker.
9.  Record the confirmed production Worker URL.

### Phase 3 --- Connect the website

1.  Configure the frontend to use the deployed Worker URL through the
    project's intended configuration mechanism, such as
    `VALHAN_ASSISTANT_API`.
2.  Do not hard-code secrets in frontend files.
3.  Preserve GitHub Pages compatibility.
4.  Confirm that the frontend sends requests to the Worker correctly.
5.  Preserve Arabic/English behavior, RTL/LTR, theme integration,
    session history, and existing assistant interactions.
6.  Keep local Node.js development support working.

### Phase 4 --- Production verification and security

Verify the deployed system, not just local files:

-   Worker health endpoint responds as expected.
-   Arabic request receives a valid response.
-   English request receives a valid response.
-   Frontend can communicate with the production Worker.
-   Errors are handled gracefully.
-   Local Fallback and Mock states are labelled honestly.
-   Fitness-domain restrictions remain active.
-   Navigation actions remain allowlisted.
-   Request and payload limits remain active.
-   No API key or other secret is exposed in browser code, logs, Git
    history, or public responses.
-   CORS and allowed origins are configured appropriately for the
    published site.
-   No unrelated site content or exercise data has been removed or
    modified.

Run the relevant automated tests, lint, build, and Wrangler checks again
after any changes. Perform a real production smoke test after
deployment.

### Phase 5 --- Git release

Only after production verification succeeds:

1.  Inspect `git status` and preserve all existing user changes.
2.  Review the complete diff, including the Wrangler dependency and
    lockfile changes.
3.  Fetch and inspect the latest `origin/main`.
4.  Reconcile the `package.json` divergence carefully; do not blindly
    overwrite either branch.
5.  Integrate the latest `main` changes into the feature branch using a
    safe, non-destructive approach.
6.  Run tests, lint, build, and deployment validation again.
7.  Commit the intended V3 changes with a clear message.
8.  Push `feature/valhan-ai-v3`.
9.  Merge the completed feature into `main` using the repository's
    normal safe workflow.
10. Push `main`.
11. Verify the GitHub Pages deployment and test the public assistant
    again.

**Git safety rules:**

-   Never force-push.
-   Never rewrite published history.
-   Never discard uncommitted changes.
-   Never commit `.env`, API keys, or other secrets.
-   Do not delete unrelated features, content, images, or exercise data.
-   Do not claim the release is complete until the public website has
    been tested.

------------------------------------------------------------------------

## 5. V4 --- Work After V3

V4 is a separate whole-platform review and improvement phase. It should
begin after V3 has been released and verified.

Expected V4 scope:

-   Full website functionality audit.
-   Design and UI/UX review.
-   Responsive-layout checks across mobile, tablet, and desktop.
-   Fixing visual inconsistencies and layout issues.
-   Navigation and interaction review.
-   Accessibility and usability improvements.
-   Performance review.
-   SEO and metadata review where relevant.
-   Security and privacy review of the public-facing platform.
-   Content and exercise-data consistency checks.
-   Cross-browser testing.
-   Final assessment of whether the platform is ready for real users.

The previously noticed header horizontal overflow at a 390px viewport
belongs in the V4 responsive-design review unless it becomes a direct
blocker for the V3 assistant release.

V4 must not be treated as permission to remove existing platform
features or content without review.

------------------------------------------------------------------------

## 6. Important Project Constraints

-   Keep the project vanilla HTML, CSS, and JavaScript; do not introduce
    a framework as part of V3.
-   Keep the assistant within its fitness-related scope.
-   Keep the local Node.js backend for development.
-   Use Cloudflare Worker for the production backend connected to GitHub
    Pages.
-   Keep Gemini credentials server-side as secrets.
-   Do not expose credentials in client-side JavaScript.
-   Do not remove existing features, articles, exercise records, or
    assets to simplify deployment.
-   Do not modify exercise images or their paths as part of V3.
-   Do not reopen the removed `exercises-old` folder issue.
-   Do not expand V3 with new assistant features; the priority is
    deployment, integration, verification, and release.
-   Do not make paid-service changes or enable unnecessary services
    without explicit user approval.
-   Clearly report any action that requires user authorization.

------------------------------------------------------------------------

## 7. Definition of Done --- V3

V3 can be marked **RELEASED** only when all of the following are true:

-   [ ] Cloudflare Worker `valhan-ai-assistant` exists.
-   [ ] Worker is deployed successfully.
-   [ ] Production Worker URL is confirmed.
-   [ ] `VALHAN_GEMINI_KEY` is configured securely as a remote secret.
-   [ ] Published website is configured to call the production Worker.
-   [ ] Arabic and English production requests both work.
-   [ ] Public frontend-to-Worker integration is verified.
-   [ ] Security checks pass and no secret is exposed.
-   [ ] Automated tests, lint, build, and deployment checks pass.
-   [ ] Feature branch is committed and pushed.
-   [ ] Completed V3 is merged into `main` and pushed.
-   [ ] GitHub Pages deployment is verified.
-   [ ] Public assistant smoke test passes after release.

If any item remains incomplete, report the release as **BLOCKED** or
**PARTIALLY RELEASED**, and list the exact blocker. Do not mark V3
complete based only on local tests.

------------------------------------------------------------------------

## 8. Handoff Note for the Next Codex Session

Resume from the existing repository state and Cloudflare authorization
state. The latest known point is:

-   Cloudflare read-only Worker access succeeded.
-   The selected account returned zero Workers.
-   `valhan-ai-assistant` does not exist yet.
-   Wrangler is authenticated.
-   The Workers & Pages dashboard was opened to initialize the
    `workers.dev` setup.
-   A targeted `workers-scripts.admin` authorization was initiated but
    is not confirmed as approved.
-   Codex then stopped because the usage limit was reached.

**First action:** inspect the current authorization and account state
without repeating completed local checks. Then continue directly with
the next unfinished deployment step.

Do not restart the project, redo all previous audits, or ask the user to
repeat completed setup steps unless verification shows they are
genuinely necessary.
