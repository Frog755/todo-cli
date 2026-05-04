#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const inquirer_1 = __importDefault(require("inquirer"));
const task_storage_js_1 = require("./task-storage.js");
const storage = new task_storage_js_1.TaskStorage();
async function main() {
    const args = process.argv.slice(2);
    if (args.length === 0 || args[0] === 'help' || args[0] === '-h') {
        showHelp();
        process.exit(0);
    }
    const command = args[0];
    const commandArgs = args.slice(1);
    switch (command) {
        case 'add':
            await handleAdd(commandArgs);
            break;
        case 'list':
            await handleList(commandArgs);
            break;
        case 'complete':
            await handleComplete(commandArgs);
            break;
        case 'delete':
            await handleDelete(commandArgs);
            break;
        default:
            console.error(`Unknown command: ${command}`);
            showHelp();
            process.exit(1);
    }
}
async function handleAdd(args) {
    // Check if priority is provided
    let priority = null;
    let nameParts = [];
    // Parse arguments
    for (let i = 0; i < args.length; i++) {
        if (args[i].startsWith('--priority')) {
            const priorityStr = args[i].split('=')[1] || args[i + 1];
            const p = parseInt(priorityStr);
            if (p >= 1 && p <= 3) {
                priority = p;
            }
        }
        else {
            nameParts.push(args[i]);
        }
    }
    const name = nameParts.join(' ');
    if (!name || name.trim().length === 0) {
        console.error('Error: Task name is required');
        process.exit(1);
    }
    if (name.length > 200) {
        console.error('Error: Task name too long (max 200 characters)');
        process.exit(1);
    }
    const task = storage.addTask(name.trim(), priority);
    console.log(`✓ Added: ${task.name} #${task.id}${priority ? ` (Priority: ${getPriorityLabel(priority)})` : ''}`);
}
async function handleList(args) {
    let filter = 'pending'; // default
    let sortBy = 'time'; // default
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (arg === '--all') {
            filter = 'all';
        }
        else if (arg === '--completed') {
            filter = 'completed';
        }
        else if (arg === '--priority') {
            const priority = parseInt(args[i + 1]);
            if (priority >= 1 && priority <= 3) {
                filter = `priority-${priority}`;
                i++;
            }
        }
        else if (arg === '--sort') {
            const sort = args[i + 1];
            if (sort === 'time' || sort === 'priority' || sort === 'name') {
                sortBy = sort;
                i++;
            }
        }
    }
    let tasks = [];
    switch (filter) {
        case 'all':
            tasks = storage.getAllTasks();
            break;
        case 'completed':
            tasks = storage.getCompletedTasks();
            break;
        default:
            tasks = storage.getPendingTasks();
    }
    if (sortBy === 'priority') {
        // Sort by priority: 1 > 2 > 3
        tasks.sort((a, b) => {
            if (a.priority === b.priority)
                return 0;
            if (a.priority === null)
                return 1;
            if (b.priority === null)
                return -1;
            return a.priority - b.priority;
        });
    }
    else if (sortBy === 'name') {
        tasks.sort((a, b) => a.name.localeCompare(b.name));
    }
    else {
        // Default: by time (newest first)
        tasks.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    if (tasks.length === 0) {
        if (filter === 'all') {
            console.log('No tasks found.');
        }
        else if (filter === 'completed') {
            console.log('No completed tasks.');
        }
        else {
            console.log('No pending tasks.');
        }
        return;
    }
    console.log('\nID  NAME                    PRIORITY  STATUS    TIME');
    console.log('─'.repeat(55));
    const maxNameLength = 20;
    tasks.forEach(task => {
        const name = task.name.length > maxNameLength
            ? task.name.substring(0, maxNameLength - 3) + '...'
            : task.name.padEnd(maxNameLength);
        const priority = task.priority ? getPriorityLabel(task.priority) : '-'.padEnd(7);
        const status = task.status === 'completed' ? 'Completed'.padEnd(8) : 'Pending'.padEnd(8);
        const time = task.createdAt;
        console.log(`${task.id.toString().padStart(2)}  ${name}  ${priority}  ${status}  ${time}`);
    });
    console.log(`\nTotal: ${tasks.length} task${tasks.length !== 1 ? 's' : ''}`);
}
async function handleComplete(args) {
    if (args.length === 0) {
        console.error('Error: Provide task ID or name');
        showHelp();
        process.exit(1);
    }
    const identifier = args[0];
    let task;
    // Try to parse as ID first
    const id = parseInt(identifier);
    if (!isNaN(id)) {
        task = storage.getTaskById(id);
    }
    // If not found by ID, try by name
    if (!task) {
        task = storage.getTaskByName(identifier);
    }
    if (!task) {
        console.error(`Error: Task not found: ${identifier}`);
        process.exit(1);
    }
    if (task.status === 'completed') {
        console.error(`Error: Task already completed: ${task.name}`);
        process.exit(1);
    }
    // Ask for confirmation
    const { confirmed } = await inquirer_1.default.prompt([
        {
            type: 'confirm',
            name: 'confirmed',
            message: `Complete "${task.name}"?`,
            default: false,
        }
    ]);
    if (!confirmed) {
        console.log('Cancelled.');
        process.exit(0);
    }
    storage.updateTaskStatus(task.id, 'completed');
    console.log(`✓ Completed: ${task.name} #${task.id}`);
}
async function handleDelete(args) {
    if (args.length === 0) {
        console.error('Error: Provide task ID or name');
        showHelp();
        process.exit(1);
    }
    const identifier = args[0];
    let task;
    // Try to parse as ID first
    const id = parseInt(identifier);
    if (!isNaN(id)) {
        task = storage.getTaskById(id);
    }
    // If not found by ID, try by name
    if (!task) {
        task = storage.getTaskByName(identifier);
    }
    if (!task) {
        console.error(`Error: Task not found: ${identifier}`);
        process.exit(1);
    }
    // Ask for confirmation
    const { confirmed } = await inquirer_1.default.prompt([
        {
            type: 'confirm',
            name: 'confirmed',
            message: `Delete "${task.name}"?`,
            default: false,
        }
    ]);
    if (!confirmed) {
        console.log('Cancelled.');
        process.exit(0);
    }
    storage.deleteTask(task.id);
    console.log(`✓ Deleted: ${task.name} #${task.id}`);
}
function getPriorityLabel(priority) {
    const labels = { 1: 'High', 2: 'Medium', 3: 'Low' };
    return labels[priority];
}
function showHelp() {
    console.log(`
CLI TODO Tool

Usage:
  todo <command> [options]

Commands:
  add <name> [--priority 1|2|3]
    Add a new task
    Priority: 1=High, 2=Medium, 3=Low (default: None)

  list [--all|--completed|--priority N] [--sort time|priority|name]
    List tasks
    --all: Show all tasks
    --completed: Show only completed
    --priority N: Show only priority N
    --sort: Sort by time (default), priority, or name

  complete <id|name>
    Mark a task as completed

  delete <id|name>
    Delete a task

Examples:
  todo add Buy milk
  todo add Buy milk --priority 1
  todo list
  todo list --all
  todo list --sort priority
  todo complete 1
  todo delete 1

`);
}
main().catch(error => {
    console.error('Error:', error);
    process.exit(1);
});
