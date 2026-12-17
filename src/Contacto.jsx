import React, { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from './firebase.js';

function Contacto() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [asunto, setAsunto] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [aviso, setAviso] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    setAviso('');
    setError('');
    setEnviando(true);
    try {
      await addDoc(collection(db, 'mensajes'), {
        nombre: nombre.trim(),
        correo: correo.trim(),
        asunto: asunto.trim(),
        mensaje: mensaje.trim(),
        creada: Date.now(),
      });
      setAviso('Gracias, ' + nombre.trim() + '. Recibimos tu mensaje y te responderemos pronto.');
      setNombre('');
      setCorreo('');
      setAsunto('');
      setMensaje('');
    } catch (fallo) {
      console.error(fallo);
      setError('No se pudo enviar tu mensaje. Intenta de nuevo en unos minutos.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section id="contacto" aria-labelledby="contacto-titulo">
      <h2 id="contacto-titulo">Contáctanos</h2>
      <div className="contacto">
        <form className="contacto-formulario tarjeta" onSubmit={enviar}>
          <div className="fila">
            <label>Tu nombre *
              <input required maxLength={100} placeholder="Ej. Juan Pérez" value={nombre} onChange={(evento) => setNombre(evento.target.value)} />
            </label>
            <label>Correo *
              <input type="email" required maxLength={100} placeholder="ejemplo@correo.com" value={correo} onChange={(evento) => setCorreo(evento.target.value)} />
            </label>
          </div>
          <label>Asunto *
            <input required maxLength={100} placeholder="Escribe el asunto" value={asunto} onChange={(evento) => setAsunto(evento.target.value)} />
          </label>
          <label>Tu mensaje *
            <textarea required maxLength={500} rows={5} placeholder="Escribe aquí..." value={mensaje} onChange={(evento) => setMensaje(evento.target.value)} />
          </label>
          <button type="submit" className="boton-flecha" disabled={enviando}>
            <span className="flecha">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
            {enviando ? 'Enviando...' : 'Enviar mensaje'}
          </button>
          {error ? <p role="alert">{error}</p> : <p role="status">{aviso}</p>}
        </form>

        <aside className="contacto-info" aria-label="Datos de contacto">
          <div>
            <h3>Teléfono</h3>
            <p><a href="tel:+5112345678">+51 1 234 5678</a></p>
          </div>
          <div>
            <h3>Correo</h3>
            <p><a href="mailto:reservas@hotelaurea.pe">reservas@hotelaurea.pe</a></p>
          </div>
          <div>
            <h3>Horario de atención</h3>
            <p>Todos los días, de 08:00 a 22:00</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Contacto