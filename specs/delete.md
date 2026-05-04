# Task Deletion

## Overview
Allows users to remove tasks from the TODO list.

## Requirements

### Core Functionality
- [ ] Accept task ID to delete
- [ ] Ask for confirmation before deletion
- [ ] Remove task from storage
- [ ] Show confirmation after deletion

### Task Identification
- [ ] Accept task ID: `delete 1`
- [ ] Accept task name (exact match): `delete Buy milk`
- [ ] Accept task name (partial match): `delete milk`

### Confirmation
- [ ] Display task being deleted
- [ ] Ask for confirmation: "Delete 'Buy milk'? [y/N]"
- [ ] Confirm only on user input 'y' or 'Y'

### Feedback
- [ ] Confirm deletion: "Deleted: Buy milk (#1)"
- [ ] Show updated list after deletion
- [ ] Show error if task not found

## Acceptance Criteria

### By ID
- [ ] Given user types `delete 1`, task #1 is deleted
- [ ] Given user types `delete 999`, system shows "Task not found: 999"

### By Name
- [ ] Given user types `delete Buy milk`, task #1 is deleted
- [ ] Given user types `delete Milk`, system shows "Task not found: Milk"

### Confirmation Flow
- [ ] System shows task details and asks "Delete this task? [y/N]"
- [ ] User types 'y' → task deleted
- [ ] User types 'N' → task not deleted
- [ ] User types anything else → task not deleted

### Immediate Effect
- [ ] After deletion, `list` shows updated list (missing deleted task)
- [ ] If all tasks are deleted, `list` shows "No tasks found"

### Deleting Non-existent Task
- [ ] Given task ID doesn't exist, show "Task not found: X"
- [ ] Given task name doesn't exist, show "Task not found: X"

## Edge Cases

### Deleting Already Completed Task
- [ ] Given completed task #1, can still be deleted
- [ ] System asks for confirmation: "Delete completed task 'Buy milk'? [y/N]"

### Deleting Last Task
- [ ] Given only 1 task exists, after deletion list is empty
- [ ] System shows "All tasks deleted"

### Bulk Deletion (Future)
- [ ] [Future] `delete --completed` to delete all completed tasks

## Dependencies
- **Requires:** Task storage system
- **Provides:** Removal of tasks from storage

## Notes
- Deleted tasks are permanently removed (no undo for now)
- Completed tasks can be deleted, but user is warned
- Task ID numbers don't reset after deletion (continues from 1)
