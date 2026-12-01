import React, { useState, useEffect } from 'react';

const Reloj = () => {
  // 1. Creamos un estado para guardar la hora actual. Usamos new Date() para obtener la hora inicial.
  const [horaActual, setHoraActual] = useState(new Date());

  // 2. Usamos useEffect para que el reloj comience a correr al cargar el componente
  useEffect(() => {
    // Configuramos un intervalo que se ejecuta cada 1000 milisegundos (1 segundo)
    const intervalo = setInterval(() => {
      setHoraActual(new Date()); // Actualizamos el estado con la nueva hora
    }, 1000);

    // Limpiamos el intervalo cuando el componente se desmonte (buena práctica en React)
    return () => clearInterval(intervalo);
  }, []); // Los corchetes vacíos [] significan que solo se ejecuta al montar el componente

  return (
    <div className="text-center">
      <div className="card bg-dark text-white shadow border border-info rounded">
        {/* Usamos .toLocaleTimeString() para formatear la hora a horas, minutos y segundos */}
        <h1 className=" fw-bold" style={{fontSize:'1.5rem'}}>{horaActual.toLocaleTimeString()}</h1>
      </div>
    </div>
  );
};

export default Reloj;