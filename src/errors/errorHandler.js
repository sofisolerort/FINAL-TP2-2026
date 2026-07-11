import { ValidationError, NotFoundError } from "./DomainErrors.js";

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err instanceof ValidationError) {
    return res.status(400).json({ errorMsg: err.message });
  }

  if (err instanceof NotFoundError) {
    return res.status(404).json({ errorMsg: err.message });
  }

  // Cualquier otro error inesperado
  return res.status(500).json({ errorMsg: "Error interno del servidor" });
};
