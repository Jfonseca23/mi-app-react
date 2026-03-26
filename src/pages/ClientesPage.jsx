import { useState } from 'react';
import ClienteForm from '../components/ClienteForm';
import ClientesList from '../components/ClientesList';

function ClientesPage() {
  const [reload, setReload] = useState(0);

  return (
    <div>
      <h1>Clientes</h1>

      <ClienteForm onSuccess={() => setReload(prev => prev + 1)} />

      <ClientesList reload={reload} />
    </div>
  );
}

export default ClientesPage;