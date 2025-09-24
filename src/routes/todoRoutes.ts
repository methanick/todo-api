import { Router } from "express";
import { TodoRepository } from "../repositories/todoRepository";
import { TodoService } from "../services/todoService";
import { TodoController } from "../controllers/todoController";

const repo = new TodoRepository();
const service = new TodoService(repo);
const controller = new TodoController(service);

const router = Router();

router.get("/", controller.getTodos);
router.get("/:id", controller.getTodoById);
router.post("/", controller.createTodo);
router.put("/:id", controller.updateTodo);
router.delete("/:id", controller.deleteTodo);

export default router;
