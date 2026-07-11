import InMemoryDAO from "../dao/InMemoryDAO.js";
import MailService from "../services/MailService.js";
import CreateExampleUseCase from "../useCases/CreateExampleUseCase.js";

// Instancias únicas compartidas (singleton)
const exampleDAO = new InMemoryDAO();
const mailService = new MailService();

// Cada función devuelve un caso de uso ya armado con sus dependencias
export const makeCreateExampleUseCase = () => {
  return new CreateExampleUseCase(exampleDAO, mailService);
};
