# Create Bug Test Plan

## Application Overview

A signed-in BuggyBoard user creates a bug from the board page. The title bar has a **New Bug** button that opens a **Create bug** modal. The modal asks for Title, Severity, Owner, and Description. It does not ask for an ID. Severity is a dropdown whose only choices are HIGH, MID, and LOW, so it cannot be left blank. The selected severity is colored the same way as on the board: HIGH is strong terracotta (`#b84a2e`), MID is amber (`#a67c47`), and LOW is muted sage (`#4a6b5e`), each with a tint of that color behind the text.

Owner starts as the signed-in user. Title and Description start empty, and the Title field is focused. Severity starts on MID. Every text field is required. Blank text and text that is only spaces are rejected, and the modal stays open with an alert naming each missing field: "Title is required.", "Owner is required.", and "Description is required." Leading and trailing spaces are removed before a bug is stored.

Save stores the bug, closes the modal, and shows a new row on the open board. The row has a new numeric ID, the severity in all caps, the trimmed title, and the trimmed owner. Description is not shown in the table; it is stored and visible when that row is opened. Cancel, the × in the upper right (the Close button), and Escape close the modal without saving. Clicking the dimmed area outside the modal does not close it and does not clear what was typed. Opening the modal again after a dismiss starts from the defaults, not the discarded draft.

The board may already list other bugs. Every scenario starts from the seed, which signs in as **buggy** and lands on `/board`. Assertions about a created or discarded bug must use the exact title from that scenario so they are not confused with rows already on the board.

## Test Scenarios

### 1. Opening the create-bug modal

**Seed:** `tests/seed.spec.ts`

#### 1.1. open-create-bug-modal

**File:** `tests/create-bug/open-create-bug-modal.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
    - expect: a modal titled "Create bug" is displayed
    - expect: the modal has a Title text field
    - expect: the modal has a Severity dropdown
    - expect: the modal has an Owner text field
    - expect: the modal has a Description text field
    - expect: the modal has a Save button
    - expect: the modal has a Cancel button
    - expect: the modal has a × button in the upper right corner

#### 1.2. modal-defaults-owner-and-severity

**File:** `tests/create-bug/modal-defaults-owner-and-severity.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
    - expect: the Title field is empty and focused
    - expect: the Description field is empty
    - expect: the Owner field is pre-filled with "buggy"
    - expect: the Severity dropdown has MID selected
    - expect: the Severity choices are only HIGH, MID, and LOW

#### 1.3. severity-dropdown-uses-severity-colors

**File:** `tests/create-bug/severity-dropdown-uses-severity-colors.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
    - expect: the Severity dropdown shows MID in the amber severity color (`#a67c47`) with a tint of that color behind the text
  2. Select "HIGH" in the Severity dropdown
    - expect: the Severity dropdown shows HIGH in the strong terracotta severity color (`#b84a2e`) with a tint of that color behind the text
  3. Select "LOW" in the Severity dropdown
    - expect: the Severity dropdown shows LOW in the muted sage severity color (`#4a6b5e`) with a tint of that color behind the text

### 2. Saving a bug

**Seed:** `tests/seed.spec.ts`

#### 2.1. save-bug-with-required-fields

**File:** `tests/create-bug/save-bug-with-required-fields.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type a unique title that begins with "Login fails with <plan-save>" into the Title field
  3. Select "HIGH" in the Severity dropdown
  4. Leave the Owner field as "buggy"
  5. Type "When I use < and > in my password, login fails." into the Description field
  6. Click the Save button
    - expect: the Create bug modal is closed
    - expect: the open bugs table has a new row with that exact title
    - expect: that row shows severity HIGH
    - expect: that row shows owner "buggy"
    - expect: that row shows a numeric ID
  7. Click the new row with that title
    - expect: the bug dialog shows that exact title
    - expect: the bug dialog shows severity HIGH
    - expect: the bug dialog shows owner "buggy"
    - expect: the bug dialog shows description "When I use < and > in my password, login fails."

#### 2.2. save-trims-leading-and-trailing-whitespace

**File:** `tests/create-bug/save-trims-leading-and-trailing-whitespace.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type a unique title that begins with "Login fails with <plan-trim>", with leading and trailing spaces, into the Title field
  3. Select "LOW" in the Severity dropdown
  4. Replace the Owner field with "  vanny  "
  5. Type "  Angle brackets < and > should be stored.  " into the Description field
  6. Click the Save button
    - expect: the Create bug modal is closed
    - expect: the open bugs table has a row whose title is that text with the leading and trailing spaces removed
    - expect: that row shows severity LOW
    - expect: that row shows owner "vanny"
    - expect: the table does not show the title or owner with the extra leading or trailing spaces
  7. Click that row
    - expect: the bug dialog shows the trimmed title
    - expect: the bug dialog shows owner "vanny"
    - expect: the bug dialog shows description "Angle brackets < and > should be stored."

#### 2.3. saved-bug-persists-after-reload

**File:** `tests/create-bug/saved-bug-persists-after-reload.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type a unique title that begins with "Login fails with <plan-reload>" into the Title field
  3. Select "MID" in the Severity dropdown
  4. Type "Still here after refresh." into the Description field
  5. Click the Save button
    - expect: the open bugs table shows a row with that exact title, severity MID, and owner "buggy"
  6. Note the numeric ID on that row
  7. Reload the page
    - expect: the board is still displayed
    - expect: the same row is still listed with that ID, severity MID, that exact title, and owner "buggy"

### 3. Closing without saving

**Seed:** `tests/seed.spec.ts`

#### 3.1. cancel-does-not-save

**File:** `tests/create-bug/cancel-does-not-save.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Login fails with <plan-cancel>" into the Title field
  3. Type "This draft should be discarded." into the Description field
  4. Click the Cancel button
    - expect: the Create bug modal is closed
    - expect: the bugs table does not contain "Login fails with <plan-cancel>"

#### 3.2. close-with-x-does-not-save

**File:** `tests/create-bug/close-with-x-does-not-save.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Login fails with <plan-close>" into the Title field
  3. Type "This draft should be discarded." into the Description field
  4. Click the × button in the upper right corner of the modal
    - expect: the Create bug modal is closed
    - expect: the bugs table does not contain "Login fails with <plan-close>"

#### 3.3. escape-does-not-save

**File:** `tests/create-bug/escape-does-not-save.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Login fails with <plan-escape>" into the Title field
  3. Type "This draft should be discarded." into the Description field
  4. Press the Escape key
    - expect: the Create bug modal is closed
    - expect: the bugs table does not contain "Login fails with <plan-escape>"

#### 3.4. backdrop-click-keeps-modal-open

**File:** `tests/create-bug/backdrop-click-keeps-modal-open.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Login fails with <plan-backdrop>" into the Title field
  3. Select "LOW" in the Severity dropdown
  4. Replace the Owner field with "vanny"
  5. Type "Keep this draft." into the Description field
  6. Click the dimmed area outside the modal
    - expect: the Create bug modal remains open
    - expect: the Title field still contains "Login fails with <plan-backdrop>"
    - expect: Severity is still LOW
    - expect: the Owner field still contains "vanny"
    - expect: the Description field still contains "Keep this draft."

#### 3.5. reopening-modal-clears-entered-data

**File:** `tests/create-bug/reopening-modal-clears-entered-data.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Login fails with <plan-reopen>" into the Title field
  3. Select "HIGH" in the Severity dropdown
  4. Replace the Owner field with "vanny"
  5. Type "This draft should be discarded." into the Description field
  6. Click the Cancel button
    - expect: the Create bug modal is closed
  7. Click the "New Bug" button in the title bar
    - expect: the Title field is empty and focused
    - expect: the Description field is empty
    - expect: the Owner field is "buggy"
    - expect: Severity is MID

### 4. Required fields

**Seed:** `tests/seed.spec.ts`

#### 4.1. save-blocked-when-text-fields-blank

**File:** `tests/create-bug/save-blocked-when-text-fields-blank.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Clear the Owner field
  3. Leave Title and Description empty
  4. Click the Save button
    - expect: the Create bug modal remains open
    - expect: an alert lists "Title is required."
    - expect: the alert lists "Owner is required."
    - expect: the alert lists "Description is required."
    - expect: the bugs table does not gain a row with an empty title

#### 4.2. title-must-not-be-blank

**File:** `tests/create-bug/title-must-not-be-blank.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Leave the Title field empty
  3. Leave the Owner field as "buggy"
  4. Type "When I use < and > in my password, login fails." into the Description field
  5. Click the Save button
    - expect: the Create bug modal remains open
    - expect: an alert says "Title is required."
    - expect: the alert does not say "Owner is required."
    - expect: the alert does not say "Description is required."
    - expect: the Description field still contains "When I use < and > in my password, login fails."

#### 4.3. description-must-not-be-blank

**File:** `tests/create-bug/description-must-not-be-blank.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Login fails with <plan-description>" into the Title field
  3. Leave the Owner field as "buggy"
  4. Leave the Description field empty
  5. Click the Save button
    - expect: the Create bug modal remains open
    - expect: an alert says "Description is required."
    - expect: the alert does not say "Title is required."
    - expect: the alert does not say "Owner is required."
    - expect: the Title field still contains "Login fails with <plan-description>"
    - expect: the bugs table does not contain "Login fails with <plan-description>"

#### 4.4. owner-must-not-be-blank

**File:** `tests/create-bug/owner-must-not-be-blank.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Login fails with <plan-owner>" into the Title field
  3. Clear the Owner field
  4. Type "When I use < and > in my password, login fails." into the Description field
  5. Click the Save button
    - expect: the Create bug modal remains open
    - expect: an alert says "Owner is required."
    - expect: the alert does not say "Title is required."
    - expect: the alert does not say "Description is required."
    - expect: the bugs table does not contain "Login fails with <plan-owner>"

#### 4.5. whitespace-only-title-is-rejected

**File:** `tests/create-bug/whitespace-only-title-is-rejected.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "   " into the Title field
  3. Leave the Owner field as "buggy"
  4. Type "When I use < and > in my password, login fails." into the Description field
  5. Click the Save button
    - expect: the Create bug modal remains open
    - expect: an alert says "Title is required."

#### 4.6. whitespace-only-description-is-rejected

**File:** `tests/create-bug/whitespace-only-description-is-rejected.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Login fails with <plan-blank-description>" into the Title field
  3. Leave the Owner field as "buggy"
  4. Type "   " into the Description field
  5. Click the Save button
    - expect: the Create bug modal remains open
    - expect: an alert says "Description is required."
    - expect: the bugs table does not contain "Login fails with <plan-blank-description>"

#### 4.7. whitespace-only-owner-is-rejected

**File:** `tests/create-bug/whitespace-only-owner-is-rejected.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Login fails with <plan-blank-owner>" into the Title field
  3. Replace the Owner field with "   "
  4. Type "When I use < and > in my password, login fails." into the Description field
  5. Click the Save button
    - expect: the Create bug modal remains open
    - expect: an alert says "Owner is required."
    - expect: the bugs table does not contain "Login fails with <plan-blank-owner>"
