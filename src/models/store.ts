import { Todo } from "./todo";

const todos: Todo[] = [];

export const store = {
  getAllPaginated: (page: number, limit: number) => {
    const start = (page - 1) * limit;
    const end = start + limit;
    const items = todos.slice(start, end);
    return {
      items,
      total: todos.length,
      page,
      limit,
      totalPages: Math.ceil(todos.length / limit),
    };
  },
  getById: (id: string) => todos.find((t) => t.id === id),
  create: (todo: Todo) => {
    todos.push(todo);
    return todo;
  },
  update: (id: string, data: Partial<Omit<Todo, "id">>) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return null;
    Object.assign(todo, data);
    return todo;
  },
  delete: (id: string) => {
    const idx = todos.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    todos.splice(idx, 1);
    return true;
  },
};
