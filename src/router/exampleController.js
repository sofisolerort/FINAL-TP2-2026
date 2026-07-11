import { makeCreateExampleUseCase } from "../factories/UseCaseFactory.js";

export const createExample = async (req, res, next) => {
  try {
    const { id, nombre, valor } = req.body;

    // Pido el caso de uso a la factory
    const useCase = makeCreateExampleUseCase();

    const result = await useCase.execute({ id, nombre, valor });

    // 201 Created: se creó un recurso nuevo
    res.status(201).json(result);
  } catch (error) {
    // Le paso el error al errorHandler
    next(error);
  }
};
