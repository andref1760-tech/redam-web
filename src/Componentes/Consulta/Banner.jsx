import React from 'react';

const Banner = ({ resultados = [], busco = false, cargando = false, error = '' }) => {
  return (
    <div className="redam-card w-100 rounded-4 p-4 p-md-5 text-white shadow-lg">
      <h4 className="fw-bold mb-3">Resultados de la Consulta</h4>

      {cargando && (
        <p className="mb-0 text-light opacity-75">Buscando registros en REDAM...</p>
      )}

      {!cargando && error && (
        <div className="alert alert-danger mb-0" role="alert">
          {error}
        </div>
      )}

      {!cargando && !error && !busco && (
        <p className="mb-0 text-light opacity-75">
          Completa los datos obligatorios en el formulario y presiona{' '}
          <strong>CONSULTAR</strong> para visualizar el estado del registro.
        </p>
      )}

      {!cargando && !error && busco && resultados.length === 0 && (
        <p className="mb-0 text-warning">
          No se encontraron registros que coincidan con el filtro ingresado.
        </p>
      )}

      {!cargando && !error && resultados.length > 0 && (
        <div className="d-flex flex-column gap-3">
          {resultados.map((item) => (
            <div
              key={item.ID_DEUDOR}
              className="border border-secondary rounded-3 p-3"
              style={{ backgroundColor: '#262120' }}
            >
              <div className="d-flex justify-content-between align-items-center mb-2">
                <strong>
                  {item.APELLIDO_PATERNO} {item.APELLIDO_MATERNO}, {item.NOMBRES}
                </strong>
                <span className="badge bg-danger">{item.ESTADO_ACTUAL}</span>
              </div>
              <p className="mb-1 small">
                <strong>{item.TIPO_DOCUMENTO}:</strong> {item.NUMERO_DOCUMENTO}
              </p>
              <p className="mb-1 small">
                <strong>Expediente:</strong> {item.NUMERO_EXPEDIENTE || 'Sin expediente'}
              </p>
              <p className="mb-1 small">
                <strong>Inscripción REDAM:</strong> {item.CODIGO_INSCRIPCION || 'N/A'} (
                {item.ESTADO_INSCRIPCION || 'Sin estado'})
              </p>
              <p className="mb-0 small">
                <strong>Saldo total:</strong> S/ {Number(item.SALDO_TOTAL ?? 0).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Banner;