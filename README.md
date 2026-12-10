
# Ghostfolio QA Automation

A UI test automation framework for [Ghostfolio](https://github.com/ghostfolio/ghostfolio), built using Playwright and TypeScript.

## Project Overview

This project aims to validate key user workflows in the Ghostfolio application through automated end-to-end testing.

The framework follows the Page Object Model (POM) design pattern to improve maintainability, readability, and reusability.

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Git and GitHub

## Project Structure

```text
ghostfolio-qa-automation/
├── pages/
│   ├── LoginPage.ts
│   └── AccountPage.ts
├── tests/
│   ├── auth.spec.ts
│   └── editAccount.spec.ts
├── playwright.config.ts
├── package.json
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js and npm
- Ghostfolio application running locally
- Git

## Setup Instructions

Clone the repository:

```bash
git clone https://github.com/abagchi-coder/ghostfolio-qa-automation.git
cd ghostfolio-qa-automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

Create a `.env` file in the project root:

```env
GHOSTFOLIO_TOKEN=your_security_token
```

Replace the placeholder with your own Ghostfolio security token.

**Security:** Never commit `.env` or expose authentication tokens in test reports.

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run a specific test file:

```bash
npx playwright test tests/editAccount.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

## Test Scenarios

Current automation coverage includes:

- Authentication using a valid security token
- Account page navigation
- Account menu interaction
- Account edit workflow

## Test Reports

Generate and view the HTML report:

```bash
npx playwright show-report
```

## Future Enhancements

- GitHub Actions CI integration
- Cross-browser execution
- Expanded account management test coverage
- Improved test data management
- Enhanced reporting and test diagnostics

## Author

QA Automation Portfolio Project
