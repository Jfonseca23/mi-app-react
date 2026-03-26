import { useState } from 'react';
import { createProveedor } from '../api/proveedores';

function ProveedorForm({ onSuccess }) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await createProveedor({ nombre, correo });
      setNombre('');
      setCorreo('');
      onSuccess();
    } catch (error) {
      console.error(error);
      alert('Error al crear proveedor');
    }
  }

  return (
    <div>
      <h2>Nuevo proveedor</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
        </div>

        <button type="submit">Crear</button>
      </form>
    </div>
  );
}

export default ProveedorForm;