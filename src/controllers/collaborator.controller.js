const projectRepository = require("../repositories/project.repository");
const collaboratorRepository = require("../repositories/collaborator.repository");
const createCollaboratorService = require("../services/collaborator.service");

const collaboratorService = createCollaboratorService(projectRepository, collaboratorRepository);

async function assignCollaborator(req, res, next) {
  try {
    const collaborator = await collaboratorService.assignCollaborator(req.body);
    res.status(201).json(collaborator);
  } catch (error) {
    next(error);
  }
}

async function listCollaboratorsByProject(req, res, next) {
  try {
    const collaborators = await collaboratorService.listCollaboratorsByProject(req.params.projectId);
    res.json(collaborators);
  } catch (error) {
    next(error);
  }
}

async function deleteCollaborator(req, res, next) {
  try {
    const collaborator = await collaboratorService.deleteCollaborator(req.params.id);
    res.json({
      message: "Colaborador eliminado correctamente",
      collaborator
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  assignCollaborator,
  listCollaboratorsByProject,
  deleteCollaborator
};
