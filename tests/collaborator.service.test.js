const createCollaboratorService = require("../src/services/collaborator.service");

function buildServiceWithFakeRepositories() {
  const collaborators = [];

  const projectRepository = {
    findById: jest.fn(async (id) => {
      if (Number(id) === 1) {
        return { id: 1, name: "Proyecto Demo" };
      }

      return null;
    })
  };

  const collaboratorRepository = {
    countByProjectId: jest.fn(async (projectId) => {
      return collaborators.filter((collaborator) => collaborator.projectId === projectId).length;
    }),

    assignToProject: jest.fn(async (data) => {
      const collaborator = {
        id: collaborators.length + 1,
        ...data
      };

      collaborators.push(collaborator);
      return collaborator;
    }),

    findByProjectId: jest.fn(async (projectId) => {
      return collaborators.filter((collaborator) => collaborator.projectId === projectId);
    }),

    remove: jest.fn()
  };

  const service = createCollaboratorService(projectRepository, collaboratorRepository);

  return {
    service,
    collaborators
  };
}

describe("Regla de negocio: máximo 5 colaboradores por proyecto", () => {
  test("permite asignar hasta 5 colaboradores a un proyecto", async () => {
    const { service, collaborators } = buildServiceWithFakeRepositories();

    for (let i = 1; i <= 5; i++) {
      await service.assignCollaborator({
        projectId: 1,
        name: `Colaborador ${i}`,
        email: `colaborador${i}@mail.com`,
        role: "Developer"
      });
    }

    expect(collaborators).toHaveLength(5);
  });

  test("rechaza el sexto colaborador y detiene la regla de negocio", async () => {
    const { service } = buildServiceWithFakeRepositories();

    for (let i = 1; i <= 5; i++) {
      await service.assignCollaborator({
        projectId: 1,
        name: `Colaborador ${i}`,
        email: `colaborador${i}@mail.com`
      });
    }

    await expect(
      service.assignCollaborator({
        projectId: 1,
        name: "Colaborador 6",
        email: "colaborador6@mail.com"
      })
    ).rejects.toThrow("Un proyecto no puede tener más de 5 colaboradores");
  });

  test("rechaza asignar colaborador a un proyecto inexistente", async () => {
    const { service } = buildServiceWithFakeRepositories();

    await expect(
      service.assignCollaborator({
        projectId: 99,
        name: "Laura Gómez",
        email: "laura@mail.com"
      })
    ).rejects.toThrow("Proyecto no encontrado");
  });
});
