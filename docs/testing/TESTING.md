# Testing

Last updated: 16 December 2026

**This document explains what is tested in DishIT.**

## 1. Test types

| Type               | Tool                        | What it checks                                                                                                         | Location                                             |
| ------------------ | --------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Unit (API)         | Jest, database mocked       | Every API route: success, missing input (400), not found (404), server error (500), and that SQL uses bound parameters | `main/my-app/tests/api/`                           |
| Unit (UI)          | Jest, React Testing Library | Sign-in, sign-up validation, password reset and the search bar                                                         | `main/my-app/tests/components/`                    |
| Static / integrity | Jest                        | Every link, redirect and `fetch('/api/...')` in the source points at a page or route that exists                     | `main/my-app/tests/routes/route-integrity.test.js` |
| Integration        | Cypress (`cy.request`)    | The real server and the real MySQL database, with the seed data                                                        | `main/my-app/cypress/e2e/api.cy.js`                |
| Acceptance         | Cypress (browser)           | User journeys: browsing, searching, logging in, viewing a recipe, settings, profile                                    | `main/my-app/cypress/e2e/*.cy.js`                  |
| Linting            | ESLint                      | Code quality rules, run in CI                                                                                          | `npm run lint`                                     |
| Coverage           | Jest `--coverage`         | Which lines of the code the unit tests run                                                                             | `main/my-app/coverage/`                            |

Why these types: 

Unit tests are fast and need no database, so they run on every commit.

The integration and acceptance tests prove the pieces work together against a real database, which the mocked unit tests cannot.

The route-integrity test catches broken links after folders are renamed or moved.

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

CI screenshot of the green run.

![Testing-success](testing_images\TESTING\Testing-success.png)

## 4. Results

### Unit, component and integrity tests (run 11 December 2026)

- 14 test suites, 56 tests, all passing.

![Verbose test list](testing_images\TESTING\tests-verbose.png)

### Coverage (run 11 December 2026)

| Statements | Branches | Functions | Lines  |
| ---------- | -------- | --------- | ------ |
| 16.95%     | 20.83%   | 14.2%     | 17.44% |

![Coverage report](testing_images\TESTING\coverage-report.jpg)

What the numbers mean:

- All API routes are covered, with 100% of lines.
- Sign-in, sign-up, reset and the search bar are covered (91 to 100% of lines).
- Most pages and shared components (browse, search results, recipe view, edit and upload pages, settings, header, profile menu, theme and accessibility providers) have **no unit tests yet**. This is why the overall figure is low.
- `jest.config.mjs` sets a coverage floor of about 15% so that coverage cannot silently go down. The floor will be raised as tests are added.

### Cypress integration and acceptance tests

![1796964607141](testing_images/TESTING/int&accept.png)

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

- The Unit-test coverage is low (about 17%)
- No automated accessibility, performance or load tests.
- The tests use the seed data in `db/init/02_test_data.sql` (for example `user1@example.com`  and the Pasta recipe).
  - If the seed data changes, the Cypress tests **must be** **updated**.

## 7. Manual test cases

For behaviour that is not automated yet.

## 8. Test data

- Database schema and seed data are in `db/init/`.
   The seed users are `user1@example.com`, `user2@example.com`and an admin, `randomuser123@gmail.com`. 
   These are test accounts with fake data only.
- Real secrets (`AUTH_SECRET`, database passwords) are never committed. CI uses throwaway values.
