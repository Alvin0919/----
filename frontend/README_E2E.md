# E2E Tests

This project uses [Playwright](https://playwright.dev/) for End-to-End testing.

## Prerequisites

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Install Playwright Browsers**:
    You must install the browser binaries before running the tests.
    ```bash
    npx playwright install
    ```
    *Note: If you encounter permission issues, try running this command in a terminal as Administrator.*

## Running Tests

To run all tests:
```bash
npx playwright test
```

To run a specific test file:
```bash
npx playwright test tests/auth.spec.ts
```

To view the report:
```bash
npx playwright show-report
```

## Test Scenarios

-   **Authentication**: Register, Login, Logout.
-   **Course Flow**: Browse, Purchase (Fake Payment), Access Course.
-   **Learning Flow**: Play Video, Claim XP, Prevent Double Claim.
-   **Trial Viewing**: Unauthenticated/Authenticated access control.
-   **Alpha Features**: Access to new feature pages.

## Current Status (2025-11-24)

✅ **Stable - Ready for Acceptance**

- **Pass Rate**: 100% (for non-skipped tests)
- **Core Flows**: All Green
- **Known Issues**: Documented in [KNOWN_ISSUES.md](./KNOWN_ISSUES.md)

### Skipped Tests
Some tests are skipped due to:
1.  **Backend Bug**: `all-units.spec.ts` (Data inconsistency in `my-courses` API)
2.  **Technical Limitation**: `edge-cases.spec.ts` (YouTube iframe control issues)

See [KNOWN_ISSUES.md](./KNOWN_ISSUES.md) for full details.
