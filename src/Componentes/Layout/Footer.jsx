import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';


const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto border border-3 p-3">
      <div className="container text-center">
        {/* Texto de derechos de autor con año dinámico */}
        <p className="mb-1">
          &copy; {new Date().getFullYear()} Portal de consulta y verificación del Registro de Deudores Alimentarios Morosos.
        </p>
        
        {/* Subtexto opcional */}
        <p className="text-secondary small mb-0">
          ⚖️ Garantizar el derecho alimentario y promover el cumplimiento oportuno de las resoluciones judiciales. ⚖️
        </p>
      </div>
    </footer>
  )
}

export default Footer;