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

### Testing, Logging and Monitoring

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

**Monitoring**

* The `/api/health` endpoint, which checks the database connection
* Render health check, Events page and build-failure emails
* GitHub Actions run results

### Database

- [MySQL](https://www.mysql.com/)

# Introduction

COM619 required a development team to design, create and deploy a recipe manager web application. The module focuses on DevOps, specifically emphasising the workflow and methodologies used by the team to create a collaborative project that satisfies the brief.

# Discussion of the application

## Features

### Mobile Resposivness, Accomendating Window Sizes & Accessibility

[TODO FIX THE TYPOS]

Software is used by everyone, anyone can own a phone or a computer and browse the internet, so it is important modern software caters towards all kinds of people. This project has attempted to do that through several means. First mobile....TALK ABOUT MOBILE RESPONSIVNESS

SCREENSHOT HERE
_Figure X: a screenshot of the site on a mobile device_

Another way this project focuses on...TALK ABOUT IT SNAPPING TO WINDOW SIZES. The site also has two alternating themes (Light and Dark mode) that the user can flip regardless of the page they are on to further fit their needs.

Finally general accessibility - highlighting how the site helps users with disabilities. For users who struggle with sight, all images have appropriate alt text. Concequently, screen readers can use this alt text to inform blind users what is being displayed. In addition, there is a setting to increase the UI scale, helping users who may have difficulty reading smaller fonts.

MENTION ANYTHING EXTRA THAT WOULDN'T BE DISCUSSED IN THE REPORT OTHERWISE THAT YOU WOULD LIKE TO HIGHLIGHT

## Absent Features

One of the key features that was in the initial plan was logging through 3rd party platforms, such as Google. There's three key points of justification as to why this was cut. Firstly, it wasn't in the initial assignment brief. At the end of the day, a Software Engineer's job is to provide the software they promised to the client. Therefore it is vital that the developers focused on the initial pitch rather than an extra feature. Secondly, the site is entirely usuable without it; logging in with Google is a quality of life feature independant from the other systems of the site cutting it does not decrease site usuability at all. Finally, after research the team discovered that [CITATION TO SHOW HOW MORE PEOPLE LOG IN NORMALLY ANYWAY]

## Security

### SQL Injection

One of the most common web attacks [CITATION NEEDED] is SQL injection. To prevent this, the development team created an API to communicate with their database. This API used several routes (named in plain text as to not give away any information about the database) to ensure a user could not run queries through the browser.

FIGMA PICTURE HERE
_Figure X: The directory of the custom API. The various routes can be observed._

### Passwords, Hashing and Encrypting private data

CODE SNIPPET HERE OR WHAT ANDREAS IS CURRENTLY WORKING ON

# Implementation of DevOps, including Workflow and collaborative engineering

## Planning

Once the project commenced, the development team was assembled, and the brief was handed out. This gave the team a guide on what web project we were to create, including a step by step break down of required features. Using this the team researched and agreed upon a general color scheme and UI layout. This went through a handful of iterations as the front end development evolved, but the color scheme and components - including elements such as the header, footer and Logo placements - remains unchanged. Despite this, there was one major change in the dark mode. It was determined the white on black pallete was too basic, and a new one was devised by a front end developer midway through the project. This newer design incoperated more or a purple and blue pallete, complementing the light mode a lot more. Some initial wireframes for each page can be viewed below in FigureX, while the final mockups can be observed in FigureX.

![alt text](image-3.png)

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

### Sprint 2

Continuing on from the first sprint, this sprint took place on Week7 of the project. In order to allow for time to complete the documentation, README and other non-coding related tasks the goals set for this sprint involved reaching 100% completion by the following week. However, this goapost was not met. In retrospect, this sprint should've outlined what that meant in more detail, and broke down the individual parts of the website further. This would have given an easier roadmap for the developers to follow, rather than scrambling to complete as many tasks as possible.

### Sprint 3

The third and final sprint occured on Week 9. Generally, this was geared towards more of a "cleanup" sprint oreintated towards identifying what still needed to be completed. This involved redistributing the tasks meaning some developers worked on parts of the tech stack they were not familiar with. For example, the Database developer worked on implementing testing. Overall, this helped to ensure all of the projects tasks would be completed on time.

Despite most engineers working against the clock, for the second time this project the back end engineer failed to keep up with the workload. Causatively,

## Deployment and continuous integration

DISCUSS CONTINUOUS INTEGRATION, BRANCHES AND DIFFERENT TEAM MEMBERS

On Week 7 of the project, the site was successfully deployed. This shifted the workflow for the front and back end developers, as it increased the rate they could efficiently test their code. Rather than having to run and update their own local application, they could now just load a URL into the browser allowing for seemless continuous integration.

![alt text](image-2.png)_Figure X: An example of branches created to practise continuous integration on GitHub_

Another way the team practised continuous integration was through utilising source control software to create personal branches of the project. This meant developers could create and implement their own features (as outlined on Trello) at their own pace independent of what someone else was working on. Additionally, it enabled easy merging of features, with zero merge conflicts encountered until the final week!

### Testing

* [Testing](docs\testing/TESTING.md)

- [Monitoring and logging](docs\monitoring/MONITORING.md)


DishIT is tested at three levels, and every push to main is checked automatically by GitHub Actions. The pipeline has two jobs. The first installs the project on Node 22, runs ESLint with the Next.js rules, and runs the unit and component tests with coverage. The second starts a MySQL 8 database, loads the SQL files from the db folder, builds the app, starts it, and runs the end-to-end tests.

Unit and component tests use Jest with React Testing Library, user-event and jest-dom, running in a simulated browser called jsdom. The Next.js Jest setup compiles the code. API routes are tested with the database mocked, so the tests are fast and need no real database. Jest also measures coverage and fails the build if it drops below a set minimum. That minimum is low at the moment.

End-to-end tests use Cypress. They run in a real browser against the running app and database, and cover logging in, browsing and searching recipes, viewing a recipe, comments, the profile pages and the settings page. A route integrity test also checks that every link and API call in the code points to a page or route that exists.

For monitoring, the app has a health endpoint at /api/health. It checks the database connection and returns ok or an error. Render, where the site is hosted, can use it to check that the service is alive. Render's Events page shows every deploy and whether it succeeded, and Render sends an email when a build fails. GitHub Actions shows the result of every test run.

For logging, the server writes errors to the console, and Render collects them on its Logs page. For local development, the npm script dev:log runs the app and saves a copy of the output to a timestamped file in docs/monitoring/logs. In the pipeline, the server log is printed when the end-to-end tests fail, and Cypress screenshots are uploaded as files to help find the cause.

# Reflection

## What could be changed or improved if the same product was attempted again?

One of the improvements the development team agrees upon is a more extensive Kamban, with an emphasis on assigning more tasks to the developers immediatley that cover a larger array of weeks. This would mean the backend developer had tasks to complete in earlier weeks, and would stop the last minute scramble of attempting to divide the unfinished workload equally between developers.

Another effective change would be increasing the frequency of sprints, but reducing their capactiy. This would improve the responsivness in the agile methodology, as it means developers progress can be tracked more accurately.

# References

HARVARD REFERENCE ANY RESEARCH USED
