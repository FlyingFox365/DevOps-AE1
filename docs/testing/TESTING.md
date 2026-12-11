# Testing

Last updated: 11 December 2026

This document explains what is tested in DishIT, why, how to run each kind of test, the results so far, the bugs the tests found, and the known gaps.

Items marked **TODO** are things still to be filled in once the test run has been done (a screenshot, a date, or a result).

## 1. Test types

| Type               | Tool                        | What it checks                                                                                                         | Location                                                 |
| ------------------ | --------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Unit (API)         | Jest, database mocked       | Every API route: success, missing input (400), not found (404), server error (500), and that SQL uses bound parameters | `main/my-app/__tests__/api/`                           |
| Unit (UI)          | Jest, React Testing Library | Sign-in, sign-up validation, password reset and the search bar                                                         | `main/my-app/__tests__/components/`                    |
| Static / integrity | Jest                        | Every link, redirect and `fetch('/api/...')` in the source points at a page or route that exists                     | `main/my-app/__tests__/routes/route-integrity.test.js` |
| Integration        | Cypress (`cy.request`)    | The real server and the real MySQL database, with the seed data                                                        | `main/my-app/cypress/e2e/api.cy.js`                    |
| Acceptance         | Cypress (browser)           | User journeys: browsing, searching, logging in, viewing a recipe, settings, profile                                    | `main/my-app/cypress/e2e/*.cy.js`                      |
| Linting            | ESLint                      | Code quality rules, run in CI                                                                                          | `npm run lint`                                         |
| Coverage           | Jest `--coverage`         | Which lines of the code the unit tests run                                                                             | `main/my-app/coverage/` (generated)                    |

Why these types: unit tests are fast and need no database, so they run on every commit. The integration and acceptance tests prove the pieces work together against a real database, which the mocked unit tests cannot. The route-integrity test catches broken links after folders are renamed or moved.

## 2. How to run

All commands run from `main/my-app`. On Windows PowerShell use `npm.cmd` if scripts are blocked.

**Unit, component and integrity tests (no database needed)**

```
npm test
```

List every test by name:

```
npm test -- --verbose
```

**Coverage report**

```
npm run test:coverage
```

Then open `main/my-app/coverage/lcov-report/index.html` in a browser.

**Integration and acceptance tests (Cypress)**

Needs the database with the seed data, the environment variables in `.env`/`.env.local` (including `AUTH_SECRET` and `AUTH_URL=http://localhost:3000`) and the built app running:

```
docker compose up -d db        (from the repository root)
npm run build
npm run start                  (in one terminal; see note below)
npm run cy:open                (in a second terminal; or: npm run cy:run)
```

Note: `next.config.mjs` uses `output: 'standalone'`, so `npm run start` prints a warning. Use `npm run dev` for local runs, or `node .next/standalone/server.js` after copying `public` and `.next/static` next to it.

**Lint**

```
npm run lint
```

## 3. Continuous integration

`.github/workflows/ci.yml` runs on every push and pull request:

1. **lint-and-unit**: installs dependencies, runs ESLint, runs the unit tests with coverage and uploads the coverage report as an artifact.
2. **e2e**: starts a MySQL 8 container, loads `db/init/*.sql`, builds and starts the app, then runs Cypress.

CI status: **TODO** (add the date and a screenshot of the green run).

![GitHub Actions run](ci-green-run.jpg)

## 4. Results

### Unit, component and integrity tests (run 11 December 2026)

- 14 test suites, 56 tests, all passing.

![Verbose test list](tests-verbose.jg)

### Coverage (run 11 December 2026)

| Statements | Branches | Functions | Lines  |
| ---------- | -------- | --------- | ------ |
| 16.95%     | 20.83%   | 14.2%     | 17.44% |

![Coverage report](coverage-report.jpg)

What the numbers mean:

- All API routes are covered, with 100% of lines.
- Sign-in, sign-up, reset and the search bar are covered (91 to 100% of lines).
- Most pages and shared components (browse, search results, recipe view, edit and upload pages, settings, header, profile menu, theme and accessibility providers) have **no unit tests yet**. This is why the overall figure is low.
- `jest.config.mjs` sets a coverage floor of about 15% so that coverage cannot silently go down. The floor will be raised as tests are added.

### Cypress integration and acceptance tests

Status: **TODO** (run `npm run cy:run` and record the result and date here).

![Cypress run](cypress-run.png)

## 5. Bugs and security problems found

| # | Problem                                                                                                                                                            | How it was found                                                     | Status                                                                                                                                                                                                |
| - | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 | After a successful login the user was sent to `/edit-profile`, a page that no longer exists (404). The page had moved to `/signed-in-only-pages/edit-profile`. | The route-integrity test failed and named the file and the bad link. | **Fixed.** The test now passes and acts as a regression test (`components/known-issues.test.js`).                                                                                             |
| 2 | `/api/email` and `/api/password` were public. Anyone could list every user's email and read a user's password for a given email.                               | Code review while preparing the tests.                               | **Fixed.** `auth.js` now reads the user from the database directly and the two routes were deleted. The Cypress integration test checks that both now return 404. Confirmed on the live site. |
| 3 | SQL injection: `/api/getAllRecipes` and `/api/getRecipeByEmail` put the `orderBy` and `direction` query parameters straight into the SQL text.             | Reading the code while writing the API tests.                        | **Open.** Documented with `it.failing` tests in `__tests__/api/known-issues.test.js`. Fix: allow only known column names and `ASC`/`DESC`, and return 400 otherwise.                    |
| 4 | `/api/getAllRecipes` returns private recipes (for example Secret Sauce and Grandma's Soup) because there is no `is_public` filter.                             | Comparing the seed data with the query.                              | **Open.** Documented with an `it.failing` test.                                                                                                                                               |
| 5 | `/api/updateUsernameThemeRole` accepts any email in the request body without checking who is logged in, so anyone can change another user's username and theme.  | Code review.                                                         | **Open.** Fix: take the email from the session.                                                                                                                                                 |
| 6 | Passwords are stored and compared as plain text.                                                                                                                   | Code review.                                                         | **Open.** Fix: hash with bcrypt.                                                                                                                                                                |

`it.failing` tests pass while the bug exists and start failing once it is fixed. They are then changed to normal tests so that the fix stays protected.

## 6. Known gaps

- Overall unit-test coverage is low (about 17%). The largest untested areas are listed in section 4.
- The Cypress tests were written but have not yet been verified in CI (see section 3).
- Several screens do not save anything yet (sign-up, password reset, recipe upload, recipe edit), so they can only be tested for validation behaviour.
- Comments, likes and favourites on the recipe page live in the browser only, so they cannot be tested end to end.
- No automated accessibility, performance or load tests.
- The tests use the seed data in `db/init/02_test_data.sql` (for example `user1@example.com` / `pass123` and the Pasta recipe). If the seed data changes, the Cypress tests must be updated.

## 7. Manual test cases

For behaviour that is not automated yet. Fill in the Result column when you run them.

| ID | Steps                                                      | Expected                                                | Result |
| -- | ---------------------------------------------------------- | ------------------------------------------------------- | ------ |
| M1 | Open the home page and sort by A-Z, Z-A, Newest and Oldest | The list reorders each time                             | TODO   |
| M2 | Log in with a wrong password                               | Error shown, stays on the sign-in page                  | TODO   |
| M3 | Log in as `user1@example.com` / `pass123`              | Lands on the Edit Profile page                          | TODO   |
| M4 | On Edit Profile, change the display name and save          | You are signed out; logging in again shows the new name | TODO   |
| M5 | Use the dark-mode button, then reload                      | The theme is remembered                                 | TODO   |
| M6 | Settings: change the UI scale and Reduce Motion            | The page updates and the setting is kept after reload   | TODO   |
| M7 | Open a recipe and send an empty comment                    | "Please don't leave the comment blank" appears          | TODO   |
| M8 | Search for a recipe name in lower case                     | Matching recipes are shown                              | TODO   |

## 8. Test data

- Database schema and seed data are in `db/init/`. The seed users are `user1@example.com` (pass123), `user2@example.com` (pass456) and an admin, `randomuser123@gmail.com` (pass789). These are test accounts with fake data only.
- Real secrets (`AUTH_SECRET`, database passwords) are never committed. CI uses throwaway values.
