class InMemoryDAO {
  constructor() {
    this.items = [];
  }

  // Guardar un item nuevo
  save = (item) => {
    this.items.push(item);
    return item;
  };

  // Traer todos
  findAll = () => {
    return this.items;
  };

  // Buscar uno por id
  findById = (id) => {
    return this.items.find((item) => item.id === id);
  };

  // Actualizar uno existente (lo reemplaza por el nuevo)
  update = (id, newItem) => {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) return null;
    this.items[index] = newItem;
    return newItem;
  };

  // Buscar los que cumplan una condición
  findBy = (predicate) => {
    return this.items.filter(predicate);
  };

  // Borrar uno
  delete = (id) => {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) return false;
    this.items.splice(index, 1);
    return true;
  };
}

export default InMemoryDAO;
