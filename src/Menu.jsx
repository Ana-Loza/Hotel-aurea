import React from 'react';

function Menu({ vista, onVista }) {
  const esPersonal = vista === 'personal';

  return (
    <nav aria-label="Menú principal">
      <div className="nav-interno">
        <div className="nav-enlaces">
          {esPersonal ? (
            <span className="nav-titulo">Panel del personal</span>
          ) : (
            <>
              <a className="activo" href="#inicio">Inicio</a>
              <a href="#habitaciones">Habitaciones</a>
              <a href="#reservar">Reservar</a>
              <a href="#contacto">Contáctanos</a>
            </>
          )}
        </div>
        <div className="nav-acciones">
          {esPersonal ? (
            <button type="button" className="boton secundario" onClick={() => onVista('huesped')}>
              Volver al sitio
            </button>
          ) : (
            <>
              <button type="button" className="boton secundario" onClick={() => onVista('personal')}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
                Acceso personal
              </button>
              <a className="boton" href="#reservar">
                Reservar ahora
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M8 7h9v9" />
                </svg>
              </a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Menu