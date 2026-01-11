import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <h1>📊 Occurrence Reporter</h1>
          <p className="subtitle">Sistema de Gerenciamento de Ocorrências</p>
        </div>
      </div>
    </header>
  );
};

export default Header;