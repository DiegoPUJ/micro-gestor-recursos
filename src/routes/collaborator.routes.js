const router = require("express").Router();
const collaboratorController = require("../controllers/collaborator.controller");

router.post("/", collaboratorController.assignCollaborator);
router.get("/project/:projectId", collaboratorController.listCollaboratorsByProject);
router.delete("/:id", collaboratorController.deleteCollaborator);

module.exports = router;
