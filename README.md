
# Toolshop – Cypress BDD Automation Framework

## Overview

An end-to-end test automation framework developed as part of the EPAM JavaScript Automated Testing program.

The project automates the four remaining BDD scenarios from Module 2 using Cypress, Cucumber and the Page Object Model (POM).

### System Under Test

- Application: https://practicesoftwaretesting.com/
- API: https://api.practicesoftwaretesting.com/
- API Documentation: https://api.practicesoftwaretesting.com/api/documentation

## Technologies and Tools

- JavaScript
- Cypress
- Cucumber / Gherkin
- Mocha
- Chai
- Page Object Model (POM)
- Cypress Fixtures
- Cypress Custom Commands
- REST API Testing
- Network Interception
- Mochawesome HTML Reporter
- Node.js / npm
- Git

## Automated Scenarios

| # | Scenario | Tag |
|---|----------|-----|
| 1 | View the account profile | @profile |
| 2 | Save a product as a favorite | @favorites |
| 3 | Browse the Hand Tools category | @category |
| 4 | Sort the catalog by name ascending | @sorting |

All scenarios are implemented using executable Gherkin feature files and JavaScript step definitions.

## Project Structure

```text
Cypress Practice Task/
├── cypress/
│   ├── e2e/
│   │   ├── shopping.feature
│   │   └── steps/
│   │       ├── profile.steps.js
│   │       ├── favorites.steps.js
│   │       ├── category.steps.js
│   │       ├── sorting.steps.js
│   │       └── reporting.js
│   ├── fixtures/
│   │   ├── customer.example.json
│   │   ├── customer.json
│   │   └── products.json
│   └── support/
│       ├── api/
│       │   └── customer.api.js
│       ├── components/
│       │   └── header.component.js
│       ├── pages/
│       │   ├── login.page.js
│       │   ├── catalog.page.js
│       │   ├── product.page.js
│       │   ├── profile.page.js
│       │   ├── favorites.page.js
│       │   └── index.js
│       ├── commands.js
│       └── e2e.js
├── .cypress-cucumber-preprocessorrc.json
├── .gitignore
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Framework Architecture

The framework follows the Page Object Model design pattern and separates business requirements, automation logic, application interactions and test data.

| Directory / File | Responsibility |
|------------------|----------------|
| shopping.feature | Executable BDD scenarios |
| e2e/steps/ | Given, When and Then step implementations |
| support/pages/ | Page-specific selectors and actions |
| support/components/ | Reusable UI components |
| support/api/ | Backend requests, prerequisites and cleanup |
| fixtures/ | External test data |
| commands.js | Reusable custom Cypress commands |
| e2e.js | Global support and plugin registration |
| cypress.config.js | Framework and execution configuration |

This structure improves maintainability, readability and reusability while reducing code duplication.

## Prerequisites

Before running the project, ensure that the following are installed:

- Node.js compatible with the installed Cypress version
- npm
- Git
- Google Chrome
- Mozilla Firefox
- Microsoft Edge

## Installation

Clone the repository and navigate to the project directory.

Install all project dependencies:

```bash
npm ci
```

Verify the Cypress installation:

```bash
npx cypress verify
```

Check available browsers:

```bash
npx cypress info
```

## Test Data Configuration

The profile and favorites scenarios require a registered Toolshop customer account.

Register a dedicated test account at:

https://practicesoftwaretesting.com/auth/register

Create a copy of:

```text
cypress/fixtures/customer.example.json
```

Name the copied file:

```text
cypress/fixtures/customer.json
```

Populate it with the registered customer's information:

```json
{
    "firstName": "YourFirstName",
    "lastName": "YourLastName",
    "email": "your-test-email@example.com",
    "password": "your-test-password"
}
```

The customer.json file is excluded from version control to prevent credential exposure.

A dedicated test account is recommended because the favorites scenario modifies backend data.

The public demo application may reset its database periodically. If authentication fails, verify that the registered account is still available.

## Running Tests

### Run All Scenarios

```bash
npm test
```

### Interactive Mode

```bash
npm run test:open
```

### Cross-Browser Headless Execution

Google Chrome:

```bash
npm run test:chrome
```

Mozilla Firefox:

```bash
npm run test:firefox
```

Microsoft Edge:

```bash
npm run test:edge
```

Run all three browsers sequentially:

```bash
npm run test:all-browsers
```

The combined command stops if a browser execution fails. To ensure every browser is tested, run the individual browser commands.

### Headed Execution

```bash
npm run test:headed
```

### Execute Individual Scenarios

```bash
npm run test:profile
npm run test:favorites
npm run test:category
npm run test:sorting
```

Individual scenarios are selected using Cucumber tags.

### Direct CLI Execution

Tests can also be executed directly through Cypress:

```bash
npx cypress run --spec "cypress/e2e/shopping.feature" --browser chrome --headless
```

```bash
npx cypress run --spec "cypress/e2e/shopping.feature" --browser firefox --headless
```

```bash
npx cypress run --spec "cypress/e2e/shopping.feature" --browser edge --headless
```

## BDD Implementation

The project uses the Cypress Cucumber preprocessor to execute Gherkin scenarios.

Each scenario consists of Given, When and Then steps, which are mapped to JavaScript step definitions.

Example:

```gherkin
Scenario: View the account profile
    Given a registered customer has a first name and last name saved in their profile
    And the customer is signed in
    When the customer opens their profile
    Then the profile shows their saved first name
    And it shows their saved last name
```

Step definitions delegate application interactions to Page Objects and reusable components.

The Cucumber preprocessor automatically processes feature files during Cypress execution. No separate test generation command is required.

## API Prerequisites and Cleanup

The framework uses cy.request() to establish the required backend state for the favorites scenario.

The API service performs the following operations:

1. Authenticate the customer through the REST API.
2. Retrieve the customer's favorites.
3. Identify the product relevant to the scenario.
4. Remove the product if it is already saved.
5. Verify that the product is absent.

Cleanup is also performed after successful favorites scenario execution.

Precondition cleanup ensures that subsequent executions can recover from previous failed or interrupted tests.

Only the product relevant to the scenario is removed. Other saved favorites are preserved.

## Network Interception

Cypress network interception is used in the category and sorting scenarios to synchronize UI verification with backend responses.

The framework:

- Observes actual product requests without mocking responses.
- Supports filtering parameters sent through request bodies or URL query parameters.
- Uses dynamic request aliases.
- Waits for matching network responses.
- Verifies that the UI reflects the received product data.
- Independently verifies the alphabetical ordering of products.
- Supports category pagination when locating a product.

This approach reduces reliance on hardcoded waiting times and improves test reliability.

## Test Isolation and Reliability

The framework uses the following practices:

- Independent BDD scenarios.
- Browser state isolation between scenarios.
- Reusable page objects and custom commands.
- Stable test-specific element selectors.
- External test fixtures.
- API-based prerequisites and cleanup.
- Automatic Cypress query and assertion retry-ability.
- Network-based synchronization.
- Sequential cross-browser execution to avoid shared account conflicts.

## Reporting

The project integrates Cypress Mochawesome Reporter to generate HTML reports automatically after CLI execution. Its `consoleReporter: 'spec'` option also prints individual scenario results and a summary in the terminal during the same run.

Reports contain:

- Test execution summaries.
- Passed and failed scenarios.
- Execution durations.
- Assertion errors and failure details.
- Failure screenshots.
- Supported video recordings.

Default report location:

```text
cypress/reports/index.html
```

Browser-specific report locations:

```text
cypress/reports/chrome/index.html
cypress/reports/firefox/index.html
cypress/reports/edge/index.html
```

Additional generated artifacts:

```text
cypress/screenshots/
cypress/videos/
```

Generated reports, screenshots and videos are excluded from version control.

## Configuration

The framework configuration includes:

- Application base URL.
- Feature file discovery.
- Cucumber and esbuild integration.
- HTML reporter configuration.
- Desktop viewport configuration.
- Command and network timeouts.
- Test isolation.
- Test retries.
- Automatic failure screenshots.
- Supported video recording.

Cucumber step definition discovery is configured separately in:

```text
.cypress-cucumber-preprocessorrc.json
```

## Assignment Coverage

The project implements the requirements of the final Cypress automation task:

- Cypress project initialization and configuration.
- Automation of the four remaining Module 2 BDD scenarios.
- Executable Gherkin scenarios and reusable step definitions.
- Page Object Model implementation.
- CLI execution support.
- Headless execution support for Chrome, Firefox and Edge.
- HTML test reporting.
- Remote repository and merge request workflow.

Cross-browser pass results should be verified through the generated execution reports.

## Author

Developed as part of the EPAM JavaScript Automated Testing Lab.
