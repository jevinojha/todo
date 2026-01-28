import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "jevin",
  host: "localhost",
  database: "todo_database",
  password: "jevinojha10",
  port: 5432,
});

export default pool;
