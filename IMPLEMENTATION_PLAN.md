# Implementation Plan: CLI TODO Tool

## Overview
A command-line TODO tool with add, list, complete, and delete functionality. Stores data in a JSON file.

---

## Phase 1: Setup & Infrastructure

### [1.1] Initialize Project Structure
- [ ] Initialize Git repository (already done)
- [ ] Create package.json with dependencies
  - [ ] `package.json` with `main` entry point
  - [ ] TypeScript (for type safety)
  - [ ] `ts-node` for development
  - [ ] `inquirer` for interactive prompts
- [ ] Create project directory structure:
  - [ ] `src/` (source code)
  - [ ] `data/` (task storage file)
  - [ ] `bin/` (executable script)
- [ ] Create README.md

### [1.2] Create Task Data Structure
- [ ] Define TypeScript interfaces for tasks
  - [ ] `Task` interface (id, name, priority, status, createdAt, completedAt)
- [ ] Create `data/tasks.json` with empty array
- [ ] Implement `TaskStorage` class:
  - [ ] `loadTasks()` — read from JSON file
  - [ ] `saveTasks(tasks)` — write to JSON file
  - [ ] `getTasks()` — return all tasks
  - [ ] `addTask(task)` — add new task
  - [ ] `getTaskById(id)` — find by ID
  - [ ] `updateTaskStatus(id, status)` — mark complete/incomplete
  - [ ] `deleteTask(id)` — remove task
  - [ ] `getTasksByFilter(filter)` — helper for filtering

**Acceptance Criteria:**
- [ ] Task ID is sequential integer starting at 1
- [ ] Tasks persist to file after application restart
- [ ] Empty file returns empty array

---

## Phase 2: Add Command

### [2.1] Implement Add Command Logic
- [ ] Create `AddCommand` class
- [ ] Parse command arguments:
  - [ ] Task name from first argument
  - [ ] Priority from `--priority` flag (default: 2)
- [ ] Validate input:
  - [ ] Task name is required and non-empty
  - [ ] Priority must be 1, 2, or 3
  - [ ] Task name max 200 characters
- [ ] Generate task ID
- [ ] Add to storage
- [ ] Display success message

### [2.2] Add Command CLI Interface
- [ ] Create `bin/todo.js` entry point
- [ ] Implement argument parsing:
  - [ ] `add <name> [--priority 1|2|3]`
  - [ ] `list [--all|--completed|--priority N] [--sort priority|name]`
  - [ ] `complete <id|name>`
  - [ ] `delete <id|name>`
- [ ] Add help text (`--help` or `h`)
- [ ] Add error handling for invalid commands

**Acceptance Criteria:**
- [ ] `add Buy milk` creates task #1 with priority 2
- [ ] `add Buy milk --priority 1` creates high priority task
- [ ] Empty name shows error "Task name is required"
- [ ] Invalid priority shows error

---

## Phase 3: List Command

### [3.1] Implement List Command Logic
- [ ] Create `ListCommand` class
- [ ] Implement filtering:
  - [ ] `--all` — show all tasks
  - [ ] `--completed` — show only completed
  - [ ] `--priority N` — show only priority N
- [ ] Implement sorting:
  - [ ] `--sort time` (default: newest first)
  - [ ] `--sort priority` (high to low)
  - [ ] `--sort name` (A-Z)
- [ ] Format display:
  - [ ] Table format with columns: ID, Name, Priority, Status, Time
  - [ ] Truncate long names with ellipsis
  - [ ] Show "High", "Medium", "Low" for priorities
  - [ ] Show "-" for no priority

### [3.2] Handle Edge Cases
- [ ] Empty task list shows "No tasks found"
- [ ] No pending tasks shows "No pending tasks"
- [ ] 100+ tasks shows first 50 with "and X more"
- [ ] Completed tasks have strikethrough

**Acceptance Criteria:**
- [ ] `list` shows uncompleted tasks sorted by time
- [ ] `list --all` shows all tasks
- [ ] `list --completed` shows only completed
- [ ] `list --priority 1` shows only priority 1 tasks
- [ ] `list --sort priority` sorts by priority

---

## Phase 4: Complete Command

### [4.1] Implement Complete Command Logic
- [ ] Create `CompleteCommand` class
- [ ] Parse identifier:
  - [ ] ID: parse as integer
  - [ ] Name: search for exact or partial match
- [ ] Find task by ID or name
- [ ] Validate task exists
- [ ] Ask for confirmation (interactive prompt)
- [ ] Update task status to 'completed'
- [ ] Set completedAt timestamp
- [ ] Display confirmation

### [4.2] Handle Multiple Matches
- [ ] If 2+ tasks match name, list matches and ask for ID
- [ ] Show example: "Multiple matches: 1, 3, 5. Enter ID:"

**Acceptance Criteria:**
- [ ] `complete 1` marks task #1 as completed
- [ ] `complete Buy milk` marks task by name
- [ ] `complete` on completed task shows error
- [ ] Confirmation required before completing

---

## Phase 5: Delete Command

### [5.1] Implement Delete Command Logic
- [ ] Create `DeleteCommand` class
- [ ] Parse identifier (ID or name)
- [ ] Find task by ID or name
- [ ] Validate task exists
- [ ] Ask for confirmation
- [ ] Remove task from storage
- [ ] Display confirmation

**Acceptance Criteria:**
- [ ] `delete 1` removes task #1
- [ ] `delete Buy milk` removes by name
- [ ] Confirmation required before deleting
- [ ] Error if task not found

---

## Phase 6: Testing & Documentation

### [6.1] Write Tests
- [ ] Create `tests/` directory
- [ ] Unit tests for TaskStorage class
- [ ] Unit tests for AddCommand
- [ ] Unit tests for ListCommand
- [ ] Unit tests for CompleteCommand
- [ ] Unit tests for DeleteCommand
- [ ] Integration tests for full workflows

### [6.2] Update Documentation
- [ ] README.md with installation and usage
- [ ] Add examples for each command
- [ ] Document command line arguments
- [ ] Add troubleshooting section

**Acceptance Criteria:**
- [ ] All tests pass
- [ ] README covers all commands
- [ ] Commands work as documented

---

## Task Summary

**Total Tasks:** 50+
**Estimated Iterations:** 8-12
**Priority:** All tasks must be completed for a working tool

**Order of Execution:**
1. Setup (1.1, 1.2)
2. Add (2.1, 2.2)
3. List (3.1, 3.2)
4. Complete (4.1, 4.2)
5. Delete (5.1)
6. Test (6.1, 6.2)

**Estimated Completion:** 8-12 iterations
**Cost Estimate:** ~$5-10 USD
