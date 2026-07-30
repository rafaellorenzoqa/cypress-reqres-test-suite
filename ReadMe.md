# Cypress ReqRes Test Suite

A REST API testing portfolio project built with [Cypress](https://www.cypress.io/), targeting the public [ReqRes](https://reqres.in/) API.

This repository exists to showcase API testing skills using Cypress — writing readable, well-structured tests, validating status codes and response bodies, and covering both happy path and negative scenarios.

> **Status: Work in Progress**
> This is an active learning project. I'm using it as a personal portfolio piece to practice and demonstrate API test automation with Cypress, and I'll keep adding coverage, structure, and best practices (custom commands, fixtures, CI, etc.) as I learn. Feedback is welcome!

## About this project

I'm learning API testing and Cypress, and this repo is my hands-on practice ground. ReqRes is a great sandbox for that because it's free, requires no complex setup, and simulates a realistic CRUD API — but it also has some quirks that are important to understand when reading these tests (see below).

## Endpoints covered

| Endpoint | Methods tested |
|---|---|
| `/login` | POST (happy path + 400 validation scenarios) |
| `/users` | GET (list, by id, 404), POST, PUT, PATCH, DELETE |

## ⚠️ ReqRes API limitations to keep in mind

ReqRes is a mock/test API, not a real backend, so some of its behavior doesn't reflect what you'd see against a real service. Worth knowing when reviewing these tests:

- **Nothing is actually persisted.** `POST`, `PUT`, `PATCH`, and `DELETE` all return a "successful" response (with a fake `id`/`createdAt`/`updatedAt`), but no data is actually created, updated, or removed server-side. A follow-up `GET` won't reflect the change. These tests validate response shape and status codes only, not real state changes.
- **Only a fixed set of users exist.** `GET /users/{id}` only returns real data for ids `1`–`12`. Any other id (e.g. `13`) returns `404`, even though the "create user" endpoint will happily "create" a user with a different id.
- **Login/register validation is minimal.** The `/login` endpoint doesn't actually validate the password — it only checks whether a password field was provided at all. Only `eve.holt@reqres.in` is a valid "registered" email for login/register flows.
- **`DELETE` always returns 204.** Regardless of whether the id exists, since there's no real backing data to delete.
- **API key required.** ReqRes now requires an `x-api-key` header on requests. Without a valid key, requests are rejected. Keys can be obtained for free at [reqres.in](https://reqres.in/).
- **Rate limiting.** The free tier is rate-limited, so running the full suite repeatedly in a short time window can result in throttled/failed requests.

Because of these constraints, these tests focus on verifying status codes, response structure, and contract-level behavior rather than true data persistence or business logic — which is a reasonable scope for a public mock API, and is called out here so it's clear this is a deliberate choice, not an oversight.

## Tech stack

- [Cypress](https://www.cypress.io/) — test runner
- Cypress `cy.request()` — for direct API/HTTP testing (no UI involved)

## Project structure

```
cypress/
├── e2e/
│   ├── login.cy.js      # /login tests (happy path + missing email/password)
│   └── users.cy.js      # /users tests (GET, POST, PUT, PATCH, DELETE)
├── fixtures/
└── support/
    ├── commands.js
    └── e2e.js
cypress.config.js
cypress.env.json         # not committed — see setup below
```

## Setup / Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/cypress-reqres-test-suite.git
cd cypress-reqres-test-suite
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

This project uses a `cypress.env.json` file for credentials and the API key, which is **not committed to git** (see `.gitignore`). Create it in the project root:

```json
{
  "EMAIL": "eve.holt@reqres.in",
  "PASSWORD": "cityslicka",
  "API_KEY": "your-reqres-api-key"
}
```

You can get a free API key by signing up at [reqres.in](https://reqres.in/).

### 4. Run the tests

Open Cypress in interactive mode:

```bash
npx cypress open
```

Or run headlessly from the terminal:

```bash
npx cypress run
```

## Author

Rafael Lorenzo — practicing and building out this project as part of my QA/test automation portfolio.
