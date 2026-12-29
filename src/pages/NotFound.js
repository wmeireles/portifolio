import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <>
    <h1>Página não encontrada</h1>
    <p><Link to="/">Voltar para o início</Link></p>
  </>
);

export default NotFound;
