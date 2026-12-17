import React from 'react';

function EstadoHabitaciones({ habitaciones }) {
  return (
    <section id="estado" aria-labelledby="estado-titulo">
      <h2 id="estado-titulo">Estado de las habitaciones</h2>
      <p className="tenue">Se actualiza solo con los check-in, los check-out y la limpieza.</p>
      <div className="estados">
        {habitaciones.map((habitacion) => (
          <article className="tarjeta" key={habitacion.id}>
            <p className="tenue">Habitación {habitacion.id}</p>
            <h3>{habitacion.nombre}</h3>
            <span className={'etiqueta estado-' + habitacion.estado.toLowerCase()}>{habitacion.estado}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default EstadoHabitaciones