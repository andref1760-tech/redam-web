import React, { useState } from 'react';

const Formulario = ({
setResultados = () => {},
setBusco = () => {},
setCargando = () => {},
setError = () => {},
}) => {
const [tabActiva, setTabActiva] = useState('nombres');
const [formulario, setFormulario] = useState({
apellidoPaterno: '',
apellidoMaterno: '',
nombres: '',
numeroDocumento: '',
});

const cambiarTab = (nuevaTab) => {
setTabActiva(nuevaTab);
setError('');
setBusco(false);
setResultados([]);
setFormulario({
    apellidoPaterno: '',
    apellidoMaterno: '',
    nombres: '',
    numeroDocumento: '',
});
};

const manejarCambio = (e) => {
const { name, value } = e.target;
setFormulario((prev) => ({
    ...prev,
    [name]: value,
}));
};

// Normaliza texto (quita tildes y pasa a minúsculas) para que la búsqueda sea flexible
const normalizar = (texto = '') =>
texto
    .toString()
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const manejarSubmit = async (e) => {
e.preventDefault();
setCargando(true);
setError('');
setBusco(true);

try {
    // Lee el archivo guardado en public/deudores.txt
    const respuesta = await fetch(`${process.env.PUBLIC_URL}/deudores.txt`);
    if (!respuesta.ok) {
    throw new Error('No se pudo leer el archivo de registros (deudores.txt).');
    }

    const listaDeudores = await respuesta.json();

    const filtrados = listaDeudores.filter((deudor) => {
    if (tabActiva === 'nombres') {
        const coincidePaterno = normalizar(deudor.APELLIDO_PATERNO).includes(
        normalizar(formulario.apellidoPaterno)
        );
        const coincideMaterno = normalizar(deudor.APELLIDO_MATERNO).includes(
        normalizar(formulario.apellidoMaterno)
        );
        const coincideNombres = normalizar(deudor.NOMBRES).includes(
        normalizar(formulario.nombres)
        );
        return coincidePaterno && coincideMaterno && coincideNombres;
    }

    if (tabActiva === 'documentos') {
        return (
        deudor.NUMERO_DOCUMENTO.trim() === formulario.numeroDocumento.trim()
        );
    }

    return false;
    });

    setResultados(filtrados);
} catch (err) {
    setError(err.message || 'Error al procesar los datos.');
    setResultados([]);
} finally {
    setCargando(false);
}
};

return (
<div className="d-flex justify-content-center align-items-center py-5 px-3 w-100">
    <div className="redam-card w-100 rounded-4 p-4 p-md-5 text-danger shadow-lg">
    {/* Encabezado con ícono y título REDAM */}
    <div className="d-flex align-items-center gap-3 mb-4">
        <div className="redam-badge d-flex justify-content-center align-items-center rounded-3 flex-shrink-0">
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            viewBox="0 0 16 16"
            aria-hidden="true"
        >
            <path d="M8 .274 15 4v1.5H1V4l7-3.726zM2.5 7v5H1v1.5h14V12h-1.5V7H12v5h-1.5V7H9v5H7V7H5.5v5H4V7H2.5z" />
        </svg>
        </div>
        <div>
        <h2 className="fw-bold mb-0 redam-title">REDAM</h2>
        <p className="mb-0 redam-subtitle">
            Sistema del Registro de Deudores Alimentarios Morosos
        </p>
        </div>
    </div>

    {/* Pestañas de búsqueda */}
    <div className="row text-center redam-tabs mb-4">
        <div className="col-6">
        <button
            type="button"
            className={`w-100 py-2 text-white bg-transparent border-0 fw-semibold redam-tab-btn ${
            tabActiva === 'nombres' ? 'active' : ''
            }`}
            onClick={() => cambiarTab('nombres')}
        >
            NOMBRES
        </button>
        </div>
        <div className="col-6">
        <button
            type="button"
            className={`w-100 py-2 text-white bg-transparent border-0 fw-semibold redam-tab-btn ${
            tabActiva === 'documentos' ? 'active' : ''
            }`}
            onClick={() => cambiarTab('documentos')}
        >
            DOCUMENTOS
        </button>
        </div>
    </div>

    {/* Formulario según la pestaña activa */}
    <form onSubmit={manejarSubmit}>
        {tabActiva === 'nombres' && (
        <div className="d-flex flex-column gap-3">
            <div className="redam-input-box rounded-3 px-3 py-2">
            <label
                htmlFor="apellidoPaterno"
                className="redam-label d-block mb-1"
            >
                APELLIDO PATERNO <span className="text-danger">*</span>
            </label>
            <input
                id="apellidoPaterno"
                name="apellidoPaterno"
                type="text"
                className="form-control redam-input p-0 border-0 shadow-none"
                value={formulario.apellidoPaterno}
                onChange={manejarCambio}
                required
            />
            </div>

            <div className="redam-input-box rounded-3 px-3 py-2">
            <label
                htmlFor="apellidoMaterno"
                className="redam-label d-block mb-1"
            >
                APELLIDO MATERNO <span className="text-danger">*</span>
            </label>
            <input
                id="apellidoMaterno"
                name="apellidoMaterno"
                type="text"
                className="form-control redam-input p-0 border-0 shadow-none"
                value={formulario.apellidoMaterno}
                onChange={manejarCambio}
                required
            />
            </div>

            <div className="redam-input-box rounded-3 px-3 py-2">
            <label htmlFor="nombres" className="redam-label d-block mb-1">
                NOMBRES <span className="text-danger">*</span>
            </label>
            <input
                id="nombres"
                name="nombres"
                type="text"
                className="form-control redam-input p-0 border-0 shadow-none"
                value={formulario.nombres}
                onChange={manejarCambio}
                required
            />
            </div>
        </div>
        )}

        {tabActiva === 'documentos' && (
        <div className="d-flex flex-column gap-3">
            <div className="redam-input-box rounded-3 px-3 py-2">
            <label
                htmlFor="numeroDocumento"
                className="redam-label d-block mb-1"
            >
                NÚMERO DE DOCUMENTO (DNI / CE){' '}
                <span className="text-danger">*</span>
            </label>
            <input
                id="numeroDocumento"
                name="numeroDocumento"
                type="text"
                className="form-control redam-input p-0 border-0 shadow-none"
                value={formulario.numeroDocumento}
                onChange={manejarCambio}
                required
            />
            </div>
        </div>
        )}

        <p className="mt-3 mb-4 small text-light opacity-75">
        (*) Datos obligatorios
        </p>

        <div className="d-flex justify-content-center">
        <button
            type="submit"
            className="btn btn-danger rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 fw-semibold"
        >
            <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 16 16"
            aria-hidden="true"
            >
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>
            <span>CONSULTAR</span>
        </button>
        </div>
    </form>
    </div>
</div>
);
};

export default Formulario;