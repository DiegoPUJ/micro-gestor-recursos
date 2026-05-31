const DEFAULT_MAX_COLLABORATORS = 5;

function createCollaboratorService(projectRepository, collaboratorRepository) {
  const maxCollaborators = Number(
    process.env.MAX_COLLABORATORS_PER_PROJECT || DEFAULT_MAX_COLLABORATORS
  );

  async function assignCollaborator(data) {
    if (!data.projectId) {
      const error = new Error("El projectId es obligatorio");
      error.status = 400;
      throw error;
    }

    if (!data.name || data.name.trim().length < 3) {
      const error = new Error("El nombre del colaborador debe tener al menos 3 caracteres");
      error.status = 400;
      throw error;
    }

    if (!data.email || !data.email.includes("@")) {
      const error = new Error("El correo del colaborador no es válido");
      error.status = 400;
      throw error;
    }

    const project = await projectRepository.findById(data.projectId);

    if (!project) {
      const error = new Error("Proyecto no encontrado");
      error.status = 404;
      throw error;
    }

    const currentCollaborators = await collaboratorRepository.countByProjectId(data.projectId);

    if (currentCollaborators >= maxCollaborators) {
      const error = new Error(`Un proyecto no puede tener más de ${maxCollaborators} colaboradores`);
      error.status = 400;
      throw error;
    }

    return collaboratorRepository.assignToProject({
      projectId: data.projectId,
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      role: data.role
    });
  }

  async function listCollaboratorsByProject(projectId) {
    return collaboratorRepository.findByProjectId(projectId);
  }

  async function deleteCollaborator(id) {
    const deletedCollaborator = await collaboratorRepository.remove(id);

    if (!deletedCollaborator) {
      const error = new Error("Colaborador no encontrado");
      error.status = 404;
      throw error;
    }

    return deletedCollaborator;
  }

  return {
    assignCollaborator,
    listCollaboratorsByProject,
    deleteCollaborator
  };
}

module.exports = createCollaboratorService;
