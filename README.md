# Playwright AI Automation Project

## About the Project

This repository contains my hands-on work in AI-assisted test automation using Playwright, TypeScript, and Playwright MCP.

The project explores browser automation, reusable page objects, test data management, and AI agent context for understanding and working with an existing automation framework.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- Playwright MCP
- Git and GitHub
- Visual Studio Code

## Project Structure

```text
playwright_AI/
│
├── .playwright-mcp/
│
├── pages/
│   ├── BuzzPage.ts
│   ├── DashboardPage.ts
│   ├── LoginPage.ts
│   └── PIMPage.ts
│
├── tests/
│   ├── codegen.spec.ts
│   ├── example.spec.ts
│   ├── orangehrm-buzz.spec.ts
│   ├── orangehrm-login.spec.ts
│   ├── orangehrm-logout.spec.ts
│   └── orangehrm-pim.spec.ts
│
├── playwright-report/
├── test-results/
│
├── data.json
├── data.xlsx
├── loginData2.csv
├── package.json
├── package-lock.json
├── playwright.config.ts
│
└── playwright-mcp-context.md
```

## Key Areas of Practice

### 1. Playwright Automation
- Browser automation
- Web application testing
- Test execution
- Test scripts using TypeScript

### 2. Page Object Model
- Reusable page classes
- Login page
- Dashboard page
- Buzz page
- PIM page

### 3. OrangeHRM Application Testing
- Login functionality
- Logout functionality
- Dashboard interactions
- Buzz module testing
- PIM module testing

### 4. Data-Driven Testing
- JSON test data
- Excel test data
- CSV test data
- Managing test inputs

### 5. Playwright MCP and AI Context
- Playwright MCP integration
- AI agent context documentation
- Project structure analysis
- Reusing existing page objects and test implementations
- Understanding the existing automation framework before modifying files

## Application Under Test

OrangeHRM Demo Application:

https://opensource-demo.orangehrmlive.com/

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/deepthi4448/Playwright-AI-automation-project.git
```

### 2. Navigate to the project

```bash
cd Playwright-AI-automation-project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

### 5. Execute test cases

```bash
npx playwright test
```

### 6. View the HTML report

```bash
npx playwright show-report
```

## Learning Outcomes

- Understanding AI-assisted automation workflows.
- Working with Playwright MCP.
- Creating reusable page object classes.
- Automating real-world web application scenarios.
- Organizing test data using JSON, Excel, and CSV.
- Understanding framework structure and test execution.

## Author

**Deepthi Dandetikar**

GitHub: https://github.com/deepthi4448

---

This repository is part of my continuous learning journey in QA Automation and AI-assisted software testing.
