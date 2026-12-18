# DishIT
[Checkout the official deployed site!](https://devops-ae1.onrender.com/)

## Project Documentation

- [Testing](testing/TESTING.md): test plan, how to run each type, results, bugs found, known gaps
- [Monitoring and Logging](monitoring/MONITORING.md): health checks, logs, who can see them

## Project Overview

DishIT is a recipe-sharing web application designed to let users browse, create, manage and share recipes.

The project aimed to demonstrate our team's DevOps skills by showcasing how we worked together to develop and deploy a website while overcoming challenges similar to those encountered in a professional environment.

Our aim was to provide users with a platform to share their recipes and build a community based on supporting one another.

## Features

### Users

Logged-in and logged-out users visiting the website are taken to the homepage. While this remains the same for both, their access to features differs, with logged-out users only able to browse recipes, whereas logged-in users have access to all features. A user commonly used for testing features is VeganVicky: \
Email: _Vicky@example.com_ \
Password: _pass333_


### Browsing Recipes

Both logged-in and logged-out users can browse recipes by scrolling through the available recipe images. They can also use the sorting options to organise recipes by A–Z, Z–A, Most Liked, Newest and Oldest, making it easier to find specific recipes.

Users interested in a particular recipe can select the View button assigned to its image to access further details. This takes them to the individual recipe page, where they can view the recipe's steps, ingredients and comments. Logged-in users can also like and favourite recipes.

### User Authentication

Logged-in and logged-out users can click the profile icon in the top corner of the website and select the option to log in. They will then be taken to the Sign In page, where they can enter their email address and password.

New users can click the "Don't have an account?" link underneath the Sign In button. They will then be taken to the sign-up page, where they will be prompted to enter their email address, username and password.

For users who have forgotten their password, they can click the "Forgot Password" link underneath the Sign-In button. This will take them to the password reset page, where they will be prompted to enter their username or email address.


### Creating and Managing Recipes

Creating and managing recipes consists of two main areas for logged-in users. The first area is uploading recipes, where users can upload their recipe details, which include the recipe image, recipe name, steps and ingredients.

The second area is editing recipes. Users can update their recipe details, including the recipe name, steps and ingredients, choose whether their recipe is public or private, or delete the recipe entirely.


### Editing User Profiles

Logged-in users can access their profile by clicking their profile picture and selecting the Profile option from the dropdown menu. They can then update their display name and profile picture.

### Viewing Likes and Favourites

Logged-in users can view their liked and favorite recipes by clicking their profile picture and selecting the Likes and Fav section from the dropdown menu. They can then scroll through their liked and favorite recipes.

### Settings

Both logged-in and logged-out users can access Settings by clicking the profile picture and selecting the Settings option from the dropdown menu. Users can adjust the UI scale to make the website easier to view based on their visual preferences. They can also clear their cookies, which logs them out if they are currently signed in.


## Technologies

### React

Used to build the frontend of the website. Reason for this is because it allows me to control what is displayed on the website and create reusable components. This helps make development easier and keeps code organised.

### Next.js

Used as the framework for the website. Reason for this is because it provides the structure needed to build the application. It also allows pages and routes to be managed more easily.

### Tailwind CSS

Used to style the website. Reason for this is because it makes applying styles easier and helps make the website responsive. It also reduces the amount of CSS that needs to be written.

### MySQL

Used to store website data such as user accounts and recipes. Reason for this is because it allows data to be stored and retrieved when needed. It also helps organise data in a structured way.

### mysql2

Used to connect the application to the MySQL database. Reason for this is because it allows queries to be sent to the database and data to be retrieved. This allows the website to interact with stored data.

### NextAuth.js

Used to handle user authentication. Reason for this is because it manages the sign-in process and user sessions. This allows users to securely access their accounts.

### Docker

Used to run the MySQL database inside a container. Reason for this is because it provides a consistent environment for the database. This makes the database easier to set up and manage.

### Render

Used to deploy and host the website. Reason for this is because it allows the application to be published online. It also makes deploying updates easier.

### Cypress

Used to test the website through end-to-end testing. Reason for this is because it allows website functionality to be tested from a user's perspective. This helps identify issues before deployment.

### ESLint

Used to identify potential issues in the code. Reason for this is because it checks code against coding standards and highlights errors. This helps improve code quality.

### Prettier

Used to keep code formatting consistent. Reason for this is because it automatically formats code according to predefined rules. This makes the code easier to read and maintain.


### Installation


[Download Git](https://git-scm.com/downloads) - Download Git.

[Download Docker Desktop](https://www.docker.com/products/docker-desktop/) - Download Docker Desktop.

Clone the repository.

```bash
git clone https://github.com/FlyingFox365/DevOps-AE1.git
```

Navigate to the project directory.

```bash
cd DevOps-AE1
```

Create the root \ .env file.

```powershell
Copy-Item .env.example .env
```

Replace the `MYSQL_ROOT_PASSWORD` placeholder value with your own password.

Build and start the MySQL database container using Docker.
 
```bash
docker compose up -d db
```

Navigate to the Next.js application directory.

```bash
cd main/my-app
```

Create the `.env.local` file.

```powershell
Copy-Item .env.example .env.local
```

Open `.env.local` and replace the `Change_me` placeholder values for `DB_PASSWORD` and `AUTH_SECRET` with your own values. Keep the database connection settings the same as the Docker configuration.

Install dependencies.

```bash
npm install
```

Start the Next.js development server.

```bash
npm run dev
```

Open the application in a web browser.

```
http://localhost:3000
```
