# DishIT

## Project Documentation

- [Testing](testing/TESTING.md): test plan, how to run each type, results, bugs found, known gaps
- [Monitoring and Logging](monitoring/MONITORING.md): health checks, logs, who can see them

## Project Overview

DishIT is a recipe-sharing web application designed to let users browse, create, manage and share recipes.

The project aimed to demonstrate our team's DevOps skills by showcasing how we worked together to develop and deploy a website while overcoming challenges similar to those encountered in a professional environment.

Our aim was to provide users with a platform to share their recipes and build a community based on supporting one another.

## Features

### Users

Logged-in and logged-out users visiting the website are taken to the homepage. While this remains the same for both, their access to features differs, with logged-out users only able to browse recipes, whereas logged-in users have access to all features.


### Browsing Recipes

Both logged-in and logged-out users can browse recipes by scrolling through the available recipe images. They can also use the sorting options to organise recipes by A–Z, Z–A, Most Liked, Newest and Oldest, making it easier to find specific recipes.

Users interested in a particular recipe can select the View button assigned to its image to access further details. This takes them to the individual recipe page, where they can view the recipe's steps, ingredients and comments. Logged-in users can also like and favourite recipes.

### User Authentication

Logged-in and logged-out users can click the profile icon in the top corner of the website and select the option to log in. They will then be taken to the Sign In page, where they can enter their email address and password.

New users can click the "Don't have an account?" link underneath the Sign In button. They will then be taken to the sign-up page, where they will be prompted to enter their email address, username and password.

For users who have forgotten their password, they can click the "Forgot Password" link underneath the Sign In button. This will take them to the password reset page, where they will be prompted to enter their username or email address.


### Creating and Managing Recipes

Creating and managing recipes consists of two main areas for logged-in users. The first area is uploading recipes, where users can upload their recipe details, which include the recipe image, recipe name, steps and ingredients.

The second area is editing recipes. Users can update their recipe details, including the recipe name, steps and ingredients, choose whether their recipe is public or private, or delete the recipe entirely.


### Editing User Profiles

Logged-in users can access their profile by clicking their profile picture and selecting the Profile option from the dropdown menu. They can then update their display name and profile picture.

### Viewing Likes and Favourites

Logged-in users can view their liked and favourited recipes by clicking their profile picture and selecting the Likes and Fav section from the dropdown menu. They can then scroll through their liked and favourited recipes.

### Settings

Both logged-in and logged-out users can access Settings by clicking the profile picture and selecting the Settings option from the dropdown menu. Users can adjust the UI scale to make the website easier to view based on their visual preferences. They can also clear their cookies, which logs them out if they are currently signed in.
