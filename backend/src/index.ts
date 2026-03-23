import { Elysia } from "elysia";

const app = new Elysia();

app.get("/", () => {
  return "Task Manager API running 🚀";
});

app.listen(3001);

console.log(`Server running at http://localhost:3001`);
