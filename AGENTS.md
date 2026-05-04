# AGENTS.md

Operational guide for CLI TODO Tool.

## Build & Run

```bash
# Install dependencies
npm install

# Development (with type checking)
npm run dev

# Production build
npm run build

# Run directly (without build)
node src/index.ts
```

## Validation

```bash
# Build and check types
npm run build

# Run tests (if added)
npm test
```

## Project Structure

- `src/task-storage.ts` - Data layer (tasks CRUD operations)
- `src/index.ts` - CLI interface and command handling
- `data/tasks.json` - Persistent storage (auto-generated)
- `dist/` - Compiled JavaScript output

## Codebase Patterns

- TypeScript for type safety
- Export interfaces for testability
- Async/await for all I/O operations
- Error handling with console.error

## Operational Notes

- Tasks persist to `data/tasks.json`
- IDs are sequential and auto-renumbered after deletions
- Priorities: 1=High, 2=Medium, 3=Low
- Statuses: pending, completed
- Timestamp format: YYYY-MM-DD HH:MM
- 权限规则见全局 CLAUDE.md：必须先问你的是删除文件、git 历史重构、修改密钥 token、数据库迁移、git push 强制推送、全局依赖、公开发布；应主动问的是没指令、需要选择、涉及隐私、有风险、你可能关心；直接动手的是常规开发

## Common Tasks

### Add a new task feature
1. Create command handler in `src/index.ts`
2. Add validation logic
3. Write tests in `tests/`
4. Update README.md

### Change data storage
1. Modify `TaskStorage` class in `task-storage.ts`
2. Update `saveTasks()` and `loadTasks()`
3. Update `dist/` after changes
