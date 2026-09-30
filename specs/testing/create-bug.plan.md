# Create Bug Test Plan

## Application Overview

A logged-in user creates a bug from the board page. The title bar has a **New Bug** button that opens a **Create bug** modal. The modal collects a title, a severity (HIGH, MID, or LOW), an owner, and a description. The bug ID is assigned when the bug is saved. There is no ID field in the modal.

Severity is a dropdown. It always has one option selected, defaults to MID, and shows the selected value in the same colors used on the board: HIGH is strong terracotta, MID is amber, and LOW is muted sage. Owner starts as the logged-in user. The seed logs in as the first user in `users.json`, so that default is **buggy**.

Save stores the bug, trims leading and trailing whitespace, closes the modal, and shows the new bug on the Open board. Cancel, the X button (accessible name **Close**), and the Escape key close the modal without saving. Clicking the dimmed backdrop does not close the modal and does not clear what was typed. Save with a blank or whitespace-only title, owner, or description leaves the modal open and lists which fields are required.

Each scenario starts from `tests/seed.spec.ts` (already logged in on the board) and does not depend on bugs created by another scenario. A scenario that saves a bug removes that bug after its assertions so the board is left as the seed found it.

## Test Scenarios

### 1. Opening the create-bug modal

**Seed:** `tests/seed.spec.ts`

#### 1.1. should-open-the-create-bug-modal

**File:** `tests/create-bug/should-open-the-create-bug-modal.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
    - expect: a dialog titled "Create bug" is displayed
    - expect: the page URL remains the board page
    - expect: the modal has a Title field, and that field has focus
    - expect: the modal has a Severity dropdown
    - expect: the modal has an Owner field
    - expect: the modal has a Description field
    - expect: the modal has a "Save" button and a "Cancel" button
    - expect: the modal has a "Close" button, shown as an X, in the upper right
    - expect: the modal has no ID field

#### 1.2. should-default-owner-to-the-current-user

**File:** `tests/create-bug/should-default-owner-to-the-current-user.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
    - expect: the Create bug modal is displayed
    - expect: the Owner field is pre-filled with "buggy"

#### 1.3. should-default-severity-to-mid

**File:** `tests/create-bug/should-default-severity-to-mid.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
    - expect: the Severity dropdown is displayed
    - expect: MID is the selected severity
    - expect: the only options are HIGH, MID, and LOW, shown in all caps
    - expect: there is no blank severity option

#### 1.4. should-color-code-the-selected-severity

**File:** `tests/create-bug/should-color-code-the-selected-severity.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
    - expect: the selected MID severity is shown in the amber color
  2. Select "HIGH" in the Severity dropdown
    - expect: the selected HIGH severity is shown in the strong terracotta color
  3. Select "LOW" in the Severity dropdown
    - expect: the selected LOW severity is shown in the muted sage color

#### 1.5. should-reset-the-modal-each-time-it-opens

**File:** `tests/create-bug/should-reset-the-modal-each-time-it-opens.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Brake pedal sticks" into the Title field
  3. Select "LOW" in the Severity dropdown
  4. Replace the Owner field with "vanny"
  5. Type "The pedal stays down after a stop." into the Description field
  6. Click the "Cancel" button
    - expect: the Create bug modal is closed
  7. Click the "New Bug" button in the title bar
    - expect: the Title field is empty
    - expect: the Description field is empty
    - expect: MID is the selected severity
    - expect: the Owner field is "buggy"
    - expect: no required-field alert is displayed

### 2. Saving a new bug

**Seed:** `tests/seed.spec.ts`

#### 2.1. should-save-a-bug-with-all-required-fields

**File:** `tests/create-bug/should-save-a-bug-with-all-required-fields.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Login fails with special characters" into the Title field
  3. Select "HIGH" in the Severity dropdown
  4. Leave the Owner field as "buggy"
  5. Type "When I use < and > in my password, login fails." into the Description field
  6. Click the "Save" button
    - expect: the Create bug modal is closed
    - expect: the Open board lists a bug titled "Login fails with special characters"
    - expect: that bug's row shows severity HIGH and owner buggy
    - expect: that bug's row shows a numeric ID that was not entered in the modal
  7. Click that bug's row
    - expect: the description is "When I use < and > in my password, login fails."
    - expect: the bug state is Open

#### 2.2. should-save-a-bug-with-a-different-owner

**File:** `tests/create-bug/should-save-a-bug-with-a-different-owner.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Headlight flickers on the highway" into the Title field
  3. Leave the Severity dropdown on MID
  4. Replace the Owner field with "vanny"
  5. Type "The driver-side headlight cuts out above 40 miles per hour." into the Description field
  6. Click the "Save" button
    - expect: the Create bug modal is closed
    - expect: the Open board lists "Headlight flickers on the highway" with severity MID and owner vanny

#### 2.3. should-trim-whitespace-when-saving-a-bug

**File:** `tests/create-bug/should-trim-whitespace-when-saving-a-bug.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "  Wiper motor groans  " into the Title field
  3. Select "LOW" in the Severity dropdown
  4. Replace the Owner field with "  vanny  "
  5. Type "  The wipers drag across a dry windshield.  " into the Description field
  6. Click the "Save" button
    - expect: the Create bug modal is closed
    - expect: the board shows the title "Wiper motor groans" and the owner "vanny"
  7. Click that bug's row
    - expect: the description is "The wipers drag across a dry windshield."

### 3. Dismissing the create-bug modal

**Seed:** `tests/seed.spec.ts`

#### 3.1. should-cancel-without-saving

**File:** `tests/create-bug/should-cancel-without-saving.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Should not save via Cancel" into the Title field
  3. Type "This bug must not be stored." into the Description field
  4. Click the "Cancel" button
    - expect: the Create bug modal is closed
    - expect: the board does not list "Should not save via Cancel"

#### 3.2. should-close-with-the-x-button-without-saving

**File:** `tests/create-bug/should-close-with-the-x-button-without-saving.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Should not save via X" into the Title field
  3. Type "This bug must not be stored." into the Description field
  4. Click the "Close" button in the upper right corner of the modal
    - expect: the Create bug modal is closed
    - expect: the board does not list "Should not save via X"

#### 3.3. should-close-with-escape-without-saving

**File:** `tests/create-bug/should-close-with-escape-without-saving.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Should not save via Escape" into the Title field
  3. Type "This bug must not be stored." into the Description field
  4. Press the Escape key
    - expect: the Create bug modal is closed
    - expect: the board does not list "Should not save via Escape"

#### 3.4. should-keep-the-modal-open-when-the-backdrop-is-clicked

**File:** `tests/create-bug/should-keep-the-modal-open-when-the-backdrop-is-clicked.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Brake pedal sticks" into the Title field
  3. Select "LOW" in the Severity dropdown
  4. Click the dimmed area outside the modal
    - expect: the Create bug modal remains open
    - expect: the Title field still reads "Brake pedal sticks"
    - expect: LOW remains the selected severity

### 4. Required fields

**Seed:** `tests/seed.spec.ts`

#### 4.1. should-show-every-missing-required-field

**File:** `tests/create-bug/should-show-every-missing-required-field.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Clear the Owner field
  3. Leave the Title field and the Description field blank
  4. Click the "Save" button
    - expect: the Create bug modal remains open
    - expect: an alert lists "Title is required."
    - expect: the alert lists "Owner is required."
    - expect: the alert lists "Description is required."
    - expect: the board does not gain a new bug

#### 4.2. should-require-a-title

**File:** `tests/create-bug/should-require-a-title.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Leave the Title field blank
  3. Leave the Owner field as "buggy"
  4. Type "The horn only works when the wheel is turned left." into the Description field
  5. Click the "Save" button
    - expect: the Create bug modal remains open
    - expect: an alert says "Title is required."
    - expect: the alert does not say that Owner or Description is required

#### 4.3. should-require-an-owner

**File:** `tests/create-bug/should-require-an-owner.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Trunk latch pops open" into the Title field
  3. Clear the Owner field
  4. Type "The trunk opens after a sharp bump." into the Description field
  5. Click the "Save" button
    - expect: the Create bug modal remains open
    - expect: an alert says "Owner is required."
    - expect: the alert does not say that Title or Description is required

#### 4.4. should-require-a-description

**File:** `tests/create-bug/should-require-a-description.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "Radio loses the station" into the Title field
  3. Leave the Owner field as "buggy"
  4. Leave the Description field blank
  5. Click the "Save" button
    - expect: the Create bug modal remains open
    - expect: an alert says "Description is required."
    - expect: the alert does not say that Title or Owner is required

#### 4.5. should-treat-whitespace-only-values-as-blank

**File:** `tests/create-bug/should-treat-whitespace-only-values-as-blank.spec.ts`

**Steps:**
  1. Click the "New Bug" button in the title bar
  2. Type "   " into the Title field
  3. Type "   " into the Owner field
  4. Type "   " into the Description field
  5. Click the "Save" button
    - expect: the Create bug modal remains open
    - expect: an alert lists "Title is required."
    - expect: the alert lists "Owner is required."
    - expect: the alert lists "Description is required."
    - expect: the board does not gain a new bug
