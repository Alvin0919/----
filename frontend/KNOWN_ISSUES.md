# E2E Test Known Issues

This document tracks known issues, bugs, and limitations in the End-to-End (E2E) test suite.

## 🔴 Backend Bugs

### 1. `/api/courses/my-courses` Returns Empty List
- **Status**: Open (P0)
- **Affected Tests**: `tests/all-units.spec.ts` (Skipped)
- **Description**: 
  The backend API `/api/courses/my-courses` consistently returns an empty array `[]` for a user who has successfully purchased courses, even though `/api/courses/{id}` correctly identifies the user as having purchased the course.
- **Root Cause Analysis**:
  - `existsByUserIdAndCourseId(userId, courseId)` returns `true`.
  - `findByUserId(userId)` returns `[]`.
  - This indicates a data inconsistency or transaction isolation issue in the backend.
- **Workaround**: None in E2E. Tests are skipped until backend is fixed.

## ⚠️ Technical Limitations

### 1. YouTube Iframe Control
- **Status**: Permanent Limitation
- **Affected Tests**: `tests/edge-cases.spec.ts` (API tests skipped)
- **Description**:
  The E2E tests cannot reliably trigger the `ended` event or simulate incomplete playback for YouTube iframes. This prevents automated testing of:
  - API submission blocking for incomplete lessons.
  - Duplicate XP claim prevention.
- **Mitigation**:
  - UI-level tests (`Scenario 8`) verify that the "Claim XP" button is hidden for incomplete lessons.
  - Backend `ProgressService` has unit/integration tests covering these validation logic.
  - API-level E2E tests are skipped with comments explaining the limitation.

## ⚠️ Flaky Tests

### 1. `tests/course.spec.ts`
- **Symptom**: Timeout in `beforeEach` hook waiting for `**/courses` redirection.
- **Context**: Occurs primarily when running the full test suite (`npm run test:e2e`). Passes consistently when run in isolation.
- **Cause**: Likely resource contention or network delays in the test environment causing the login redirection to exceed the timeout.

## 📝 Test Coverage Summary

- **Core User Flows**: ✅ 100% Covered & Passing
  - Authentication
  - Course Discovery & Purchase
  - Learning Flow (Lesson navigation, Progress)
  - Alpha Features
- **Edge Cases**: ⚠️ Partially Covered (UI only)
- **All Units Page**: 🔴 Blocked by Backend Bug
