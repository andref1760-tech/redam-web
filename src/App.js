import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './Componentes/Layout/Header';
import Footer from './Componentes/Layout/Footer';
import Consulta from './Paginas/Consulta';
import Login from './Paginas/Login';
import Administrador from './Paginas/Administrador';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-fill d-flex flex-column">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/consulta" element={<Consulta />} />
            <Route path="/admin" element={<Administrador />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;