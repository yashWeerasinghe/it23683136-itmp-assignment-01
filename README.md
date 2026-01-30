```markdown
# Playwright Test Automation for Transliteration System

[![Playwright](https://img.shields.io/badge/Playwright-Test_Automation-149eca?logo=playwright)](https://playwright.dev)

Automated functional and UI test suite for evaluating the accuracy and robustness of a transliteration system (Singlish→Sinhala or Thanglish→Tamil) as part of IT3040 – ITPM Assignment 1.

## 📋 Project Overview

This repository contains a comprehensive Playwright test automation suite that validates:
- ✅ 24+ positive functional test cases covering correct transliteration scenarios
- ❌ 10+ negative functional test cases identifying conversion failures
- 🖥️ 1 UI test case validating real-time output behavior
- Coverage across 20+ linguistic dimensions including sentence structures, grammar variations, mixed-language inputs, formatting edge cases, and informal language patterns

## 🛠️ Prerequisites

Before running the tests, ensure you have the following installed:

- **Node.js** v18 or higher ([Download](https://nodejs.org/))
- **npm** v9 or higher (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))

## ⚙️ Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/yashWeerasinghe/it23683136-itmp-assignment-01.git
   cd transliteration-tests
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## ▶️ Running Tests

### Run all tests
```bash
npx playwright test
```

### Run tests with HTML reporter (recommended for visual results)
```bash
npx playwright test --reporter=html
npx playwright show-report
```

### Run specific test categories
```bash
# Positive functional tests only
npx playwright test --grep "Pos_Fun"

# Negative functional tests only
npx playwright test --grep "Neg_Fun"

# UI tests only
npx playwright test --grep "UI"
```

### Run in headed mode (visible browser)
```bash
npx playwright test --headed
```

## 📂 Project Structure

```
transliteration-tests/
├── tests/                    # Test specification files
│   ├── translator.spec.js  # All functional test cases (24+ positive, 10+ \
├── playwright.config.js    # Playwright configuration
├── package.json            # Project dependencies and scripts
├── package-lock.json       # Dependency lock file
└── README.md               # This file
```

## 📊 Viewing Results

After test execution:

1. **HTML Report**: Open `playwright-report/index.html` in your browser or run:
   ```bash
   npx playwright show-report
   ```

2. **Console Output**: Test results with PASS/FAIL status appear directly in the terminal

3. **Test Documentation**: Full test case details (inputs, expected/actual outputs, coverage analysis) are documented in `data/test-cases.xlsx`

## 🔍 Test Coverage Highlights

Tests validate transliteration accuracy across:
- Sentence structures (simple, compound, complex)
- Grammar variations (tenses, negation, pronouns)
- Input lengths (short ≤30 chars, medium 31-299 chars, long ≥300 chars)
- Mixed-language content (English terms embedded in source language)
- Formatting edge cases (punctuation, numbers, spacing variations)
- Real-world usage patterns (greetings, requests, slang, colloquialisms)

## ⚠️ Important Notes

- Tests are designed for **functional validation only** – backend APIs, performance, and security testing are explicitly out of scope per assignment requirements
- The test suite complies with academic integrity guidelines – all test cases are original implementations not derived from sample templates
- For Option 1 (Singlish→Sinhala): Tests target https://www.swifttranslator.com/
- For Option 2 (Thanglish→Tamil): Tests target https://tamil.changathi.com/

## 📚 Assignment Reference

- **Course**: IT3040 – ITPM (Semester 1)
- **Assignment**: Assignment 1
- **Program**: BSc(Hons) in Information Technology Year 3
- **Submission Requirements**: Playwright project + Excel test documentation

## 📜 Academic Integrity

This test automation suite was developed individually for academic assessment purposes. All test scenarios, implementations, and documentation are original work created specifically for IT3040 Assignment 1 submission.

---

*Repository prepared for submission to CourseWeb – Registration Number: [IT23683136]*
