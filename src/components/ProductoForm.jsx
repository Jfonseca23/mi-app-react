import { useState } from 'react';
import { createCliente } from '../api/clientes';

function ClienteForm({ onSuccess }) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await createCliente({ nombre, correo });
      setNombre('');
      setCorreo('');
      onSuccess();
    } catch (error) {
      console.error(error);
      alert('Error al crear cliente');
    }
  }

  return (
    <div>
      <h2>Nuevo cliente</h2>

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

export default ClienteForm;