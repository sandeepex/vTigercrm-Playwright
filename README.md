# 🚀 Enterprise Playwright Automation Framework

<p align="center">

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)

</p>

A scalable, reusable, and enterprise-ready UI Automation Framework built using **Playwright** and **TypeScript**, designed by following modern automation testing best practices including **Page Object Model (POM), Fixtures, Environment Configuration, Data-Driven Testing, and Rich Reporting**.

---

# 📖 Table of Contents

- Overview
- Features
- Framework Architecture
- Project Structure
- Tech Stack
- Installation
- Environment Configuration
- Running Tests
- Test Reports
- Best Practices
- Future Enhancements
- Author

---

# 🌟 Overview

This framework is designed to automate modern web applications using Playwright while keeping the framework:

- Clean
- Scalable
- Easy to Maintain
- Reusable
- CI/CD Friendly
- Enterprise Ready

The framework follows industry standards to simplify test maintenance and improve execution reliability.

---

# ✨ Features

- ✅ Playwright with TypeScript
- ✅ Page Object Model (POM)
- ✅ Custom Base Page
- ✅ Reusable Fixtures
- ✅ Environment Variable Management
- ✅ JSON Test Data
- ✅ Cross Browser Testing
- ✅ HTML Report
- ✅ Allure Report
- ✅ Screenshot on Failure
- ✅ Video Recording
- ✅ Trace Collection
- ✅ Logging Support
- ✅ Modular Framework Design
- ✅ Easy Maintenance
- ✅ CI/CD Ready

---

# 🏗 Framework Architecture

```text
                    Test Scripts
                         │
                         ▼
                 Custom Fixtures
                         │
                         ▼
                  Page Objects
                         │
                         ▼
                   Base Page
                         │
                         ▼
                 Playwright API
                         │
                         ▼
                      Browser
                         │
                         ▼
                 Reports & Logs
```

---
# 📂 Project Structure

```text
Playwright-Framework
│
├── config
│   └── env.ts
│
├── fixtures
│   ├── baseFixture.ts
│   └── authFixture.ts
│
├── pages
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   └── LeadsPage.ts
│
├── test-data
│   ├── loginData.ts
│   └── leadData.json
│
├── tests
│   ├── LoginTest.spec.ts
│   └── LeadsTest.spec.ts
│
├── reports
│   ├── html-report
│   ├── allure-results
│   └── test-results
│
├── utils
│   └── logger.ts
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .env
└── README.md
```

---

# ⚙ Tech Stack

| Technology | Purpose |
|------------|---------|
| Playwright | UI Automation |
| TypeScript | Programming Language |
| Node.js | Runtime |
| Page Object Model | Framework Design |
| Fixtures | Dependency Injection |
| JSON | Test Data |
| Dotenv | Environment Configuration |
| HTML Report | Reporting |
| Allure | Advanced Reporting |
| Git | Version Control |

---

# ⚡ Installation

Clone the repository

```bash
git clone https://github.com/sandeepex/vTigercrm-Playwright.git
```

Navigate to project

```bash
cd playwright-framework
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

# 🔐 Environment Configuration

This project uses environment variables for configuration.

1. Create a `.env` file in the project root.
2. Copy the values from `.env.example`.
3. Update the values according to your environment.

Example:

```env
APP_BASE_URL=<APPLICATION_URL>

APP_USERNAME=<YOUR_USERNAME>
APP_PASSWORD=<YOUR_PASSWORD>

BROWSER=chromium
HEADLESS=false

ACTION_TIMEOUT=15000
NAVIGATION_TIMEOUT=30000
EXPECT_TIMEOUT=10000
```

---

# ▶ Running Tests

Run all tests

```bash
npx playwright test
```

Run a specific test

```bash
npx playwright test tests/LoginTest.spec.ts
npx playwright test tests/LeadTest.spec.ts
```

Run in headed mode

```bash
npx playwright test --headed
```

Debug tests

```bash
npx playwright test --debug
```

Run a specific browser

```bash
npx playwright test --project=Chromium
```

---

# 📊 Test Reports

HTML Report

```bash
npx playwright show-report
```

Allure Report

```bash
allure serve reports/allure-results
```

---

# 🔄 Test Execution Flow

```text
Start Test
      │
      ▼
Load Environment Variables
      │
      ▼
Launch Browser
      │
      ▼
Initialize Fixtures
      │
      ▼
Navigate to Application
      │
      ▼
Execute Test
      │
      ▼
Assertions
      │
      ▼
Generate Reports
      │
      ▼
Close Browser
```

---

# 📌 Framework Best Practices

- Keep locators inside Page Objects.
- Keep test data separate from test logic.
- Avoid hardcoded values.
- Follow reusable methods.
- Use meaningful locator names.
- Keep tests independent.
- Prefer explicit assertions.
- Follow clean folder structure.

---

# 📈 Future Enhancements

- Storage State Authentication
- API Testing Integration
- Docker Support
- GitHub Actions Pipeline
- Parallel Execution Optimization
- Retry Strategy Improvements
- Slack Notifications
- Azure DevOps Integration
- Jenkins Pipeline
- Performance Testing Support

---

# 🤝 Contribution

Contributions, issues, and feature requests are welcome.

If you'd like to improve this framework, feel free to fork the repository and submit a pull request.

---

# 👨‍💻 Author

## Sandeep Kumar

**QA Automation Engineer**

### Skills

- Playwright
- Selenium
- TypeScript
- Java
- API Testing
- SQL
- Jenkins
- Git
- GitHub Actions

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

It motivates further improvements and helps others discover the framework.