import { ValidationError } from "../errors/DomainErrors.js";

class ExampleModel {
  constructor({ id, nombre, valor }) {
    this.validate({ id, nombre, valor });

    this.id = id;
    this.nombre = nombre;
    this.valor = valor;
  }

  validate({ id, nombre, valor }) {
    if (!id || typeof id !== "string") {
      throw new ValidationError("El id es obligatorio y debe ser un texto");
    }

    if (typeof valor !== "number" || isNaN(valor)) {
      throw new ValidationError("El valor debe ser un número válido");
    }

    if (valor <= 0) {
      throw new ValidationError("El valor debe ser mayor a cero");
    }
  }
}

export default ExampleModel;
