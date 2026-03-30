# BEON.tech — QA Automation Challenge

Test automation project built with **TypeScript** and **Playwright**, covering both **API** and **UI** testing for the [BEON.tech QA Engineer Technical Challenge](https://beon.tech).

## Target Applications

| Layer | Application | URL |
|-------|-------------|-----|
| API   | Restful Booker | https://restful-booker.herokuapp.com |
| UI    | Swag Labs (SauceDemo) | https://www.saucedemo.com |

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- npm (ships with Node.js)

## Installation

```bash
npm install
npx playwright install --with-deps
```

## Running Tests

### Headless (CI / terminal)

| Command | Description |
|---------|-------------|
| `npm start` | Run **all** tests (API + UI) |
| `npm run api` | Run API tests only |
| `npm run ui` | Run UI tests only |

### Interactive (Playwright UI Mode)

| Command | Description |
|---------|-------------|
| `npm run start:ui` | Open **all** tests in Playwright UI |
| `npm run api:ui` | Open API tests in Playwright UI |
| `npm run ui:ui` | Open UI tests in Playwright UI |

### Report

| Command | Description |
|---------|-------------|
| `npm run report` | Open the HTML test report in the browser |

## Test Report

This project uses **Playwright HTML Reporter**. After any test run, the report is generated at `playwright-report/`. To view it:

```bash
npm run report
```

## Project Structure

```
├── tests/
│   ├── api/
│   │   └── api.spec.ts              # Restful Booker API E2E suite
│   └── ui/
│       ├── fixtures/
│       │   └── pages.ts             # Playwright custom fixtures (page objects DI)
│       ├── helpers/
│       │   └── dt-locator.ts        # Custom data-test attribute locator helper
│       ├── pages/
│       │   ├── index.ts             # Barrel export for all page objects
│       │   ├── login.page.ts
│       │   ├── inventory.page.ts
│       │   ├── cart.page.ts
│       │   ├── checkout-info.page.ts
│       │   ├── checkout-overview.page.ts
│       │   └── checkout-complete.page.ts
│       ├── ui-login.spec.ts         # Login validation suite
│       └── ui-verification.spec.ts  # Full E2E purchase flow suite
├── bugs.md                          # Exploratory testing bug report
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

## Architecture

### Design Patterns

- **Page Object Model (POM):** Each page of the SauceDemo application is represented by a dedicated class under `tests/ui/pages/`. Page objects encapsulate locators and user actions, keeping test specs clean and focused on behavior.

- **Custom Fixtures:** Playwright's fixture system (`tests/ui/fixtures/pages.ts`) is used to inject page object instances into every test, eliminating manual instantiation and ensuring consistent setup.

- **Custom Locator Helper:** The `dtLocator` helper (`tests/ui/helpers/dt-locator.ts`) extends Playwright's `Page` and `Locator` interfaces with a shorthand for querying `[data-test]` attributes — the most resilient selector strategy available in SauceDemo's DOM.

### Project Configuration

Playwright is configured with two isolated **projects** in `playwright.config.ts`:

- **`ui`** — runs specs under `tests/ui/` against `https://www.saucedemo.com` using Desktop Chrome.
- **`api`** — runs specs under `tests/api/` against `https://restful-booker.herokuapp.com` with no browser needed.

This separation ensures each suite has its own `baseURL` and runtime settings.

### API Tests

The API suite (`tests/api/api.spec.ts`) automates the full booking lifecycle using serial execution to chain stateful requests:

1. **Authenticate** — generate an auth token via `POST /auth`
2. **Create** — create a booking via `POST /booking` and extract the `bookingid`
3. **Read** — retrieve the booking via `GET /booking/:id` and validate all fields
4. **Update** — modify the checkout date via `PUT /booking/:id` using the auth token
5. **Delete** — remove the booking via `DELETE /booking/:id` and verify a subsequent `GET` returns `404`

### UI Tests

The UI suite covers two spec files:

- **Login suite** (`ui-login.spec.ts`) — validates successful login, empty field errors, locked user, and invalid credentials.
- **E2E purchase flow** (`ui-verification.spec.ts`) — login, dynamically add 2 items, validate cart contents, fill checkout form, verify order overview, and assert the success message.

## Exploratory Testing — Bug Report

A manual exploratory testing session was conducted on SauceDemo using the `problem_user` account. All defects found are documented in [`bugs.md`](bugs.md).
