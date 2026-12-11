# package.json changes

1. In `main/my-app` run (PowerShell; `npm.cmd` avoids the script-blocking issue):

    npm.cmd install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event cypress

2. Add these to the `"scripts"` block of `package.json`:

    "test": "jest",
    "test:coverage": "jest --coverage",
    "cy:open": "cypress open",
    "cy:run": "cypress run"

3. Commit `package.json` AND `package-lock.json` (CI uses `npm ci`, which needs the lock file).
