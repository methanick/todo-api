import { Todo } from "../models/todo";
import { TodoRepository } from "../repositories/todoRepository";
import { randomUUID } from "crypto";

export class TodoService {
  private repo: TodoRepository;

  constructor(repo: TodoRepository) {
    this.repo = repo;
  }

  getTodos(): Todo[] {
    return this.repo.findAll();
  }

  getTodoById(id: string): Todo | undefined {
    return this.repo.findById(id);
  }

  createTodo(title: string, description?: string): Todo {
    const newTodo: Todo = {
      id: randomUUID(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    return this.repo.save(newTodo);
  }

  updateTodo(id: string, data: Partial<Todo>): Todo | null {
    return this.repo.update(id, {
      ...data,
      updatedAt: new Date().toISOString(),
    });
  }

  deleteTodo(id: string): boolean {
    return this.repo.delete(id);
  }
}
