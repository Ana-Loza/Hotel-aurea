import React, { useState } from 'react';
import { formatearFecha } from './fechas.js';

const etiquetas = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  enEstadia: 'En estadía',
  finalizada: 'Finalizada',
  cancelada: 'Cancelada',
};

const contadores = [
  { clave: 'todas', texto: 'Total' },
  { clave: 'pendiente', texto: 'Pendientes' },
  { clave: 'confirmada', texto: 'Confirmadas' },
  { clave: 'enEstadia', texto: 'En estadía' },
];

const filtros = [
  { clave: 'todas', texto: 'Todas' },
  { clave: 'pendiente', texto: 'Pendientes' },
  { clave: 'confirmada', texto: 'Confirmadas' },
  { clave: 'enEstadia', texto: 'En estadía' },
  { clave: 'finalizada', texto: 'Finalizadas' },
  { clave: 'cancelada', texto: 'Canceladas' },
];

function contar(reservas, clave) {
  if (clave === 'todas') return reservas.length;
  return reservas.filter((reserva) => reserva.estado === clave).length;
}

function Administracion({ reservas, servicios, moneda, fecha, onChange }) {
  const [filtro, setFiltro] = useState('todas');

  const visibles = reservas
    .filter((reserva) => filtro === 'todas' || reserva.estado === filtro)
    .reverse();

  return (
    <section id="administracion" aria-labelledby="administracion-titulo">
      <h2 id="administracion-titulo">Administración de reservas</h2>

      <div className="contadores">
        {contadores.map(({ clave, texto }) => (
          <div className="tarjeta contador" key={clave}>
            <strong>{contar(reservas, clave)}</strong>
            <span>{texto}</span>
          </div>
        ))}
      </div>

      <div className="filtros" role="group" aria-label="Filtrar reservas por estado">
        {filtros.map(({ clave, texto }) => (
          <button key={clave} type="button" className="boton secundario"
            aria-pressed={filtro === clave} onClick={() => setFiltro(clave)}>
            {texto}
          </button>
        ))}
      </div>

      {reservas.length === 0 && <p className="tenue">Todavía no hay reservas registradas.</p>}
      {reservas.length > 0 && visibles.length === 0 && <p className="tenue">No hay reservas con este estado.</p>}
      <div className="lista-reservas">
        {visibles.map((reserva) => {
          const { id, habitacionId, huesped, llegada, salida, cotizacion } = reserva;
          const activa = reserva.estado === 'pendiente' || reserva.estado === 'confirmada';
          const ocupada = reservas.some((otra) =>
            otra.habitacionId === habitacionId && otra.estado === 'enEstadia');
          const enLimpieza = reservas.some((otra) => otra.habitacionId === habitacionId && otra.limpieza);
          const puedeCheckIn = !enLimpieza && fecha >= llegada && fecha < salida && !ocupada;
          const extras = servicios.filter(({ id }) => reserva.elegidos.includes(id))
            .map(({ nombre }) => nombre).join(', ');
          return (
            <article className="tarjeta reserva" key={id}>
              <div>
                <h3>{huesped} <span className="etiqueta">{etiquetas[reserva.estado]}</span></h3>
                <p>Habitación {habitacionId} · {formatearFecha(llegada)} al {formatearFecha(salida)}</p>
                {reserva.correo && <p>{reserva.personas} {reserva.personas === 1 ? 'huésped' : 'huéspedes'} · {reserva.telefono} · {reserva.correo}</p>}
                {extras && <p>{extras}</p>}
                <p className="tenue">{id.slice(0, 8).toUpperCase()} · {cotizacion.noches} noche(s) · {moneda.format(cotizacion.total)}</p>
              </div>
              <div className="acciones">
                {reserva.estado === 'pendiente' &&
                  <button onClick={() => onChange(id, 'confirmada')}>Confirmar</button>}
                {reserva.estado === 'confirmada' &&
                  <button disabled={!puedeCheckIn} onClick={() => onChange(id, 'enEstadia')}>Check-in</button>}
                {reserva.limpieza &&
                  <button onClick={() => onChange(id, 'finalizada')}>Marcar como limpia</button>}
                {reserva.estado === 'enEstadia' &&
                  <button onClick={() => onChange(id, 'finalizada')}>Check-out</button>}
                {activa && <button className="secundario" onClick={() => onChange(id, 'cancelada')}>Cancelar</button>}
                {reserva.estado === 'confirmada' && !puedeCheckIn &&
                  <small>{ocupada ? 'La habitación sigue ocupada.' : enLimpieza ? 'La habitación está en limpieza.' : 'Check-in disponible durante las fechas reservadas.'}</small>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Administracion