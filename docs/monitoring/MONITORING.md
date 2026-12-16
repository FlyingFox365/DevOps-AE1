# Monitoring and logging

This page explains how we check that DishIT is running, and how we find out what went wrong when it isn't.

## 1. Health check

The app has a health page at `/api/health`. It asks the database a very simple question. If the database answers, the page says everything is fine.

| Situation                 | Status code | Answer                                    |
| ------------------------- | ----------- | ----------------------------------------- |
| Database works            | 200         | `{"status":"ok","db":"connected"}`      |
| Database can't be reached | 503         | `{"status":"error","db":"unreachable"}` |

Live site: [https://devops-ae1.onrender.com/api/health](https://devops-ae1.onrender.com/api/health)

![Health page on the live site](monitoring_images/health-endpoint.png)

Render uses this page to check that the app is alive. We set it in Render under the service `DevOps-AE1`, then Settings, then Health Check Path, with the value `/api/health`.


![Health check setting in Render](monitoring_images/render-health-check.png)

## 2. Logs

Logs are the messages the app prints while it runs. We use two kinds:

- Error messages. When something fails, the API routes print a line with `console.error`, for example "Failed to find recipes".
- Request lines. Next.js prints one line for every request, with the method, the address, the status code and the time it took.

### On the live site

Render saves everything the app prints. To see it, open the Render dashboard, click `DevOps-AE1`, then click **Logs**.


![Logs in Render](monitoring_images/render-logs.png)

The **Metrics** tab shows CPU, memory and the number of requests. The **Events** tab lists every deploy.

![Metrics in Render](render-events.png)

### On your own computer

Start the database first, then run this from `main/my-app`:

```
npm run dev:log
```

This starts the app like normal and also saves everything it prints to a file in `docs/monitoring/logs/`. A new file is made each time, named with the date and time. Stop it with Ctrl+C.

These log files stay on your computer and **are not** committed to **Git**, because they can contain email addresses. 

## 3. How to read a log line

```
GET /api/getAllRecipes?orderBy=title&direction=ASC 200 in 33ms (next.js: 14ms, application-code: 19ms)
```

- `GET /api/getAllRecipes?...` is the request that came in.
- `200` is the result. Numbers starting with 2 mean OK, 4 means the request was wrong, 5 means the server had a problem.
- `33ms` is how long it took. Of that, `next.js` is the framework and `application-code` is our code and the database.

An error shows up as a `console.error` line, like `Failed to find recipes`, followed by the details. The request line next to it shows status `500`.

## 4. Who can see the logs

| Who                                 | How                                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------------------- |
| Developers on their own computer    | Run `npm run dev:log` and open the file in `docs/monitoring/logs/`                |
| People who look after the live site | Render dashboard (Logs, Metrics, Events). They need an invite to our Render workspace |
| Anyone                              | `/api/health` in a browser. No login needed                                         |
| Admin users inside the app          | There is no log page in the app. Logs are only in Render                              |

## 5. What to do when something breaks on the live site

1. Open `/api/health`. If it shows 503, the problem is the database.
2. Open the logs in Render and look for error lines and `500` requests around the time it broke.
3. Open Events in Render and check if a deploy happened just before the problem.
4. If a new deploy broke the site, roll back to the one before it in Render. This does not change the database.

## 6. Safety rules

- Logs must never contain passwords, login tokens or full request bodies. Our routes only log error messages.
- Don't put screenshots of Render's Environment page in the docs. It shows secret values.
- Don't reset the live database to fix a deploy or logging problem. It deletes real data.

## 7. Ideas for later

- Use a free uptime checker (for example **UptimeRobot**) that calls `/api/health` every few minutes and sends an email if it fails.
- Print logs as JSON with a time and a level, so they are easier to search.
- Add a filter to the logs so explicit data gets taken out and the logs goes on git (?)
- Add an admin page that shows recent actions from the `moderation_log` table.
