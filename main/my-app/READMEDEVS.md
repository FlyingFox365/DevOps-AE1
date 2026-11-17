## NextJS Conventions

All Folders and Files should be written in Kebab Case. All code should be written in Pascal Case

node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
run this to get secret key. Put in in .env.local at my-app level like this:
AUTH_SECRET=your-secret-key