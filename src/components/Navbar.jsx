import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="encabezado">
      <nav className="navegacion" aria-label="Navegación principal">
        <NavLink to="/" className="marca">
          Activa<span>Fit</span>
        </NavLink>

        <div className="enlaces">
          <NavLink to="/" end>
            Inicio
          </NavLink>

          <NavLink to="/entrenamientos">
            Entrenamientos
          </NavLink>

          <NavLink to="/mi-plan">
            Mi plan
          </NavLink>
        </div>
      </nav>
    </header>
  );
}