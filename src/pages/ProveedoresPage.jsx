import { useState } from 'react';
import ProveedorForm from '../components/ProveedorForm';
import ProveedoresList from '../components/ProveedoresList';

function ProveedoresPage() {
  const [reload, setReload] = useState(0);

  return (
    <div>
      <h1>Proveedores</h1>

      <ProveedorForm onSuccess={() => setReload(prev => prev + 1)} />

      <ProveedoresList reload={reload} />
    </div>
  );
}

export default ProveedoresPage;