import React, { useState } from 'react';
import { formatearFecha } from './fechas.js';

const MESES_MAXIMOS = 5;
const NOCHES_MAXIMAS = 30;

function sumarMeses(fecha, meses) {
  const [año, mes, dia] = fecha.split('-').map(Number);
  const destino = new Date(Date.UTC(año, mes - 1 + meses, 1));
  const ultimoDia = new Date(Date.UTC(destino.getUTCFullYear(), destino.getUTCMonth() + 1, 0)).getUTCDate();
  destino.setUTCDate(Math.min(dia, ultimoDia));
  return destino.toISOString().slice(0, 10);
}

function sumarDias(fecha, dias) {
  const marca = Date.parse(fecha + 'T00:00:00Z');
  return new Date(marca + dias * 86_400_000).toISOString().slice(0, 10);
}

function sumarDia(fecha) {
  return sumarDias(fecha, 1);
}

function cotizar(habitacion, llegada, salida, elegidos, servicios) {
  const diferencia = Date.parse(salida) - Date.parse(llegada);
  const noches = diferencia > 0 ? diferencia / 86_400_000 : 0;
  const alojamiento = noches * habitacion.tarifa;
  const costoServicios = noches * servicios.filter(({ id }) => elegidos.includes(id))
    .reduce((suma, { precio }) => suma + precio, 0);
  const subtotal = alojamiento + costoServicios;
  const igv = Math.round(subtotal * 18) / 100;
  return { noches, alojamiento, costoServicios, subtotal, igv, total: subtotal + igv };
}

function Formulario({ habitaciones, servicios, moneda, habitacionId, onSelect, onReserve, fecha, comprobante }) {
  const [huesped, setHuesped] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [personas, setPersonas] = useState('1');
  const [llegada, setLlegada] = useState(fecha);
  const [salida, setSalida] = useState(sumarDia(fecha));
  const [elegidos, setElegidos] = useState([]);
  const [error, setError] = useState('');
  const limite = sumarMeses(fecha, MESES_MAXIMOS);
  const tope = sumarDias(llegada || fecha, NOCHES_MAXIMAS);
  const salidaMaxima = tope < limite ? tope : limite;
  const habitacion = habitaciones.find(({ id }) => id === habitacionId);
  const cotizacion = cotizar(habitacion, llegada, salida, elegidos, servicios);

  function alternarServicio(id) {
    setElegidos((anteriores) => anteriores.includes(id)
      ? anteriores.filter((item) => item !== id)
      : [...anteriores, id]);
  }

  function cambiarLlegada(valor) {
    setLlegada(valor);
    if (valor && salida <= valor) setSalida(sumarDia(valor));
  }

  async function enviar(evento) {
    evento.preventDefault();
    const cantidad = Number(personas);
    if (!huesped.trim() || llegada < fecha || !cotizacion.noches) {
      setError('Escribe el nombre del huésped y elige fechas válidas.');
      return;
    }
    if (cotizacion.noches > NOCHES_MAXIMAS) {
      setError('La estadía máxima es de ' + NOCHES_MAXIMAS + ' noches.');
      return;
    }
    if (llegada > limite || salida > limite) {
      setError('Solo se puede reservar con hasta ' + MESES_MAXIMOS + ' meses de anticipación.');
      return;
    }
    if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > habitacion.capacidad) {
      setError('La habitación ' + habitacion.nombre + ' admite hasta ' + habitacion.capacidad +
        (habitacion.capacidad === 1 ? ' huésped.' : ' huéspedes.'));
      return;
    }
    const mensaje = await onReserve({
      huesped: huesped.trim(), correo: correo.trim(), telefono: telefono.trim(), personas: cantidad,
      habitacionId, llegada, salida, elegidos, cotizacion,
    });
    setError(mensaje);
    if (!mensaje) {
      setHuesped('');
      setCorreo('');
      setTelefono('');
      setPersonas('1');
      setElegidos([]);
    }
  }

  return (
    <section id="reservar" aria-labelledby="reservar-titulo">
      <h2 id="reservar-titulo">Nueva reserva</h2>
      <form className="formulario-reserva tarjeta" onSubmit={enviar}>
        <div className="campos">
          <label>Nombre del huésped
            <input required maxLength={100} value={huesped} onChange={(evento) => setHuesped(evento.target.value)} />
          </label>
          <div className="fila">
            <label>Correo
              <input type="email" required maxLength={100} value={correo} onChange={(evento) => setCorreo(evento.target.value)} />
            </label>
            <label>Teléfono
              <input type="tel" required pattern="[0-9 +]{7,15}" title="Escribe de 7 a 15 dígitos" value={telefono} onChange={(evento) => setTelefono(evento.target.value)} />
            </label>
          </div>
          <div className="fila">
            <label>Habitación
              <select value={habitacionId} onChange={(evento) => onSelect(Number(evento.target.value))}>
                {habitaciones.map(({ id, nombre }) => <option key={id} value={id}>{id} · {nombre}</option>)}
              </select>
            </label>
            <label>Huéspedes
              <input type="number" required min="1" max={habitacion.capacidad} value={personas} onChange={(evento) => setPersonas(evento.target.value)} />
            </label>
          </div>
          <div className="fechas">
            <label>Llegada<input type="date" required min={fecha} max={limite} value={llegada} onChange={(evento) => cambiarLlegada(evento.target.value)} /><small>{formatearFecha(llegada)}</small></label>
            <label>Salida<input type="date" required min={sumarDia(llegada || fecha)} max={salidaMaxima} value={salida} onChange={(evento) => setSalida(evento.target.value)} /><small>{formatearFecha(salida)}</small></label>
          </div>
          <fieldset>
            <legend>Servicios adicionales</legend>
            <p className="tenue">Cada servicio se cobra por noche.</p>
            {servicios.map(({ id, nombre, precio }) => (
              <label className="casilla" key={id}>
                <input type="checkbox" checked={elegidos.includes(id)} onChange={() => alternarServicio(id)} />
                {nombre} · {moneda.format(precio)} / noche
              </label>
            ))}
          </fieldset>
        </div>
        <div className="resumen">
          <h3>Precio de la estadía</h3>
          <dl>
            <div><dt>Noches</dt><dd>{cotizacion.noches}</dd></div>
            <div><dt>Alojamiento</dt><dd>{moneda.format(cotizacion.alojamiento)}</dd></div>
            <div><dt>Servicios</dt><dd>{moneda.format(cotizacion.costoServicios)}</dd></div>
            <div><dt>Subtotal</dt><dd>{moneda.format(cotizacion.subtotal)}</dd></div>
            <div><dt>IGV (18 %)</dt><dd>{moneda.format(cotizacion.igv)}</dd></div>
            <div className="total"><dt>Total</dt><dd>{moneda.format(cotizacion.total)}</dd></div>
          </dl>
          <button type="submit">Solicitar reserva</button>
          {error ? <p role="alert">{error}</p> : <p role="status">{comprobante}</p>}
        </div>
      </form>
    </section>
  );
}

export default Formulario