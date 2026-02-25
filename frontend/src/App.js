import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ListaClientes from './pages/ListaClientes';
import FormularioCliente from './pages/FormularioCliente';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clientes" element={<ListaClientes />} />
          <Route path="/clientes/nuevo" element={<FormularioCliente />} />
          <Route path="/clientes/editar/:id" element={<FormularioCliente />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
