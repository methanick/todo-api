import { Todo } from "../models/todo";
import { readData, writeData } from "../utils/fileHelper";

export class TodoRepository {
  private todos: Todo[];

  constructor() {
    this.todos = readData<Todo>();
  }

  findAll(): Todo[] {
    return this.todos;
  }

  findById(id: string): Todo | undefined {
    return this.todos.find((t) => t.id === id);
  }

  save(todo: Todo): Todo {
    this.todos.push(todo);
    writeData(this.todos);
    return todo;
  }

  update(id: string, update: Partial<Todo>): Todo | null {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) return null;
    this.todos[index] = { ...this.todos[index], ...update };
    writeData(this.todos);
    return this.todos[index];
  }

  delete(id: string): boolean {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) return false;
    this.todos.splice(index, 1);
    writeData(this.todos);
    return true;
  }
}
