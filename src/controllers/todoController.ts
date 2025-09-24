import { Request, Response } from "express";
import { TodoService } from "../services/todoService";

export class TodoController {
  private service: TodoService;

  constructor(service: TodoService) {
    this.service = service;
  }

  getTodos = (req: Request, res: Response) => {
    res.json(this.service.getTodos());
  };

  getTodoById = (req: Request, res: Response) => {
    const id = req.params.id;
    const todo = this.service.getTodoById(id);
    if (!todo) return res.status(404).json({ message: "Not found" });
    res.json(todo);
  };

  createTodo = (req: Request, res: Response) => {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ message: "Title required" });
    const todo = this.service.createTodo(title, description);
    res.status(201).json(todo);
  };

  updateTodo = (req: Request, res: Response) => {
    const id = req.params.id;
    const updated = this.service.updateTodo(id, req.body);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  };

  deleteTodo = (req: Request, res: Response) => {
    const id = req.params.id;
    const ok = this.service.deleteTodo(id);
    if (!ok) return res.status(404).json({ message: "Not found" });
    res.status(204).send();
  };
}
