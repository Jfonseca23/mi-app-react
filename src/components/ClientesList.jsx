import { useEffect, useState } from 'react';
import { getClientes, deleteCliente } from '../api/clientes';

function ClientesList({ reload }) {
  const [clientes, setClientes] = useState([]);

  async function cargarClientes() {
    try {
      const data = await getClientes();
      setClientes(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    cargarClientes();
  }, [reload]);

  async function handleDelete(id) {
    if (!confirm('¿Eliminar cliente?')) return;
    await deleteCliente(id);
    cargarClientes();
  }

  return (
    <div>
      <h2>Lista de clientes</h2>

      {clientes.length === 0 ? (
        <p>No hay clientes</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.nombre}</td>
                <td>{c.correo}</td>
                <td>
                  <button onClick={() => handleDelete(c.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ClientesList;