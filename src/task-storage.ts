// Task storage class for CLI TODO tool

export interface Task {
  id: number;
  name: string;
  priority: 1 | 2 | 3 | null; // 1=high, 2=medium, 3=low, null=none
  status: 'pending' | 'completed';
  createdAt: string;
  completedAt?: string;
}

export class TaskStorage {
  private tasks: Task[] = [];
  private filePath: string;

  constructor(filePath: string = 'data/tasks.json') {
    this.filePath = filePath;
    this.loadTasks();
  }

  // Load tasks from JSON file
  private loadTasks(): void {
    try {
      const fs = require('fs');
      if (fs.existsSync(this.filePath)) {
        const data = fs.readFileSync(this.filePath, 'utf-8');
        this.tasks = JSON.parse(data);
        // Validate and sort by ID
        this.tasks.sort((a, b) => a.id - b.id);
      } else {
        this.tasks = [];
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
      this.tasks = [];
    }
  }

  // Save tasks to JSON file
  private saveTasks(): void {
    try {
      const fs = require('fs');
      const dir = this.filePath.substring(0, this.filePath.lastIndexOf('/'));
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.filePath, JSON.stringify(this.tasks, null, 2));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  }

  // Get all tasks
  getAllTasks(): Task[] {
    return [...this.tasks];
  }

  // Get pending tasks
  getPendingTasks(): Task[] {
    return this.tasks.filter(t => t.status === 'pending');
  }

  // Get completed tasks
  getCompletedTasks(): Task[] {
    return this.tasks.filter(t => t.status === 'completed');
  }

  // Add a new task
  addTask(name: string, priority: 1 | 2 | 3 | null = null): Task {
    const newId = this.tasks.length > 0 ? this.tasks[this.tasks.length - 1].id + 1 : 1;
    const task: Task = {
      id: newId,
      name,
      priority,
      status: 'pending',
      createdAt: this.getCurrentTimestamp(),
    };
    this.tasks.push(task);
    this.saveTasks();
    return task;
  }

  // Get task by ID
  getTaskById(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }

  // Get task by name (exact match)
  getTaskByName(name: string): Task | undefined {
    return this.tasks.find(t => t.name.toLowerCase() === name.toLowerCase());
  }

  // Update task status
  updateTaskStatus(id: number, status: 'pending' | 'completed'): Task | null {
    const task = this.getTaskById(id);
    if (!task) return null;

    task.status = status;
    if (status === 'completed') {
      task.completedAt = this.getCurrentTimestamp();
    }
    this.saveTasks();
    return task;
  }

  // Delete task
  deleteTask(id: number): boolean {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return false;

    this.tasks.splice(index, 1);
    // Renumber IDs
    this.tasks.forEach((t, i) => t.id = i + 1);
    this.saveTasks();
    return true;
  }

  // Filter tasks by priority
  getTasksByPriority(priority: number): Task[] {
    return this.tasks.filter(t => t.priority === priority);
  }

  // Get unique priorities used
  getPriorities(): number[] {
    const priorities = this.tasks.map(t => t.priority).filter((p): p is 1 | 2 | 3 => p !== null);
    return [...new Set(priorities)].sort((a, b) => a - b);
  }

  // Get task count by status
  getTaskCounts(): { total: number; pending: number; completed: number } {
    const total = this.tasks.length;
    const pending = this.tasks.filter(t => t.status === 'pending').length;
    const completed = this.tasks.filter(t => t.status === 'completed').length;
    return { total, pending, completed };
  }

  private getCurrentTimestamp(): string {
    return new Date().toISOString().replace('T', ' ').substring(0, 16);
  }
}
