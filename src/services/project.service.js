function createProjectService(projectRepository) {
  async function createProject(data) {
    if (!data.name || data.name.trim().length < 3) {
      const error = new Error("El nombre del proyecto debe tener al menos 3 caracteres");
      error.status = 400;
      throw error;
    }

    return projectRepository.create({
      name: data.name.trim(),
      description: data.description
    });
  }

  async function listProjects() {
    return projectRepository.findAll();
  }

  async function deleteProject(id) {
    const deletedProject = await projectRepository.remove(id);

    if (!deletedProject) {
      const error = new Error("Proyecto no encontrado");
      error.status = 404;
      throw error;
    }

    return deletedProject;
  }

  return {
    createProject,
    listProjects,
    deleteProject
  };
}

module.exports = createProjectService;
