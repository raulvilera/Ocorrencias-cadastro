import React from 'react';
import './Dashboard.css';

const Dashboard = ({ occurrences }) => {
  const total = occurrences.length;
  const comRetorno = occurrences.filter(o => o.data_retorno).length;
  const comDocumento = occurrences.filter(o => o.url_documento).length;
  
  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total de Registros</h3>
            <p className="stat-value">{total}</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <h3>Com Data de Retorno</h3>
            <p className="stat-value" style={{ color: '#10B981' }}>{comRetorno}</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📎</div>
          <div className="stat-content">
            <h3>Com Documento</h3>
            <p className="stat-value" style={{ color: '#3B82F6' }}>{comDocumento}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
