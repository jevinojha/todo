import Koa from "koa";
import Router from "koa-router";
import bodyParser from "koa-bodyparser";
import cors from "@koa/cors";
import todoRoutes from "./routes/todos.js";

const app = new Koa();
const router = new Router();
const PORT = 4000;

app.use(cors());
app.use(bodyParser());

router.use("/todos", todoRoutes.routes());
app.use(router.routes()).use(router.allowedMethods());


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
