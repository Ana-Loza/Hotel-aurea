import React, { useEffect, useState } from 'react';

function FechaHora() {
  const [ahora, setAhora] = useState(() => new Date());

  useEffect(() => {
    const reloj = setInterval(() => setAhora(new Date()), 1000);
    return () => clearInterval(reloj);
  }, []);

  return (
    <time className="fecha-hora" dateTime={ahora.toISOString()}>
      {ahora.toLocaleString('es-PE')}
    </time>
  );
}

export default FechaHora