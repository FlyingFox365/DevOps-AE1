# Monitoring and logging

Last updated: 11 December 2026

Items marked **TODO** need a screenshot or a check on the live site.

## 1. Health check

`GET /api/health` runs `SELECT 1` against the database.

- Healthy: status 200 and `{"status":"ok","db":"connected"}`
- Database unreachable: status 503 and `{"status":"error","db":"unreachable"}`

Live site: [https://devops-ae1.onrender.com/api/health](https://devops-ae1.onrender.com/api/health)

![Health endpoint on the live site](health-endpoint.png)

Render can call this path regularly to decide whether the service is healthy. Setting: Render, service `DevOps-AE1`, Settings, Health Check Path = `/api/health`. Status: **TODO** (check that it is set and add a screenshot).

![Render health check setting](render-health-check.png)

## Linting

ESLint (`npm run lint`) runs in CI. The first run on 11 December 2026 reported 23 errors and 15 warnings. Result after the fixes below: **0 errors, 20 warnings**.

Fixed:

- `settings-page/page.js`: the component was named `settings` (lowercase), so React did not treat it as a component and hooks in it were invalid. Renamed to `Settings`.
- `header.js`: replaced a plain `<a href="/">` with Next's `<Link>`.
- ESLint was scanning the generated `coverage/` folder. It is now ignored.

Two rules were relaxed in `eslint.config.mjs`. This was a deliberate choice to get a passing baseline without rewriting every page before the deadline:

| Rule                                | Setting             | Why                                                                                                                                                                         |
| ----------------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `react/no-unescaped-entities`     | off                 | 11 places have a plain `'` or `"` inside JSX text, for example "Don't have an account?". This is cosmetic and does not cause bugs.                                      |
| `react-hooks/set-state-in-effect` | warning (was error) | 10 places call `setState` directly inside `useEffect`, mostly to copy the session or `localStorage` into state. The code works, but the pattern should be refactored. |

### Remaining warnings (technical debt)

| Count | Warning                                                                                           | What to do later                                                                                                                      |
| ----- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 10    | `set-state-in-effect` (providers and pages)                                                     | Read `localStorage` and the session without an extra state update, for example with lazy initial state or `useSyncExternalStore`. |
| 4     | `window.location.href` used for internal navigation in `profile-menu.js` and the sign-in page | Use `useRouter().push()` or `<Link>`.                                                                                             |
| 6     | `<img>` used instead of `next/image` in the recipe pages                                      | Switch to `<Image />`.                                                                                                              |


## 2. Application logs

The app writes to the console:

- API routes log failures with `console.error`, for example "Failed to find recipes" and "Login lookup failed".
- Next.js logs every request: method, path, status code and timing.
- Next.js logs development hints, for example image size warnings, marked `[browser]`.

### On the live site (Render)

Render collects the console output. Open the Render dashboard, then `DevOps-AE1`, then **Logs**.

![Render logs](render-logs.png)

Render's **Metrics** tab shows CPU, memory and request counts, and **Events** shows every deploy.

![Render metrics](render-metrics.png)

### On a developer's computer

From `main/my-app`, with the database running (`docker compose up -d db`):

```
npm run dev:log
```

This starts the dev server, shows the output in the terminal and saves a copy to `docs/monitoring/logs/dev-<date-time>.log`. The folder is created automatically and a new file is made on every run. Stop with Ctrl+C. The script is `main/my-app/logging/dev-with-logs.mjs`.

The raw log files stay on each developer's computer and are not committed (they can contain emails and error details). A cleaned example is in [example-logs.txt](example-logs.txt).

## 3. Reading a log line

```
GET /api/getAllRecipes?orderBy=title&direction=ASC 200 in 33ms (next.js: 14ms, application-code: 19ms)
```

- `GET /api/getAllRecipes?...` is the request.
- `200` is the status code (2xx ok, 4xx client problem, 5xx server problem).
- `33ms` is the total time. `next.js` is framework time and `application-code` is our code and the database.

An error looks like a `console.error` line such as `Failed to find recipes` followed by the error details, and the request line shows status `500`.

## 4. Who can see the logs

| Who                                   | How                                                                              |
| ------------------------------------- | -------------------------------------------------------------------------------- |
| Developers (locally)                  | `npm run dev:log`, then read the file in `docs/monitoring/logs/`             |
| Whoever looks after the live site     | Render dashboard: Logs, Metrics, Events. Needs an invite to the Render workspace |
| Anyone                                | `/api/health` in a browser, no login needed                                    |
| In-app admin users (`role = admin`) | No log view exists in the app. Logs are viewed in Render                         |

## 5. How to investigate a problem on the live site

1. Open `/api/health`. If it returns 503, the database is the problem.
2. Open Render, Logs, and look for `console.error` lines and `5xx` request lines around the time of the problem.
3. Open Render, Events, and check whether a deploy happened just before.
4. If a new deploy broke the site, roll back to the previous deploy in Render. This does not touch the database.

## 6. Security notes

- Logs must not contain passwords, session tokens or full request bodies. The current routes log only error messages.
- Screenshots of Render must not show the Environment page, because it contains secrets.
- Do not reset the live database to fix a logging or deploy problem. It deletes live data.

## 7. Possible improvements

- An external uptime monitor (for example UptimeRobot) that calls `/api/health` every few minutes and sends an email when it fails.
- Structured logs (JSON with a timestamp and level) for easier searching.
- An admin page in the app that shows recent moderation actions from the `moderation_log` table.
