# Project Information

## Team Members:

- Benjamin Haigh-Shipp [Ben&#39;s Github](https://github.com/Fimy32)
- Hamzah Hussain [Hamzah&#39;s Github](https://github.com/Hamzah572742)
- Tristal Hall [Tristan&#39;s Github](https://github.com/flyingfox365)
- Andreas Nilsen 
  [Andreas&#39; Github](https://github.com/AndreasOverasNilsen)

## Repository Link:

[Tristan&#39;s Github Repository](https://github.com/FlyingFox365/DevOps-AE1)

## Technologies Used (Tech Stack)

### Front End

- [Tailwindcss](https://tailwindcss.com/)

### Back End

- [Nextjs](https://nextjs.org/)

**Testing:**

* Jest, with `next/jest` for compiling and `jest-environment-jsdom` for a simulated browser
* React Testing Library, user-event and jest-dom for component tests
* Cypress 16 for end-to-end tests
* ESLint 9 with the Next.js rules, for linting (Prettier is installed for formatting)
* GitHub Actions for CI, with a MySQL 8 service container and Node 22
* Jest coverage reports (text and lcov)

**Logging**

* Render Logs page, which collects the server's console output
* The `npm run dev:log` script, which saves local logs to `docs/monitoring/logs/`
* GitHub Actions logs, with the server log printed when e2e fails, and uploaded Cypress screenshots

- [Cyprus]()
**Monitoring**

* The `/api/health` endpoint, which checks the database connection
* Render health check, Events page and build-failure emails
* GitHub Actions run results

### Database

- [MySQL](https://www.mysql.com/)

USE THIS IF NEED IDEAS OF WHAT TO WRITE ABOUT: https://learn.solent.ac.uk/mod/resource/view.php?id=4333286&forceview=1

# Introduction

COM619 required a development team to design, create and deploy a recipe manager web application. The module focuses on DevOps, specifically emphasising the workflow and methodologies used by the team to create a collaborative project that satisfies the brief.

# Discussion of the application

## Features (ONLY TALK ABOUT ONES THAT SHOW SOMETHING MEANINFUL. EG THE FACT YOU CAN TOGGLE AN ICON IS NOT MEANINGFUL)

- User's can log in and have their session stored through the NextAuth library
- User's have their accounts, recipes in addition to recipe related data (such as comments) saved in a Database so they can be retrived from any device accessing the web application
- Due to NextJS routing, a user can navigate webpages through the custom GUI. For example, clicking the DishIT! Logo, regardless of site state, returns the user to the homepage
- User's can upload images that can be viewed by other user's across various aspects of the site, such as the recipe thumbnails, or user's profile pictures in the comment section. This was done by [TRISTAN FINISH THIS BIT]

### Mobile Resposivness, Accomendating Window Sizes & Accessibility

[TODO FIX THE TYPOS]

Software is used by everyone, anyone can own a phone or a computer and browse the internet, so it is important modern software caters towards all kinds of people. This project has attempted to do that through several means. 

First, mobile responsiveness was considered, making sure that users, no matter what device they use, are able to view the site consistently across different devices.


![1797543341945](image/Documentation/1797543341945.png)
_Figure X: a screenshot of the site on a mobile device_

Another way this project focuses on catering to users needs is by adapting to different window sizes, enabling the website to adjust to the user's screen space, helping to ensure a consistent experience and provide greater accessibility. The site also has two alternating themes (Light and Dark mode) that the user can flip regardless of the page they are on to further fit their needs.

Finally, general accessibility was also considered, highlighting how the site helps users with disabilities. For users who struggle with sight, all images have appropriate alt text. Consequently, screen readers can use this alt text to inform blind users what is being displayed. In addition, there is a setting to increase the UI scale, helping users who may have difficulty reading smaller text.

MENTION ANYTHING EXTRA THAT WOULDN'T BE DISCUSSED IN THE REPORT OTHERWISE THAT YOU WOULD LIKE TO HIGHLIGHT

## Absent Features

One of the key features that was in the initial plan was logging through 3rd party platforms, such as Google. There's three key points of justification as to why this was cut. Firstly, it wasn't in the initial assignment brief. At the end of the day, a Software Engineer's job is to provide the software they promised to the client. Therefore it is vital that the developers focused on the initial pitch rather than an extra feature. Secondly, the site is entirely usuable without it; logging in with Google is a quality of life feature independant from the other systems of the site cutting it does not decrease site usuability at all. Finally, after research the team discovered that "Username and password login is still the most common login choice, accounting for 62% of monthly user logins and 60% of monthly active users" (Okta 2023).

## Deployment

## Security

### SQL Injection

One of the most common web attacks is SQL injection. OWASP (n.d.) describes SQL injection as "a common issue with database-driven web sites." To prevent this, the development team created an API to communicate with their database. This API used several routes (named in plain text as to not give away any information about the database) to ensure a user could not run queries through the browser. In these route files, parameterised queries were utilised. This tool helps validate query inputs, to prevent a user injecting SQL statements raw.

``const [recipeResults] = await connection.query(`             UPDATE recipes             SET title = ?,                 description = ?,                 is_public = ?,                 is_hidden = ?,                 updated_at = ?             WHERE id = ?         `, [             title,             description,             is_public,             is_hidden,             now,             recipeId         ]);         ``
_Code Snippet X: In the editRecipe route, a parameterised query (As represented by the '?' characters) helps prevent SQL injection_

### Passwords, Hashing and Encrypting private data

CODE SNIPPET HERE OR WHAT ANDREAS IS CURRENTLY WORKING ON

# Implementation of DevOps, including Workflow and collaborative engineering

## Planning

Once the project commenced, the development team was assembled, and the brief was handed out. This gave the team a guide on what web project we were to create, including a step by step break down of required features. Using this the team researched and agreed upon a general color scheme and UI layout. This went through a handful of iterations as the front end development evolved, but the color scheme and components - including elements such as the header, footer and Logo placements - remains unchanged. Despite this, there was one major change in the dark mode. It was determined the white on black pallete was too basic, and a new one was devised by a front end developer midway through the project. This newer design incoperated more or a purple and blue pallete, complementing the light mode a lot more. Some initial wireframes for each page can be viewed below in FigureX, while the final mockups can be observed in FigureX.

![alt text](initialFigmaConcept.png)

_Figure X: The initial mockup plan cross referenced throughout the project to design the front end. This was completed on software called Figma_

FINAL WIREFRAMES HERE WITH CAPTION

To ensure the work could be completed within the project timeline, the team arranged an initial sprint after the first session. This time was used to conceptualise the project itself, as well as divide up tasks between team members.

TRELLO PICTURE HERE
_Figure X: The initial Trello (A Kamban Software) showing which tasks were assigned to who_

As seen above in Figure X, Trello was a useful tool for assigning tasks. Since an agile methodology was adapted, Trello was referenced weekly in the developers scrum meeting, to review which tasks had been completed, and which tasks could be completed by the following week. This lent itself to a very adaptable workflow as the developers could slow down or speed up completing Trello tasks relative to their difficulty. However, to ensure the project would be completed on time there were three major sprints that took place Roughly 33% and 66% of the way through the project. These had - at the time - managable goals for the team to meet. Despite this, the goalposts were not met. This will be reviewed below in more detail.

## Weeks 1-5

NOTE NEED CODE SNIPPETS HERE FROM FIRST FEW WEEKS, LABEL THEM AS "Code Snippet x" RESPECTIVELY

For the first half of the weeks, most the developers followed the plan and finished tasks efficiently. This meant that the Kamban was often being updated, with developers self-assigning extra tasks when they completed the previous ones. On the other hand, development on the back end of the site was stagnant. This is because the developer had to wait for full front end and database integration. Subconcequently, this caused issues in later week which will be discussed in the "Weeks 5-10" section.

One of the first proccesses that took place in the coding was development of the Header, Footer and sidebars. This is due to the fact these would persist on every page, so acted as a framing mechanism for the layout and color pallete for the rest of the website. Fortunatley, this was straightforward as the position of the Header and Footer - in addition to the elements nested within them such as the DishIT Icon and Profile icon - were laid out on the figma, so the design was copied over from there.

```<body
        <Providers>
            <ThemeProvider>
              <AccessibilityProvider>
                  <Header />
                    <div className="flex flex-1 w-full bg-[#CCCCFF] dark:bg-[#37305C] px-2 md:px-10">
                      <div className="flex-1 min-w-0 flex flex-col border-x-2 border-white bg-[#D9D9D9] dark:bg-[#121212] py-2 px-2 dark:text-white text-white">
                          <main className="flex-1">
                              {children}
                          </main>
                      </div>
                    </div>
                  <Footer />
              </AccessibilityProvider>
            </ThemeProvider>
        </Providers>
      </body>
```

_Code Snippet X: The layout for each page. As can be seen, every webpage (observed here as "{children}") is wrapped in a ThemeProvider for toggling Light/Dark mode, as well as possessing a Header above the page, and a Footer below._

### Sprint 1

Sprint 1 was a relatively short voice call between the team members; a simple task was outlined. The goal was to reach 50% completion on the website (including both the front end and back end) by the following week. This proved very achievable, as resultingly roughly half of the site was finished by the following week.

## Weeks 5-10

(Discuss what changed, and the different approach to divide up tasks to complete application more efficiently)
THIS MIGHT NOT BE NECCESSARY, DELETE HEADING IF WORD COUNT ISSUES

### Sprint 2

Continuing on from the first sprint, this sprint took place on Week7 of the project. In order to allow for time to complete the documentation, README and other non-coding related tasks the goals set for this sprint involved reaching 100% completion by the following week. However, this goapost was not met. In retrospect, this sprint should've outlined what that meant in more detail, and broke down the individual parts of the website further. This would have given an easier roadmap for the developers to follow, rather than scrambling to complete as many tasks as possible.

### Sprint 3

The third and final sprint occured on Week 9. Generally, this was geared towards more of a "cleanup" sprint oreintated towards identifying what still needed to be completed. This involved redistributing the tasks meaning some developers worked on parts of the tech stack they were not familiar with. For example, the Database developer worked on implementing testing. Overall, this helped to ensure all of the projects tasks would be completed on time.

Despite most engineers working against the clock, for the second time this project the back end engineer failed to keep up with the workload. Causatively, a lot of the workload was (against majority of the team's best wishes) pushed back into the final week. The ramafacations of this was a disruption to the DevOps workflow.

## Deployment and continuous integration

DISCUSS CONTINUOUS INTEGRATION, BRANCHES AND DIFFERENT TEAM MEMBERS

On Week 7 of the project, the site was successfully deployed. This shifted the workflow for the front and back end developers, as it increased the rate they could efficiently test their code. Rather than having to run and update their own local application, they could now just load a URL into the browser allowing for seemless continuous integration.

![alt text](branches.png)_Figure X: An example of branches created to practise continuous integration on GitHub_

Another way the team practised continuous integration was through utilising source control software to create personal branches of the project. This meant developers could create and implement their own features (as outlined on Trello) at their own pace independent of what someone else was working on. The idea was each member would thoroughly test their specific branch before ever merging to main. This proccess kept up until the very last week, where due to the back end developer falling behind as discussed above, new features were getting tested on main branch out of haste. In future, this is something that will be avoided, as it caused issues, particualy when multiple developers attempted to push simutenously .

Additionally, it enabled easy merging of features, with zero merge conflicts encountered until the final week! This was partially due to the unified conventions and coding standards established in Week one. For instance, every file and folder in the main directory follows Camel Case and HTML across the site was indented. This proved especially useful in latter weeks when back end developers and front end developers were working on different parts of the same file, as they could easily read what the others code was doing.

### Testing

* [Testing](docs\testing/TESTING.md)

- [Monitoring and logging](docs\monitoring/MONITORING.md)


DishIT is tested at three levels, and every push to main is checked automatically by GitHub Actions. The pipeline has two jobs. The first installs the project on Node 22, runs ESLint with the Next.js rules, and runs the unit and component tests with coverage. The second starts a MySQL 8 database, loads the SQL files from the db folder, builds the app, starts it, and runs the end-to-end tests.

- [Monitoring and logging](monitoring/MONITORING.md)
Unit and component tests use Jest with React Testing Library, user-event and jest-dom, running in a simulated browser called jsdom. The Next.js Jest setup compiles the code. API routes are tested with the database mocked, so the tests are fast and need no real database. Jest also measures coverage and fails the build if it drops below a set minimum. That minimum is low at the moment.

End-to-end tests use Cypress. They run in a real browser against the running app and database, and cover logging in, browsing and searching recipes, viewing a recipe, comments, the profile pages and the settings page. A route integrity test also checks that every link and API call in the code points to a page or route that exists.

For monitoring, the app has a health endpoint at /api/health. It checks the database connection and returns ok or an error. Render, where the site is hosted, can use it to check that the service is alive. Render's Events page shows every deploy and whether it succeeded, and Render sends an email when a build fails. GitHub Actions shows the result of every test run.

For logging, the server writes errors to the console, and Render collects them on its Logs page. For local development, the npm script dev:log runs the app and saves a copy of the output to a timestamped file in docs/monitoring/logs. In the pipeline, the server log is printed when the end-to-end tests fail, and Cypress screenshots are uploaded as files to help find the cause.

Another way the site was tested was through load testing. Since the software is deployed on a Free Render platform, the sites capacity is inheritley limited. Because of this, the site was tested with a smaller amount in mind, 25 users. ![Load Test Image](loadTest.png)
_Figure X: An example of a load test. This was done through a site called "Loadster". Despite the limitations of a free Render deploy, pages were still loading in less than 10 seconds, with no crashes or errors. This reflects how strongly the site is programmed_

# Reflection

## What could be changed or improved if the same product was attempted again?

One of the improvements the development team agrees upon is a more extensive Kamban, with an emphasis on assigning more tasks to the developers immediatley that cover a larger array of weeks. This would mean the backend developer had tasks to complete in earlier weeks, and would stop the last minute scramble of attempting to divide the unfinished workload equally between developers.

Another effective change would be increasing the frequency of sprints, but reducing their capacity for goals. This would improve the responsivness in the agile methodology, as it means developers progress can be tracked more accurately, rather than going weeks relying on everyone to keep up with desired progress.

Finally, as covered earlier, it would be ideal to include the missing features. This was more of a scope issue than a workflow issue, and continuing to utilise our Agile Methodology, these few features would be easy to achieve with a week or two extra development time.

# References

OWASP, n.d. SQL Injection [viewed 17 December 2026]. Available from: https://owasp.org/www-community/attacks/SQL_Injection

OKTA, 2023. Going deep with social login: a new analysis [viewed 17 December 2026]. Available from: https://www.okta.com/sites/default/files/2023-06/GoingDeepwithSocialLogin-Whitepaper-20230601-Final.pdf