import { useEffect, useState } from 'react';
import { getProveedores, deleteProveedor } from '../api/proveedores';

function ProveedoresList({ reload }) {
  const [proveedores, setProveedores] = useState([]);

  async function cargar() {
    try {
      const data = await getProveedores();
      setProveedores(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    cargar();
  }, [reload]);

  async function handleDelete(id) {
    if (!confirm('¿Eliminar proveedor?')) return;
    await deleteProveedor(id);
    cargar();
  }

  return (
    <div>
      <h2>Lista de proveedores</h2>

      {proveedores.length === 0 ? (
        <p>No hay proveedores</p>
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
            {proveedores.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.nombre}</td>
                <td>{p.correo}</td>
                <td>
                  <button onClick={() => handleDelete(p.id)}>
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

export default ProveedoresList;