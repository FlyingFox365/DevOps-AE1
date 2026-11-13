## NextJS Conventions

All Folders and Files should be written in Kebab Case. All code should be written in Pascal Case

INTERFACING WITH THE DB:

In Visual Studio’s terminal, install the MySQL client library from main/my-app: npm install mysql2.
Create an API route at src/app/api/users/route.ts (or app/api/users/route.ts if there’s no src directory). Use mysql2/promise to create a connection pool from DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, and DB_NAME, then run SELECT id, username, email, role, status, created_at FROM users ORDER BY id. Return the rows as JSON. Don’t include password_hash.
In a page or client component, fetch /api/users and render the returned rows in an HTML table. Keep the MySQL credentials and database connection code out of browser-side code.
If Next.js runs directly on your Windows host rather than in the web container, use 127.0.0.1 for the database host and port 3307. Keep credentials in an untracked .env.local; don’t bake secrets into an image or commit them. If you rebuild/recreate the Compose app, use docker compose up --pull always --build -d.
The earlier users output showed password-like values in password_hash. Don’t display them; rotate those credentials and replace them with securely salted password hashes.


node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
run this to get secret key. Put in in .env.local at my-app level like this:
AUTH_SECRET=your-secret-key