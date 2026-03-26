import { useState } from 'react';
import { createCliente } from '../api/clientes';

function ClienteForm({ onSuccess }) {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [correo, setCorreo] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await createCliente({ nombre, apellido, correo });

      setNombre('');
      setApellido('');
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
        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          placeholder="Apellido"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        <button type="submit">Crear</button>
      </form>
    </div>
  );
}

export default ClienteForm;