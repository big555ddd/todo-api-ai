import { Router } from "express";
import { body, param } from "express-validator";
import { store } from "../models/store";
import { validate } from "../middleware/validate";

const router = Router();

/**
 * Create todo
 */
router.post(
  "/",
  body("title").isString().notEmpty(),
  body("completed").optional().isBoolean(),
  validate,
  (req, res) => {
    const { title, completed = false } = req.body;
    const todo = { id: Date.now().toString(), title, completed };
    store.create(todo);
    res.status(201).json(todo);
  }
);

/**
 * Get all todos
 */
// GET /todos?page=1&limit=10
router.get("/", (req, res) => {
  let { page = "1", limit = "10" } = req.query;
  const pageNum = Math.max(1, parseInt(page as string, 10) || 1);
  const limitNum = Math.max(1, parseInt(limit as string, 10) || 10);
  const result = store.getAllPaginated(pageNum, limitNum);
  res.json(result);
});

/**
 * Get todo by id
 */
router.get("/:id", param("id").isString(), validate, (req, res) => {
  const todo = store.getById(req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});

/**
 * Update todo by id
 */
router.put(
  "/:id",
  param("id").isString(),
  body("title").optional().isString().notEmpty(),
  body("completed").optional().isBoolean(),
  validate,
  (req, res) => {
    const updated = store.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Todo not found" });
    res.json(updated);
  }
);

/**
 * Delete todo by id
 */
router.delete("/:id", param("id").isString(), validate, (req, res) => {
  const ok = store.delete(req.params.id);
  if (!ok) return res.status(404).json({ error: "Todo not found" });
  res.status(204).send();
});

export default router;
