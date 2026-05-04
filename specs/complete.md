# Task Completion

## Overview
Allows users to mark tasks as completed with confirmation.

## Requirements

### Core Functionality
- [ ] Accept task ID or name to identify task
- [ ] Mark task as completed
- [ ] Move completed task to completed list (or mark as completed)
- [ ] Update timestamp to completion time

### Task Identification
- [ ] Accept task ID: `complete 1`
- [ ] Accept task name (exact match): `complete Buy milk`
- [ ] Accept task name (partial match): `complete milk` (matches "Buy milk")

### Confirmation
- [ ] Display task being completed
- [ ] Ask for confirmation: "Complete 'Buy milk'? [y/N]"
- [ ] Confirm only on user input 'y' or 'Y'

### Feedback
- [ ] Confirm completion: "Completed: Buy milk (#1)"
- [ ] Show updated list after completion
- [ ] Show error if task not found

## Acceptance Criteria

### By ID
- [ ] Given user types `complete 1`, system marks task #1 as completed
- [ ] Given user types `complete 999`, system shows "Task not found: 999"

### By Name
- [ ] Given user types `complete Buy milk`, system marks task #1 as completed
- [ ] Given user types `complete Milk` (case mismatch), system shows "Task not found: Milk"
- [ ] Given user types `complete milk` (partial), system finds "Buy milk"

### Confirmation Flow
- [ ] System shows task details and asks "Complete this task? [y/N]"
- [ ] User types 'y' → task completed
- [ ] User types 'N' → task not completed
- [ ] User types anything else → task not completed

### Completion State
- [ ] Completed task is no longer shown in `list` (default)
- [ ] Completed task is shown in `list --completed`
- [ ] Completed task timestamp is set to completion time

### Multiple Matches
- [ ] If 2+ tasks match "milk", show "Multiple matches: 1, 3" and ask for ID
- [ ] Prevent accidental completion of wrong task

## Edge Cases

### Completing Already Completed Task
- [ ] Given task #1 is already completed, system shows "Task already completed"

### Completing Non-existent Task
- [ ] Given task ID doesn't exist, show "Task not found: X"
- [ ] Given task name doesn't exist, show "Task not found: X"

### Space in Task Name
- [ ] Given task name "Buy milk", `complete "Buy milk"` works
- [ ] Given task name "Buy milk", `complete Buy milk` works (quoted or not)

## Dependencies
- **Requires:** Task storage system
- **Provides:** Completion status to task list

## Notes
- Completed tasks are permanently marked, but can be restored with `restore` (future feature)
- Priority and other metadata are preserved when completing
- Completion timestamp format: "YYYY-MM-DD HH:MM"
