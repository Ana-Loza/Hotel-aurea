import React from 'react';
import Carrusel from './Carrusel.jsx';
import FechaHora from './FechaHora.jsx';
import logo from './images/Logo.png';
import habitacion from './images/habitacion.jpg';
import hotel from './images/hotel.jpg';
import suite from './images/suite.jpg';

const fotos = [
  { src: habitacion, titulo: 'Habitación', alt: 'Dormitorio de hotel con cama y mesas de noche' },
  { src: hotel, titulo: 'Exterior del hotel', alt: 'Piscina exterior rodeada por el hotel' },
  { src: suite, titulo: 'Suite', alt: 'Cama doble en un dormitorio luminoso' },
];

function Cabecera() {
  return (
    <header className="portada" id="inicio">
      <div className="portada-contenido">
        <img className="portada-logo" src={logo} alt="Hotel Áurea" />
        <FechaHora />
        <h1>Reserva tu <span>estadía</span></h1>
        <p>Elige una habitación y consulta el precio total antes de reservar.</p>
        <a className="boton" href="#habitaciones">
          Ver habitaciones
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </a>
      </div>
      <Carrusel fotos={fotos} />
    </header>
  );
}

export default Cabecera
