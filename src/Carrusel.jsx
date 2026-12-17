import React, { useEffect, useState } from 'react';

function Carrusel({ fotos }) {
  const [indice, setIndice] = useState(0);
  const foto = fotos[indice];

  useEffect(() => {
    const reloj = setInterval(() => {
      setIndice((actual) => (actual + 1) % fotos.length);
    }, 5000);
    return () => clearInterval(reloj);
  }, [indice, fotos.length]);

  return (
    <section className="carrusel" aria-label="Galería del hotel">
      <figure>
        <img src={foto.src} alt={foto.alt} width="1000" height="625" />
        <figcaption>{foto.titulo}</figcaption>
      </figure>
      <div className="carrusel-controles">
        <div className="carrusel-indicadores">
          {fotos.map(({ titulo }, posicion) => (
            <button
              key={titulo}
              type="button"
              aria-label={'Ver ' + titulo.toLowerCase()}
              aria-current={posicion === indice ? 'true' : undefined}
              onClick={() => setIndice(posicion)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Carrusel