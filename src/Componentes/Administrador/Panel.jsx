import React, { useEffect, useState } from 'react';

const Panel = () => {
const [registros, setRegistros] = useState([]);
const [busqueda, setBusqueda] = useState('');
const [filtroEstado, setFiltroEstado] = useState('TODOS');
const [cargando, setCargando] = useState(true);
const [error, setError] = useState('');
const [nuevoDeudor, setNuevoDeudor] = useState({
NUMERO_DOCUMENTO: '',
APELLIDO_PATERNO: '',
APELLIDO_MATERNO: '',
NOMBRES: '',
NUMERO_EXPEDIENTE: '',
CODIGO_INSCRIPCION: '',
SALDO_TOTAL: '',
});

useEffect(() => {
const cargarDatos = async () => {
    try {
    setCargando(true);
    const resp = await fetch(`${process.env.PUBLIC_URL}/deudores.txt`);
    if (!resp.ok) {
        throw new Error('No se pudo cargar /deudores.txt');
    }
    const data = await resp.json();
    setRegistros(Array.isArray(data) ? data : []);
    } catch (err) {
    setError(err.message || 'Error al cargar los registros.');
    } finally {
    setCargando(false);
    }
};

cargarDatos();
}, []);

const normalizar = (txt = '') =>
txt
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const manejarCambioNuevo = (e) => {
const { name, value } = e.target;
setNuevoDeudor((prev) => ({ ...prev, [name]: value }));
};

const agregarRegistro = (e) => {
e.preventDefault();
if (!nuevoDeudor.NUMERO_DOCUMENTO.trim() || !nuevoDeudor.NOMBRES.trim()) {
    return;
}

const creado = {
    ID_DEUDOR: Date.now(),
    TIPO_DOCUMENTO: 'DNI',
    NUMERO_DOCUMENTO: nuevoDeudor.NUMERO_DOCUMENTO.trim(),
    NOMBRES: nuevoDeudor.NOMBRES.trim(),
    APELLIDO_PATERNO: nuevoDeudor.APELLIDO_PATERNO.trim(),
    APELLIDO_MATERNO: nuevoDeudor.APELLIDO_MATERNO.trim(),
    ESTADO_ACTUAL: 'INSCRITO_REDAM',
    NUMERO_EXPEDIENTE:
    nuevoDeudor.NUMERO_EXPEDIENTE.trim() || '00111-2026-0-1706-JP-FC-01',
    JUZGADO_ORIGEN: '1er Juzgado de Paz Letrado de Familia',
    ESTADO_PROCESO: 'EN_EJECUCION',
    SALDO_TOTAL: Number(nuevoDeudor.SALDO_TOTAL || 0),
    ESTADO_LIQUIDACION: 'APROBADA',
    CODIGO_INSCRIPCION:
    nuevoDeudor.CODIGO_INSCRIPCION.trim() || 'REDAM-2026-0099',
    FECHA_INSCRIPCION: new Date().toISOString().slice(0, 10),
    ESTADO_INSCRIPCION: 'VIGENTE',
    MOTIVO_ESTADO: 'Registro agregado desde panel administrativo',
};

setRegistros((prev) => [creado, ...prev]);
setNuevoDeudor({
    NUMERO_DOCUMENTO: '',
    APELLIDO_PATERNO: '',
    APELLIDO_MATERNO: '',
    NOMBRES: '',
    NUMERO_EXPEDIENTE: '',
    CODIGO_INSCRIPCION: '',
    SALDO_TOTAL: '',
});
};

const alternarEstado = (id) => {
setRegistros((prev) =>
    prev.map((item) => {
    if (item.ID_DEUDOR !== id) return item;
    const esVigente = item.ESTADO_INSCRIPCION === 'VIGENTE';
    return {
        ...item,
        ESTADO_INSCRIPCION: esVigente ? 'CANCELADO' : 'VIGENTE',
        ESTADO_ACTUAL: esVigente ? 'CANCELADO_REDAM' : 'INSCRITO_REDAM',
    };
    })
);
};

const eliminarRegistro = (id) => {
setRegistros((prev) => prev.filter((item) => item.ID_DEUDOR !== id));
};

const registrosFiltrados = registros.filter((item) => {
const pasaEstado =
    filtroEstado === 'TODOS' || item.ESTADO_INSCRIPCION === filtroEstado;

const textoBuscado = normalizar(busqueda);
const coincideTexto =
    !textoBuscado ||
    normalizar(item.NUMERO_DOCUMENTO).includes(textoBuscado) ||
    normalizar(item.NOMBRES).includes(textoBuscado) ||
    normalizar(item.APELLIDO_PATERNO).includes(textoBuscado) ||
    normalizar(item.APELLIDO_MATERNO).includes(textoBuscado) ||
    normalizar(item.CODIGO_INSCRIPCION).includes(textoBuscado);

return pasaEstado && coincideTexto;
});

const totalVigentes = registros.filter(
(r) => r.ESTADO_INSCRIPCION === 'VIGENTE'
).length;
const totalCancelados = registros.filter(
(r) => r.ESTADO_INSCRIPCION === 'CANCELADO'
).length;

return (
<div className="container py-4 text-white">
    {/* Encabezado del panel */}
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
    <div>
        <h2 className="fw-bold text-danger mb-1">
        Panel Administrativo REDAM
        </h2>
        <p className="text-light opacity-75 mb-0 small">
        Gestión de deudores alimentarios, expedientes y estado de inscripción
        </p>
    </div>

    <div className="d-flex gap-3">
        <div className="bg-black bg-opacity-50 border border-secondary rounded-3 px-3 py-2 text-center">
        <div className="fw-bold fs-5 text-danger">{totalVigentes}</div>
        <div className="small text-light opacity-75">Vigentes</div>
        </div>
        <div className="bg-black bg-opacity-50 border border-secondary rounded-3 px-3 py-2 text-center">
        <div className="fw-bold fs-5 text-success">{totalCancelados}</div>
        <div className="small text-light opacity-75">Cancelados</div>
        </div>
        <div className="bg-black bg-opacity-50 border border-secondary rounded-3 px-3 py-2 text-center">
        <div className="fw-bold fs-5 text-white">{registros.length}</div>
        <div className="small text-light opacity-75">Total</div>
        </div>
    </div>
    </div>

    {/* Formulario rápido para agregar registro en sesión */}
    <form
    onSubmit={agregarRegistro}
    className="border border-secondary rounded-4 p-4 mb-4"
    style={{ backgroundColor: '#1f1b1a' }}
    >
    <h5 className="fw-bold mb-3">Registrar nuevo deudor (sesión actual)</h5>
    <div className="row g-3">
        <div className="col-12 col-md-3">
        <label className="form-label small text-light">DNI / CE *</label>
        <input
            type="text"
            name="NUMERO_DOCUMENTO"
            className="form-control bg-dark text-white border-secondary"
            value={nuevoDeudor.NUMERO_DOCUMENTO}
            onChange={manejarCambioNuevo}
            required
        />
        </div>
        <div className="col-12 col-md-3">
        <label className="form-label small text-light">Nombres *</label>
        <input
            type="text"
            name="NOMBRES"
            className="form-control bg-dark text-white border-secondary"
            value={nuevoDeudor.NOMBRES}
            onChange={manejarCambioNuevo}
            required
        />
        </div>
        <div className="col-12 col-md-3">
        <label className="form-label small text-light">Apellido Paterno</label>
        <input
            type="text"
            name="APELLIDO_PATERNO"
            className="form-control bg-dark text-white border-secondary"
            value={nuevoDeudor.APELLIDO_PATERNO}
            onChange={manejarCambioNuevo}
        />
        </div>
        <div className="col-12 col-md-3">
        <label className="form-label small text-light">Apellido Materno</label>
        <input
            type="text"
            name="APELLIDO_MATERNO"
            className="form-control bg-dark text-white border-secondary"
            value={nuevoDeudor.APELLIDO_MATERNO}
            onChange={manejarCambioNuevo}
        />
        </div>
        <div className="col-12 col-md-4">
        <label className="form-label small text-light">Código REDAM</label>
        <input
            type="text"
            name="CODIGO_INSCRIPCION"
            placeholder="REDAM-2026-0099"
            className="form-control bg-dark text-white border-secondary"
            value={nuevoDeudor.CODIGO_INSCRIPCION}
            onChange={manejarCambioNuevo}
        />
        </div>
        <div className="col-12 col-md-4">
        <label className="form-label small text-light">N° Expediente</label>
        <input
            type="text"
            name="NUMERO_EXPEDIENTE"
            placeholder="00111-2026-0-1706-JP-FC-01"
            className="form-control bg-dark text-white border-secondary"
            value={nuevoDeudor.NUMERO_EXPEDIENTE}
            onChange={manejarCambioNuevo}
        />
        </div>
        <div className="col-12 col-md-4">
        <label className="form-label small text-light">Saldo Total (S/)</label>
        <input
            type="number"
            step="0.01"
            name="SALDO_TOTAL"
            placeholder="0.00"
            className="form-control bg-dark text-white border-secondary"
            value={nuevoDeudor.SALDO_TOTAL}
            onChange={manejarCambioNuevo}
        />
        </div>
    </div>

    <div className="mt-3 text-end">
        <button type="submit" className="btn btn-danger px-4 fw-semibold">
        + Agregar Registro
        </button>
    </div>
    </form>

    {/* Barra de búsqueda y filtro por estado */}
    <div className="row g-3 mb-4">
    <div className="col-12 col-md-8">
        <input
        type="text"
        className="form-control bg-dark text-white border-secondary"
        placeholder="Buscar por DNI, nombres, apellidos o código REDAM..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        />
    </div>
    <div className="col-12 col-md-4">
        <select
        className="form-select bg-dark text-white border-secondary"
        value={filtroEstado}
        onChange={(e) => setFiltroEstado(e.target.value)}
        >
        <option value="TODOS">Todos los estados</option>
        <option value="VIGENTE">Solo VIGENTE</option>
        <option value="CANCELADO">Solo CANCELADO</option>
        </select>
    </div>
    </div>

    {/* Estados de carga, error o tabla */}
    {cargando && <p className="text-light opacity-75">Cargando registros...</p>}

    {!cargando && error && (
    <div className="alert alert-danger" role="alert">
        {error}
    </div>
    )}

    {!cargando && !error && (
    <div className="table-responsive rounded-4 border border-secondary">
        <table className="table table-dark table-hover align-middle mb-0">
        <thead>
            <tr>
            <th>DNI</th>
            <th>Deudor</th>
            <th>Código REDAM</th>
            <th>Expediente</th>
            <th>Saldo (S/)</th>
            <th>Estado</th>
            <th className="text-end">Acciones</th>
            </tr>
        </thead>
        <tbody>
            {registrosFiltrados.length === 0 ? (
            <tr>
                <td colSpan="7" className="text-center py-4 text-warning">
                No hay registros que coincidan con el filtro.
                </td>
            </tr>
            ) : (
            registrosFiltrados.map((item) => (
                <tr key={item.ID_DEUDOR}>
                <td>{item.NUMERO_DOCUMENTO}</td>
                <td>
                    {item.APELLIDO_PATERNO} {item.APELLIDO_MATERNO},{' '}
                    {item.NOMBRES}
                </td>
                <td>{item.CODIGO_INSCRIPCION || 'N/A'}</td>
                <td className="small">{item.NUMERO_EXPEDIENTE || 'N/A'}</td>
                <td>S/ {Number(item.SALDO_TOTAL ?? 0).toFixed(2)}</td>
                <td>
                    <span
                    className={`badge ${
                        item.ESTADO_INSCRIPCION === 'VIGENTE'
                        ? 'bg-danger'
                        : 'bg-success'
                    }`}
                    >
                    {item.ESTADO_INSCRIPCION || item.ESTADO_ACTUAL}
                    </span>
                </td>
                <td className="text-end">
                    <div className="d-inline-flex gap-2">
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-light"
                        onClick={() => alternarEstado(item.ID_DEUDOR)}
                    >
                        Cambiar estado
                    </button>
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => eliminarRegistro(item.ID_DEUDOR)}
                    >
                        Eliminar
                    </button>
                    </div>
                </td>
                </tr>
            ))
            )}
        </tbody>
        </table>
    </div>
    )}
</div>
);
};

export default Panel;