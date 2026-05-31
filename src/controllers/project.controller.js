const projectRepository = require("../repositories/project.repository");
const createProjectService = require("../services/project.service");

const projectService = createProjectService(projectRepository);

async function createProject(req, res, next) {
  try {
    const project = await projectService.createProject(req.body);
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
}

async function listProjects(req, res, next) {
  try {
    const projects = await projectService.listProjects();
    res.json(projects);
  } catch (error) {
    next(error);
  }
}

async function deleteProject(req, res, next) {
  try {
    const project = await projectService.deleteProject(req.params.id);
    res.json({
      message: "Proyecto eliminado correctamente",
      project
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createProject,
  listProjects,
  deleteProject
};
