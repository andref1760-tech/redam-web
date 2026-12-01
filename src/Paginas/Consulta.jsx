import React, { useState } from 'react';
import Formulario from '../Componentes/Consulta/Formulario';
import Banner from '../Componentes/Consulta/Banner';

function Consulta() {
  const [resultados, setResultados] = useState([]);
  const [busco, setBusco] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  return (
    <section className="flex-fill bg-dark py-4 px-3">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-6">
            <Formulario
              setResultados={setResultados}
              setBusco={setBusco}
              setCargando={setCargando}
              setError={setError}
            />
          </div>
          <div className="col-12 col-lg-6">
            <Banner
              resultados={resultados}
              busco={busco}
              cargando={cargando}
              error={error}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Consulta;

