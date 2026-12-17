import React, { useState } from 'react';

function Acceso({ onEntrar }) {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');

  function enviar(evento) {
    evento.preventDefault();
    setError(onEntrar(usuario.trim(), clave));
  }

  return (
    <section id="acceso" aria-labelledby="acceso-titulo">
      <h2 id="acceso-titulo">Acceso del personal</h2>
      <p className="tenue">Ingresa tus datos para gestionar las reservas del hotel.</p>
      <form className="acceso tarjeta" onSubmit={enviar}>
        <label>Usuario
          <input required autoComplete="username" value={usuario} onChange={(evento) => setUsuario(evento.target.value)} />
        </label>
        <label>Contraseña
          <input required type="password" autoComplete="current-password" value={clave} onChange={(evento) => setClave(evento.target.value)} />
        </label>
        <button type="submit">Ingresar</button>
        {error && <p role="alert">{error}</p>}
      </form>
    </section>
  );
}

export default Acceso