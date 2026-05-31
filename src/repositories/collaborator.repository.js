const db = require("../config/db");

async function assignToProject({ projectId, name, email, role }) {
  const result = await db.query(
    `INSERT INTO collaborators (project_id, name, email, role)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [projectId, name, email, role || "Colaborador"]
  );

  return result.rows[0];
}

async function findByProjectId(projectId) {
  const result = await db.query(
    "SELECT * FROM collaborators WHERE project_id = $1 ORDER BY id ASC",
    [projectId]
  );

  return result.rows;
}

async function countByProjectId(projectId) {
  const result = await db.query(
    "SELECT COUNT(*)::int AS total FROM collaborators WHERE project_id = $1",
    [projectId]
  );

  return result.rows[0].total;
}

async function remove(id) {
  const result = await db.query("DELETE FROM collaborators WHERE id = $1 RETURNING *", [id]);
  return result.rows[0];
}

module.exports = {
  assignToProject,
  findByProjectId,
  countByProjectId,
  remove
};
