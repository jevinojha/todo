import Router from "koa-router";
import pool from "../db.js";

const router = new Router();

// filters by name, title
router.get("/", async (ctx) => {
  const result = await pool.query(
    "SELECT * FROM todos ORDER BY id DESC"
  );
  ctx.body = result.rows;
});

// validation 
router.post("/", async (ctx) => {
  const { name, task } = ctx.request.body;
  const result = await pool.query(
    "INSERT INTO todos (name, task) VALUES ($1, $2) RETURNING *",
    [name, task]
  );

  ctx.body = result.rows[0];
});

// GET item first, if not exist send 404 error
router.put("/:id", async (ctx) => {
  const {id} = ctx.params;
  const result = await pool.query(
    "UPDATE todos SET completed = NOT completed WHERE id = $1 RETURNING *",
    [id]
  );
  ctx.body = result.rows[0];
});

router.delete("/:id", async (ctx) => {
  const {id} = ctx.params;
  await pool.query("DELETE FROM todos WHERE id = $1", [id]);
  ctx.status = 204;
});

export default router;
