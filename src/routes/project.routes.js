const router = require("express").Router();
const projectController = require("../controllers/project.controller");

router.post("/", projectController.createProject);
router.get("/", projectController.listProjects);
router.delete("/:id", projectController.deleteProject);

module.exports = router;
