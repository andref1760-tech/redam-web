import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import Reloj from '../../Reloj';

const Header = () => {
  return (
    <header className="bg-dark text-white py-3 px-4 border border-3">
      <div className="container-fluid d-flex justify-content-between align-items-center flex-wrap">
        <div className="d-flex align-items-center gap-3">
          <Link to="/" className="d-flex align-items-center text-decoration-none">
            <img
              src="/img/logo.png"
              alt="Logo"
              style={{ width: '11rem', height: 'auto', objectFit: 'contain' }}
            />
          </Link>
          <Link to="/" className="text-danger text-decoration-none fs-4 fw-bold">
            Consulta REDAM
          </Link>
          <a
            href="https://www.youtube.com/watch?v=eVuArnqrBEA"
            target="_blank"
            rel="noreferrer"
            className="text-danger text-decoration-none fs-6 fw-bold"
          >
            Video tutorial
          </a>
        </div>

        <div style={{ width: '13rem' }}>
          <Reloj />
        </div>
      </div>
    </header>
  );
};

export default Header;