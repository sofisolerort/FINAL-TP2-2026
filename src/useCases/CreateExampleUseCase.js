import ExampleModel from "../models/ExampleModel.js";

class CreateExampleUseCase {
  // Recibe sus dependencias, NO las importa
  constructor(dao, mailService) {
    this.dao = dao;
    this.mailService = mailService;
  }

  execute = async ({ id, nombre, valor }) => {
    // 1. Crear la entidad (acá se valida sola, tira ValidationError si algo está mal)
    const item = new ExampleModel({ id, nombre, valor });

    // 2. Aplicar reglas de negocio
    // Ejemplo: si el valor supera cierto umbral, notificar por mail
    if (valor > 10000 && nombre) {
      await this.mailService.send({
        to: "cursonodeav@gmail.com",
        subject: "Alerta de valor alto",
        body: `Se registró un item de ${valor} a nombre de ${nombre}`,
      });
    }

    // 3. Persistir con el DAO
    const saved = this.dao.save(item);

    // 4. Devolver el resultado
    return saved;
  };
}

export default CreateExampleUseCase;
