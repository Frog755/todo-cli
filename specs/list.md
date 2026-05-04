# Task Listing

## Overview
Displays tasks from the TODO list, with filtering and sorting options.

## Requirements

### Core Display
- [ ] Show all uncompleted tasks by default
- [ ] Show completed tasks when requested
- [ ] Show task ID, name, priority, and completion status
- [ ] Show timestamp (format: "YYYY-MM-DD HH:MM")

### Sorting
- [ ] Sort by time (newest first) by default
- [ ] Optionally sort by priority (high to low)
- [ ] Optionally sort alphabetically (A-Z)

### Filtering
- [ ] Default: show uncompleted tasks only
- [ ] Option to show all tasks
- [ ] Option to show only completed tasks
- [ ] Option to filter by priority (1, 2, 3)

## Display Format

```
ID  NAME                    PRIORITY  STATUS    TIME
1   Buy milk                1         Pending   2026-05-01 10:30
2   Read book               2         Pending   2026-05-01 11:15
3   Call mom                -         Completed 2026-05-01 09:00
```

## Acceptance Criteria

### Basic Listing
- [ ] Given user types `list`, system shows uncompleted tasks sorted by time
- [ ] Given user types `list --all`, system shows all tasks (uncompleted + completed)
- [ ] Given user types `list --completed`, system shows only completed tasks
- [ ] Given user types `list --priority 1`, system shows only priority 1 tasks

### Sorting
- [ ] Given `list --sort priority`, tasks sorted by priority (1 highest)
- [ ] Given `list --sort name`, tasks sorted alphabetically (A-Z)

### Empty List
- [ ] Given no tasks exist, system shows "No tasks found"
- [ ] Given all tasks are completed, `list` shows "No pending tasks"

### Task Details
- [ ] Task ID is shown as a number
- [ ] Task name is truncated if longer than 50 characters
- [ ] Priority is shown as "High", "Medium", "Low" or "-"
- [ ] Status is shown as "Pending" or "Completed"
- [ ] Timestamp is in readable format

## Edge Cases

### Large Task List
- [ ] List 100+ tasks: shows first 50 with "and X more" indicator
- [ ] Long task names: truncated with ellipsis (...)

### Special Formatting
- [ ] Completed tasks have strikethrough (if terminal supports)
- [ ] High priority tasks are marked with ⚠️
- [ ] Completed tasks appear at the bottom when --all is used

### Case Sensitivity
- [ ] Sorting is case-insensitive for names

## Dependencies
- **Requires:** Task storage system (from other topics)
- **Provides:** Display of task data to user

## Notes
- Default command is just `list` (equivalent to `list --pending`)
- Priority values: 1=High, 2=Medium, 3=Low
- Timestamp precision: minutes only (HH:MM)
