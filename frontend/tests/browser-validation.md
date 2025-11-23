# Browser Control Validation Procedures

This document outlines manual validation procedures using browser automation to cross-verify E2E test results.

## Prerequisites

Before running browser control validation:
1. Backend must be running: `cd backend && mvn spring-boot:run`
2. Frontend must be running: `cd frontend && npm run dev`
3. Database must be running: `docker-compose up postgres`

## Validation Procedures

### 1. Trial Viewing (Unauthenticated)

**Scenario**: Verify unauthenticated users can view trial lessons without login

**Steps**:
1. Navigate to course page (e.g., `/courses/1`)
2. Verify trial lessons are marked/visible
3. Click on a trial lesson
4. Verify video player loads without login redirect
5. Verify no XP tracking/rewards shown for unauthenticated users

**Expected Result**: Trial lesson plays successfully without requiring authentication

---

### 2. Trial Viewing (Authenticated Non-Purchaser)

**Scenario**: Verify authenticated users without purchase can view trial lessons but not full course

**Steps**:
1. Register/login as new user
2. Navigate to course page without purchasing
3. Verify "Buy Now" button is visible
4. Click on trial lesson
5. Verify lesson plays
6. Verify "Unlock Full Course" message is shown
7. Try to access non-trial lesson
8. Verify non-trial lesson is locked or requires purchase

**Expected Result**: 
- Trial lessons accessible
- Non-trial lessons blocked
- Purchase prompt shown

---

### 3. Purchase Flow Validation

**Scenario**: Complete end-to-end purchase flow

**Steps**:
1. Login as authenticated user
2. Navigate to course page
3. Click "Buy Now"
4. Click "前往付款" (Go to Payment)
5. Verify payment page loads
6. Click "確認付款" (Confirm Payment)
7. Verify success page displays
8. Click "開始課程" (Start Course)
9. Verify course access is granted

**Expected Result**: Purchase completes successfully and course becomes accessible

---

### 4. Progress Tracking Validation

**Scenario**: Verify video progress is tracked and saved

**Steps**:
1. Login and access a purchased course
2. Start playing a lesson video
3. Watch for 10+ seconds (progress update interval)
4. Navigate away from lesson
5. Return to same lesson
6. Verify playback resumes from last position
7. Verify progress percentage is displayed

**Expected Result**: Progress is tracked and persisted correctly

---

### 5. XP Claim Validation

**Scenario**: Complete lesson and claim XP reward

**Steps**:
1. Login and access purchased course
2. Play lesson to completion (90%+ watched)
3. Verify "Claim XP" button appears
4. Verify button is enabled and pulsing
5. Click "Claim XP"
6. Verify success alert/message
7. Verify "XP Claimed" status shown
8. Verify navbar XP count updated
9. Try clicking claim button again
10. Verify no duplicate XP awarded

**Expected Result**: XP is awarded once per lesson, UI updates correctly

---

## Cross-Verification Report Format

After completing both E2E tests and browser control validation, document findings in this format:

```markdown
## Validation Report: [Feature Name]

### E2E Test Result
- Status: PASS/FAIL
- Notes: [any observations]

### Browser Control Result
- Status: PASS/FAIL
- Notes: [any observations]

### Consistency Check
- ✅ Results match / ❌ Discrepancy found
- Details: [explanation of any differences]

### Screenshots
- [include relevant screenshots from browser validation]
```

## Running Browser Control Validation

Use the browser_subagent tool with clear tasks for each validation scenario. Example:

```
Navigate to http://localhost:3000/courses/1, click on the first trial lesson, 
and verify the video player loads without requiring login. Take a screenshot 
of the video player for documentation.
```
