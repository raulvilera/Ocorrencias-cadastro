import React from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import './Dashboard.css';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Dashboard = ({ occurrences }) => {
  const calculateStats = () => {
    const total = occurrences.length;
    const resolved = occurrences.filter(o => o.status === 'Resolvida').length;
    const pending = occurrences.filter(o => o.status === 'Pendente').length;
    const critical = occurrences.filter(o => o.priority === 'Alta').length;
    
    return { total, resolved, pending, critical };
  };

  const stats = calculateStats();
  
  const statusData = {
    labels: ['Resolvidas', 'Pendentes'],
    datasets: [
      {
        data: [stats.resolved, stats.pending],
        backgroundColor: ['#10B981', '#F59E0B'],
        hoverBackgroundColor: ['#059669', '#D97706'],
      },
    ],
  };

  const priorityData = {
    labels: ['Alta', 'Média', 'Baixa'],
    datasets: [
      {
        label: 'Ocorrências por Prioridade',
        data: [
          occurrences.filter(o => o.priority === 'Alta').length,
          occurrences.filter(o => o.priority === 'Média').length,
          occurrences.filter(o => o.priority === 'Baixa').length,
        ],
        backgroundColor: ['#EF4444', '#F59E0B', '#10B981'],
      },
    ],
  };

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>Total</h3>
            <p className="stat-value">{stats.total}</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Resolvidas</h3>
            <p className="stat-value" style={{ color: '#10B981' }}>{stats.resolved}</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pendentes</h3>
            <p className="stat-value" style={{ color: '#F59E0B' }}>{stats.pending}</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <h3>Críticas</h3>
            <p className="stat-value" style={{ color: '#EF4444' }}>{stats.critical}</p>
          </div>
        </div>
      </div>
      
      <div className="charts-grid">
        <div className="chart-card">
          <h3>Status das Ocorrências</h3>
          <div className="chart-container">
            <Doughnut data={statusData} />
          </div>
        </div>
        
        <div className="chart-card">
          <h3>Distribuição por Prioridade</h3>
          <div className="chart-container">
            <Bar data={priorityData} options={{ responsive: true }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;