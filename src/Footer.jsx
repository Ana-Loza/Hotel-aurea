import React, { useRef } from 'react';

const redes = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/' },
  { nombre: 'Facebook', url: 'https://www.facebook.com/' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/' },
];

const aviso = [
  { titulo: 'Titular', texto: 'Hotel Áurea, con domicilio en Av. Pacífico 450, Miraflores, Lima, Perú.' },
  { titulo: 'Uso del sitio', texto: 'Este sitio permite consultar habitaciones y solicitar reservas. Toda solicitud queda sujeta a la confirmación del hotel.' },
  { titulo: 'Propiedad intelectual', texto: 'Los textos, las imágenes y el logotipo pertenecen al Hotel Áurea y no pueden reutilizarse sin autorización.' },
  { titulo: 'Datos personales', texto: 'Los datos del formulario se usan solo para gestionar tu reserva, conforme a la normativa peruana de protección de datos personales.' },
];

function Footer() {
  const dialogo = useRef(null);

  function cerrarFuera(evento) {
    if (evento.target === dialogo.current) dialogo.current.close();
  }

  return (
    <>
      <footer className="pie">
        <div className="pie-interno">
          <div>
            <p className="pie-marca">Hotel Áurea</p>
            <p>Un hotel tranquilo con vista al mar, pensado para descansar y reservar sin complicaciones.</p>
          </div>
          <div>
            <h2 className="pie-titulo">¿Cómo llegar?</h2>
            <address>Av. Pacífico 450, Miraflores, Lima, Perú</address>
            <p>Estamos en una zona tranquila de Miraflores, a pocos pasos del malecón y cerca de parques, restaurantes y tiendas. El aeropuerto está a unos 40 minutos en auto.</p>
          </div>
          <div>
            <h2 className="pie-titulo">Síguenos</h2>
            <ul className="pie-redes">
              {redes.map(({ nombre, url }) => (
                <li key={nombre}>
                  <a href={url} target="_blank" rel="noopener noreferrer">{nombre}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pie-base">
          <p>© Hotel Áurea. Realizado por Ana Loza, Madison Ramirez y Kiara Tafur.</p>
          <button type="button" className="enlace" onClick={() => dialogo.current.showModal()}>
            Aviso legal
          </button>
        </div>
      </footer>

      <dialog className="aviso" ref={dialogo} onClick={cerrarFuera} aria-labelledby="aviso-titulo">
        <div>
          <h2 id="aviso-titulo">Aviso legal</h2>
          {aviso.map(({ titulo, texto }) => (
            <div key={titulo}>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
          ))}
          <button type="button" onClick={() => dialogo.current.close()}>Cerrar</button>
        </div>
      </dialog>
    </>
  );
}

export default Footer