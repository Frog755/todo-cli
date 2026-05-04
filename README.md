# CLI TODO Tool

A simple, powerful command-line TODO application with priority levels and filtering.

## Features

- ✅ Add tasks with optional priority (High/Medium/Low)
- ✅ List tasks with filtering and sorting
- ✅ Complete tasks with confirmation
- ✅ Delete tasks
- ✅ Persistent storage (JSON file)
- ✅ Interactive prompts

## Installation

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Make executable (optional)
chmod +x bin/todo.js
```

## Usage

### Add a Task

```bash
node dist/index.ts add Buy milk
# Output: ✓ Added: Buy milk #1

# With priority
node dist/index.ts add Buy milk --priority 1
# Output: ✓ Added: Buy milk #1 (Priority: High)
```

### List Tasks

```bash
# List pending tasks (default)
node dist/index.ts list
# Output:
# ID  NAME                    PRIORITY  STATUS    TIME
# ──────────────────────────────────────────────────
# 1   Buy milk                High      Pending   2026-05-01 10:30

# List all tasks
node dist/index.ts list --all

# Show completed tasks
node dist/index.ts list --completed

# Filter by priority
node dist/index.ts list --priority 1

# Sort by priority
node dist/index.ts list --sort priority
```

### Complete a Task

```bash
node dist/index.ts complete 1
# Interactive prompt: Complete "Buy milk"? [y/N]
```

### Delete a Task

```bash
node dist/index.ts delete 1
# Interactive prompt: Delete "Buy milk"? [y/N]
```

## Command Line Interface

### add
```bash
todo add <name> [--priority 1|2|3]
```

### list
```bash
todo list [--all|--completed|--priority N] [--sort time|priority|name]
```

### complete
```bash
todo complete <id|name>
```

### delete
```bash
todo delete <id|name>
```

## Project Structure

```
todo-cli/
├── src/
│   ├── task-storage.ts   # Data storage logic
│   └── index.ts          # Main application
├── bin/
│   └── todo.js           # Executable wrapper
├── data/
│   └── tasks.json        # Task storage (auto-created)
├── dist/                 # Compiled JavaScript
├── package.json
├── tsconfig.json
└── README.md
```

## Implementation Details

### Phase 1: Setup
- TypeScript for type safety
- JSON file for persistent storage
- Inquirer for interactive prompts

### Phase 2: Add Command
- Task name validation (required, max 200 chars)
- Priority levels: 1=High, 2=Medium, 3=Low
- Sequential ID generation

### Phase 3: List Command
- Filtering: pending/completed/all
- Sorting: time/priority/name
- Formatted table output

### Phase 4: Complete Command
- Task identification by ID or name
- Confirmation before completion
- Status update with timestamp

### Phase 5: Delete Command
- Task identification by ID or name
- Confirmation before deletion
- Automatic ID renumbering

## Data Storage

Tasks are stored in `data/tasks.json`:

```json
[
  {
    "id": 1,
    "name": "Buy milk",
    "priority": 1,
    "status": "pending",
    "createdAt": "2026-05-01 10:30"
  }
]
```

## Development

```bash
# Watch mode for development
npm run dev

# Build for production
npm run build

# Run tests
npm test
```

## Future Enhancements

- [ ] Undo/redo functionality
- [ ] Task editing
- [ ] Batch operations
- [ ] Statistics and analytics
- [ ] Export to CSV/JSON
- [ ] Color terminal output
- [ ] Configuration file

## License

MIT
