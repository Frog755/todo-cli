# Task Addition

## Overview
Allows users to add new tasks to their TODO list through the CLI interface.

## Requirements

### Core Functionality
- [ ] Accept task name as input
- [ ] Accept optional priority level
- [ ] Store task with timestamp and status

### Input Fields
- Task Name: required, single line
- Priority: optional, values: 1 (high), 2 (medium), 3 (low)

### Validation
- [ ] Task name cannot be empty
- [ ] Task name cannot contain only whitespace
- [ ] Priority must be 1, 2, or 3 if provided

### Behavior
- [ ] New tasks are added to the end of the list (uncompleted section)
- [ ] System generates unique task ID
- [ ] System confirms task was added (echo back the task details)
- [ ] Task is immediately visible when listing

## Acceptance Criteria

### Basic Addition
- [ ] Given user types `add Buy milk`, system responds with "Added: Buy milk (#1)"
- [ ] Given user types `add "Buy milk, eggs"`, system responds with task containing the full name
- [ ] Given user types `add` (no name), system shows error "Error: Task name is required"

### Priority Support
- [ ] Given user types `add Buy milk --priority 1`, system assigns high priority
- [ ] Given user types `add Buy milk --priority 2`, system assigns medium priority
- [ ] Given user types `add Buy milk --priority 3`, system assigns low priority
- [ ] Given user types `add Buy milk --priority 5`, system shows error "Priority must be 1-3"

### Empty Input Handling
- [ ] Given user types `add   ` (only spaces), system shows error
- [ ] Given user types `add ""` (empty quotes), system shows error

## Edge Cases

### Very Long Task Names
- [ ] Task name up to 200 characters: accepted
- [ ] Task name over 200 characters: error "Task name too long"

### Special Characters
- [ ] Task name with emoji: accepted
- [ ] Task name with quotes: handled correctly
- [ ] Task name with newlines: truncated to first line

### Immediate Listing
- [ ] After adding a task, `list` command immediately shows the new task

## Dependencies
- **Requires:** None (addition doesn't depend on other topics)

## Notes
- Priority can be specified as `--priority 1` or `-p 1`
- Default priority is 2 (medium)
- Task ID is sequential (1, 2, 3...)
