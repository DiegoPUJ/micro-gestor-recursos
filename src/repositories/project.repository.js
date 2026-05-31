const db = require("../config/db");

async function create({ name, description }) {
  const result = await db.query(
    "INSERT INTO projects (name, description) VALUES ($1, $2) RETURNING *",
    [name, description || null]
  );

  return result.rows[0];
}

async function findAll() {
  const result = await db.query(
    `SELECT 
       p.id,
       p.name,
       p.description,
       p.created_at,
       COUNT(c.id)::int AS collaborators_count
     FROM projects p
     LEFT JOIN collaborators c ON c.project_id = p.id
     GROUP BY p.id
     ORDER BY p.id ASC`
  );

  return result.rows;
}

async function findById(id) {
  const result = await db.query("SELECT * FROM projects WHERE id = $1", [id]);
  return result.rows[0];
}

async function remove(id) {
  const result = await db.query("DELETE FROM projects WHERE id = $1 RETURNING *", [id]);
  return result.rows[0];
}

module.exports = {
  create,
  findAll,
  findById,
  remove
};
