import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
const navigate = useNavigate();

const irAdmin = () => {
navigate('/admin');
};

const irConsulta = () => {
navigate('/consulta');
};

return (
<section className="flex-fill py-5 bg-white text-dark d-flex align-items-center">
    <div className="container">
    <div className="row mb-5">
        <div className="col-12 text-center">
        <h2
            className="d-flex justify-content-center align-items-center text-danger fw-bold"
            style={{ fontSize: '2rem' }}
        >
            Registro de Deudores Alimentarios Morosos (REDAM)
        </h2>
        </div>
    </div>

    <div className="row align-items-center">
        <div className="col-12 col-md-6 text-center d-flex flex-column gap-5 mb-4 mb-md-0">
        <div>
            <button
            type="button"
            className="btn btn-outline-danger btn-lg w-75"
            onClick={irAdmin}
            >
            Administrador
            </button>
        </div>
        <div>
            <button
            type="button"
            className="btn btn-outline-danger btn-lg w-75"
            onClick={irConsulta}
            >
            Visitante
            </button>
        </div>
        </div>

        <div className="col-12 col-md-6">
        <p style={{ fontSize: '1rem' }}>
            Esta plataforma permite verificar de manera rápida, transparente y
            segura si una persona se encuentra inscrita en el Registro de
            Deudores Alimentarios Morosos por incumplimiento de sus
            obligaciones alimentarias dispuestas por mandato judicial.
            Selecciona tu perfil de acceso en el panel izquierdo para realizar
            una consulta pública o gestionar registros como administrador.
        </p>
        </div>
    </div>
    </div>
</section>
);
};

export default Login;