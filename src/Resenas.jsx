import React, { useState } from 'react';

const resenasIniciales = [
  { id: 'base-1', nombre: 'Carla M.', origen: 'Lima, Perú', estrellas: 5, texto: 'Habitaciones impecables y un personal muy atento. El desayuno estuvo excelente y el check-in fue rapidísimo.' },
  { id: 'base-2', nombre: 'Javier R.', origen: 'Arequipa, Perú', estrellas: 4, texto: 'Muy buena ubicación y descanso total. Solo que el estacionamiento se llena rápido los fines de semana.' },
  { id: 'base-3', nombre: 'Emilia S.', origen: 'Piura, Perú', estrellas: 5, texto: 'Reservar en la web fue sencillo y el precio final coincidió con el que vi antes. Volveremos.' },
  { id: 'base-4', nombre: 'Mario V.', origen: 'Cusco, Perú', estrellas: 5, texto: 'La suite es amplia y luminosa. Perfecta para viajar en familia.' },
];

const claveAlmacen = 'hotel-resenas-v1';

function cargarNuevas() {
  try {
    const guardadas = JSON.parse(localStorage.getItem(claveAlmacen));
    return Array.isArray(guardadas) ? guardadas : [];
  } catch {
    return [];
  }
}

function Estrellas({ cantidad }) {
  return (
    <span className="estrellas" role="img" aria-label={cantidad + ' de 5 estrellas'}>
      {'★'.repeat(cantidad)}<span className="vacias">{'★'.repeat(5 - cantidad)}</span>
    </span>
  );
}

function Resenas() {
  const [nuevas, setNuevas] = useState(cargarNuevas);
  const [mostrar, setMostrar] = useState(false);
  const [nombre, setNombre] = useState('');
  const [origen, setOrigen] = useState('');
  const [estrellas, setEstrellas] = useState('5');
  const [texto, setTexto] = useState('');
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  const resenas = [...nuevas, ...resenasIniciales];
  const promedio = (resenas.reduce((suma, resena) => suma + resena.estrellas, 0) / resenas.length).toFixed(1);

  function alternarFormulario() {
    setMostrar(!mostrar);
    setMensaje('');
    setError('');
  }

  function enviar(evento) {
    evento.preventDefault();
    if (!nombre.trim() || !texto.trim()) {
      setError('Escribe tu nombre y tu comentario.');
      return;
    }
    const nueva = {
      id: crypto.randomUUID(),
      nombre: nombre.trim(),
      origen: origen.trim(),
      estrellas: Number(estrellas),
      texto: texto.trim(),
    };
    const siguientes = [nueva, ...nuevas];
    try {
      localStorage.setItem(claveAlmacen, JSON.stringify(siguientes));
    } catch {
      // Si el navegador no puede guardar, la reseña se conserva mientras la página siga abierta.
    }
    setNuevas(siguientes);
    setNombre('');
    setOrigen('');
    setEstrellas('5');
    setTexto('');
    setError('');
    setMostrar(false);
    setMensaje('¡Gracias por compartir tu opinión!');
  }

  return (
    <section id="resenas" aria-labelledby="resenas-titulo">
      <div className="resenas-cabecera">
        <div>
          <h2 id="resenas-titulo">Lo que dicen nuestros huéspedes</h2>
          <p className="tenue">{promedio} de 5 · {resenas.length} reseñas</p>
        </div>
        <button type="button" className="boton secundario" aria-expanded={mostrar}
          aria-controls="formulario-resena" onClick={alternarFormulario}>
          {mostrar ? 'Cerrar' : 'Añadir reseña'}
        </button>
      </div>

      <p role="status">{mensaje}</p>

      {mostrar && (
        <form id="formulario-resena" className="formulario-resena tarjeta" onSubmit={enviar}>
          <h3>Comparte tu experiencia</h3>
          <div className="fila">
            <label>Nombre
              <input required maxLength={40} value={nombre} onChange={(evento) => setNombre(evento.target.value)} />
            </label>
            <label>Ciudad y país (opcional)
              <input maxLength={40} value={origen} onChange={(evento) => setOrigen(evento.target.value)} />
            </label>
          </div>
          <label>Puntuación
            <select value={estrellas} onChange={(evento) => setEstrellas(evento.target.value)}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'estrella' : 'estrellas'}</option>)}
            </select>
          </label>
          <label>Tu comentario
            <textarea required minLength={10} maxLength={300} rows={4} value={texto} onChange={(evento) => setTexto(evento.target.value)} />
          </label>
          <button type="submit">Publicar reseña</button>
          {error && <p role="alert">{error}</p>}
        </form>
      )}

      <div className="lista-resenas">
        {resenas.map((resena) => (
          <figure className="tarjeta resena" key={resena.id}>
            <Estrellas cantidad={resena.estrellas} />
            <blockquote>{resena.texto}</blockquote>
            <figcaption><strong>{resena.nombre}</strong>{resena.origen && ' · ' + resena.origen}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Resenas