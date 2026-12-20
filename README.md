# Automated Software Testing Lab Project
## Part B - End-to-End Testing Using Cypress

### Project Overview

This project demonstrates automated end-to-end testing
of the SauceDemo shopping website using Cypress.

Website: https://www.saucedemo.com/

### Tools and Technologies

- Cypress 14.5.4
- Node.js 22.15.0
- npm 10.9.2
- JavaScript
- Chrome and Electron
- Visual Studio Code
- Git and GitHub

### Task 1 - UI Functional Testing

- Login with valid credentials
- Login with incorrect password
- Login with empty credentials
- Navigation to the shopping cart
- Navigation between Products and Cart pages
- Checkout form submission

Total: 6 test cases.

### Task 2 - Assertions, Aliases and Custom Commands

- Assertion Practice: 3 tests
- Negative Assertion: 1 test
- Alias Practice: 1 test
- Custom Command: 1 test
- beforeEach Hook: 3 tests

Total: 9 test cases.

### Project Structure

- cypress/e2e/login.cy.js
- cypress/e2e/navigation.cy.js
- cypress/e2e/form.cy.js
- cypress/e2e/assertions.cy.js
- cypress/e2e/negative.cy.js
- cypress/e2e/alias.cy.js
- cypress/e2e/custom.cy.js
- cypress/e2e/hooks.cy.js
- cypress/support/commands.js
- cypress/support/e2e.js
- cypress.config.js
- package.json
- package-lock.json
- README.md

### Installation and Setup

Install Node.js and npm before running the project.

Install project dependencies:

```bash
npm install
```

Verify Cypress installation:

```bash
npx cypress verify
```

### Run Tests in Browser Mode

```bash
npx cypress open
```

Select E2E Testing, choose a browser and select
the required spec file.

### Run All Tests in Headless Mode

```bash
npx cypress run --browser electron
```

### Run Task 1 Tests

```bash
npx cypress run --browser electron --spec "cypress/e2e/{login,navigation,form}.cy.js"
```

### Run Task 2 Tests

```bash
npx cypress run --browser electron --spec "cypress/e2e/{assertions,negative,alias,custom,hooks}.cy.js"
```

### Final Test Results

| Test Category | Total | Passed | Failed |
|---|---:|---:|---:|
| Login Testing | 3 | 3 | 0 |
| Navigation Testing | 2 | 2 | 0 |
| Form Testing | 1 | 1 | 0 |
| Assertion Practice | 3 | 3 | 0 |
| Negative Assertion | 1 | 1 | 0 |
| Alias Practice | 1 | 1 | 0 |
| Custom Command | 1 | 1 | 0 |
| beforeEach Hook | 3 | 3 | 0 |
| Total | 15 | 15 | 0 |

Pass Rate: 100%

### Troubleshooting

Network timeouts and browser execution errors were
encountered during earlier test runs. Using Electron
headless mode allowed the complete suite to execute
successfully without changing the test code.

### Conclusion

All 15 Cypress test cases passed successfully.
The project demonstrates functional testing, reusable
commands, assertions, aliases and test hooks.