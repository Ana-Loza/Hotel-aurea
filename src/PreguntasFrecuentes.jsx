import React from 'react';

const preguntas = [
  { pregunta: '¿A qué hora es el check-in y el check-out?', respuesta: 'El check-in es desde las 14:00 y el check-out hasta las 12:00. Si llegas antes o sales más tarde, consúltanos y lo revisamos según disponibilidad.' },
  { pregunta: '¿Mi reserva queda confirmada al instante?', respuesta: 'No. Al enviar el formulario registras una solicitud con un código. El hotel la revisa y la confirma.' },
  { pregunta: '¿Puedo cancelar mi reserva?', respuesta: 'Sí. Pide la cancelación en recepción indicando tu código, mientras la reserva esté pendiente o confirmada.' },
  { pregunta: '¿Qué servicios adicionales ofrecen?', respuesta: 'Desayuno y estacionamiento. Los eliges en el formulario y se cobran por noche.' },
  { pregunta: '¿Los precios incluyen impuestos?', respuesta: 'Las tarifas se muestran sin IGV. El resumen del formulario suma el 18 % de IGV y te muestra el total antes de reservar.' },
];

function PreguntasFrecuentes() {
  return (
    <section id="faq" aria-labelledby="faq-titulo">
      <h2 id="faq-titulo">Preguntas frecuentes</h2>
      <div className="faq">
        {preguntas.map(({ pregunta, respuesta }) => (
          <details className="tarjeta" key={pregunta}>
            <summary>{pregunta}</summary>
            <p>{respuesta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default PreguntasFrecuentes