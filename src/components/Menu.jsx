import { Link } from 'react-router-dom';

function Menu() {
  return (
    <div>
      <Link to="/">Inicio</Link> |{' '}
      <Link to="/usuarios">Usuarios</Link> |{' '}
      <Link to="/clientes">Clientes</Link> |{' '}
      <Link to="/proveedores">Proveedores</Link> |{' '}
      <Link to="/productos">Productos</Link>
    </div>
  );
}

export default Menu;