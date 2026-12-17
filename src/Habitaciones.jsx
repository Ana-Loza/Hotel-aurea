import React, { useEffect, useRef, useState } from 'react';

function ImagenZoom({ src, alt }) {
  const [zoom, setZoom] = useState({ activo: false, x: 50, y: 50 });

  function mover(evento) {
    const caja = evento.currentTarget.getBoundingClientRect();
    setZoom({
      activo: true,
      x: ((evento.clientX - caja.left) / caja.width) * 100,
      y: ((evento.clientY - caja.top) / caja.height) * 100,
    });
  }

  return (
    <div className="habitacion-foto zoom"
      onMouseEnter={mover}
      onMouseMove={mover}
      onMouseLeave={() => setZoom({ activo: false, x: 50, y: 50 })}>
      <img src={src} alt={alt}
        style={{
          transformOrigin: zoom.x + '% ' + zoom.y + '%',
          transform: zoom.activo ? 'scale(2)' : 'scale(1)',
        }} />
    </div>
  );
}

function Habitaciones({ habitaciones, moneda, onSelect }) {
  const [detalle, setDetalle] = useState(null);
  const dialogo = useRef(null);

  useEffect(() => {
    if (detalle && !dialogo.current.open) dialogo.current.showModal();
  }, [detalle]);

  function cerrar() {
    dialogo.current.close();
  }

  function cerrarFuera(evento) {
    if (evento.target === dialogo.current) cerrar();
  }

  return (
    <section id="habitaciones" aria-labelledby="habitaciones-titulo">
      <h2 id="habitaciones-titulo">Habitaciones</h2>
      <p className="tenue">Estado de hoy. La disponibilidad para tu estadía se verifica con las fechas que elijas.</p>
      <div className="lista-habitaciones">
        {habitaciones.map((habitacion) => (
          <article className="tarjeta" key={habitacion.id}>
            <ImagenZoom src={habitacion.imagen} alt={'Vista de la habitación ' + habitacion.nombre} />
            <div className="habitacion-info"><span>Habitación {habitacion.id}</span><span className="etiqueta">{habitacion.estado}</span></div>
            <h3>{habitacion.nombre}</h3>
            <p>{habitacion.detalle}</p>
            <p className="tenue">Hasta {habitacion.capacidad} {habitacion.capacidad === 1 ? 'huésped' : 'huéspedes'}</p>
            <p><strong>{moneda.format(habitacion.tarifa)}</strong> / noche</p>
            <div className="habitacion-acciones">
              <a className="boton secundario" href="#reservar" onClick={() => onSelect(habitacion.id)}>Elegir {habitacion.nombre.toLowerCase()}</a>
              <button type="button" className="boton secundario" onClick={() => setDetalle(habitacion)}>Detalles</button>
            </div>
          </article>
        ))}
      </div>

      <dialog className="aviso" ref={dialogo} onClick={cerrarFuera}
        onClose={() => setDetalle(null)} aria-labelledby="detalle-titulo">
        {detalle && (
          <div>
            <img className="detalle-foto" src={detalle.imagen} alt={'Vista de la habitación ' + detalle.nombre} />
            <h2 id="detalle-titulo">Habitación {detalle.id} · {detalle.nombre}</h2>
            <p>{detalle.detalle}</p>
            <p>
              <strong>{moneda.format(detalle.tarifa)}</strong> por noche (sin IGV) · {detalle.area} ·
              hasta {detalle.capacidad} {detalle.capacidad === 1 ? 'huésped' : 'huéspedes'}
            </p>
            <ul className="detalle-lista">
              {detalle.caracteristicas.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p>Check-in desde las 14:00 · Check-out hasta las 12:00.</p>
            <div className="detalle-acciones">
              <a className="boton" href="#reservar" onClick={() => { onSelect(detalle.id); cerrar(); }}>Elegir esta habitación</a>
              <button type="button" className="boton secundario" onClick={cerrar}>Cerrar</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export default Habitaciones