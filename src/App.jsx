import React, { useEffect, useState } from 'react';
import { collection, doc, onSnapshot, orderBy, query, setDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebase.js';
import Menu from './Menu.jsx';
import Cabecera from './Cabecera.jsx';
import Habitaciones from './Habitaciones.jsx';
import Formulario from './Formulario.jsx';
import Acceso from './Acceso.jsx';
import EstadoHabitaciones from './EstadoHabitaciones.jsx';
import Administracion from './Administracion.jsx';
import Resenas from './Resenas.jsx';
import PreguntasFrecuentes from './PreguntasFrecuentes.jsx';
import Contacto from './Contacto.jsx';
import Footer from './Footer.jsx';
import imgHabitacion from './images/habitacion.jpg';
import imgSuite from './images/suite.jpg';
import imgDoble from './images/doble.jpg';

const habitaciones = [
  { id: 101, nombre: 'Simple', capacidad: 1, tarifa: 120, detalle: 'Una cama individual y escritorio.', imagen: imgHabitacion,
    area: '18 m²', caracteristicas: ['Cama individual', 'Escritorio de trabajo', 'Baño privado', 'Wi-Fi gratuito', 'TV por cable', 'Aire acondicionado'] },
  { id: 202, nombre: 'Doble', capacidad: 2, tarifa: 200, detalle: 'Dos camas y espacio para descansar.', imagen: imgDoble,
    area: '25 m²', caracteristicas: ['Dos camas', 'Zona de descanso', 'Baño privado', 'Wi-Fi gratuito', 'TV por cable', 'Aire acondicionado'] },
  { id: 303, nombre: 'Suite', capacidad: 4, tarifa: 350, detalle: 'Dos camas dobles y sala de estar.', imagen: imgSuite,
    area: '45 m²', caracteristicas: ['Dos camas dobles', 'Sala de estar', 'Baño privado', 'Wi-Fi gratuito', 'TV por cable', 'Aire acondicionado'] },
];

const servicios = [
  { id: 'desayuno', nombre: 'Desayuno', precio: 25 },
  { id: 'estacionamiento', nombre: 'Estacionamiento', precio: 15 },
];

// acceso
const usuarioPersonal = 'admin';
const clavePersonal = '123';

const moneda = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' });

function hoy() {
  const ahora = new Date();
  const local = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function bloqueaFechas(reserva) {
  return ['pendiente', 'confirmada', 'enEstadia'].includes(reserva.estado);
}

function seCruzan(reservas, habitacionId, llegada, salida) {
  return reservas.some((reserva) =>
    reserva.habitacionId === habitacionId && bloqueaFechas(reserva) &&
    llegada < reserva.salida && salida > reserva.llegada);
}

function estadoHabitacion(reservas, habitacionId, fecha) {
  const deLaHabitacion = reservas.filter((reserva) => reserva.habitacionId === habitacionId);
  if (deLaHabitacion.some(({ estado }) => estado === 'enEstadia')) return 'Ocupada';
  if (deLaHabitacion.some(({ limpieza }) => limpieza)) return 'Limpieza';
  if (deLaHabitacion.some((reserva) =>
    bloqueaFechas(reserva) && reserva.llegada <= fecha && fecha < reserva.salida)) return 'Reservada';
  return 'Disponible';
}

function App() {
  const [reservas, setReservas] = useState([]);
  const [habitacionId, setHabitacionId] = useState(habitaciones[0].id);
  const [comprobante, setComprobante] = useState('');
  const [aviso, setAviso] = useState('');
  const [vista, setVista] = useState('huesped');
  const [personal, setPersonal] = useState(false);
  const fecha = hoy();
  const habitacionesConEstado = habitaciones.map((habitacion) => ({
    ...habitacion,
    estado: estadoHabitacion(reservas, habitacion.id, fecha),
  }));

  // Escucha las reservas de Firestore en tiempo real
  useEffect(() => {
    const consulta = query(collection(db, 'reservas'), orderBy('creada'));
    return onSnapshot(
      consulta,
      (resultado) => {
        setReservas(resultado.docs.map((d) => ({ ...d.data(), id: d.id })));
        setAviso('');
      },
      () => setAviso('No se pudo conectar con la base de datos.'),
    );
  }, []);

  async function reservar(datos) {
    if (seCruzan(reservas, datos.habitacionId, datos.llegada, datos.salida)) {
      return 'La habitación ya tiene una reserva en esas fechas.';
    }
    const id = crypto.randomUUID();
    try {
      await setDoc(doc(db, 'reservas', id), { ...datos, estado: 'pendiente', creada: Date.now() });
    } catch {
      return 'No se pudo registrar la reserva. Intenta de nuevo.';
    }
    setComprobante('Solicitud registrada. Código ' + id.slice(0, 8).toUpperCase() + '. El hotel debe confirmarla.');
    return '';
  }

  async function cambiarEstado(id, nuevoEstado) {
    const reserva = reservas.find((r) => r.id === id);
    try {
      await updateDoc(doc(db, 'reservas', id), {
        estado: nuevoEstado,
        limpieza: nuevoEstado === 'finalizada' && reserva.estado === 'enEstadia',
      });
    } catch {
      setAviso('No se pudo actualizar la reserva.');
    }
  }

  function cambiarVista(nuevaVista) {
    setVista(nuevaVista);
    setComprobante('');
    if (nuevaVista === 'huesped') setPersonal(false);
    window.scrollTo(0, 0);
  }

  function entrar(usuario, clave) {
    if (usuario === usuarioPersonal && clave === clavePersonal) {
      setPersonal(true);
      return '';
    }
    return 'Usuario o contraseña incorrectos.';
  }

  return (
    <>
      <Menu vista={vista} onVista={cambiarVista} />
      {vista === 'huesped' && <Cabecera />}
      <main>
        {vista === 'huesped' && (
          <>
            <Habitaciones habitaciones={habitacionesConEstado}
              moneda={moneda} onSelect={setHabitacionId} />
            <Formulario habitaciones={habitaciones} servicios={servicios} moneda={moneda}
              habitacionId={habitacionId} onSelect={setHabitacionId}
              onReserve={reservar} fecha={fecha} comprobante={comprobante} />
            <Resenas />
            <PreguntasFrecuentes />
            <Contacto />
          </>
        )}
        {vista === 'personal' && !personal && <Acceso onEntrar={entrar} />}
        {vista === 'personal' && personal && (
          <>
            <EstadoHabitaciones habitaciones={habitacionesConEstado} />
            <Administracion reservas={reservas} servicios={servicios} moneda={moneda}
              fecha={fecha} onChange={cambiarEstado} />
          </>
        )}
        {aviso && <p role="alert">{aviso}</p>}
      </main>
      {vista === 'huesped' && <Footer />}
    </>
  );
}

export default App