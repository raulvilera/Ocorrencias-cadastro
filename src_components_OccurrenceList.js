import React from 'react';
import './OccurrenceList.css';

const OccurrenceList = ({ occurrences, onEdit, onDelete }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Alta': return '#EF4444';
      case 'Média': return '#F59E0B';
      case 'Baixa': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Resolvida': return '✅ Resolvida';
      case 'Pendente': return '⏳ Pendente';
      case 'Em Andamento': return '🔄 Em Andamento';
      default: return status;
    }
  };

  return (
    <div className="occurrence-list">
      <h2>📋 Lista de Ocorrências</h2>
      
      {occurrences.length === 0 ? (
        <div className="empty-state">
          <p>Nenhuma ocorrência encontrada. Crie a primeira ocorrência!</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Título</th>
                <th>Descrição</th>
                <th>Local</th>
                <th>Prioridade</th>
                <th>Status</th>
                <th>Data</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {occurrences.map((occurrence) => (
                <tr key={occurrence.id || occurrence.timestamp}>
                  <td>{occurrence.title}</td>
                  <td className="description-cell">{occurrence.description}</td>
                  <td>{occurrence.location}</td>
                  <td>
                    <span 
                      className="priority-badge"
                      style={{ backgroundColor: getPriorityColor(occurrence.priority) }}
                    >
                      {occurrence.priority}
                    </span>
                  </td>
                  <td>{getStatusBadge(occurrence.status)}</td>
                  <td>{new Date(occurrence.date).toLocaleDateString('pt-BR')}</td>
                  <td>
                    <div className="actions">
                      <button 
                        className="btn-action btn-edit"
                        onClick={() => onEdit(occurrence)}
                        title="Editar"
                      >
                        ✏️
                      </button>
                      <button 
                        className="btn-action btn-delete"
                        onClick={() => onDelete(occurrence.id || occurrence.timestamp)}
                        title="Excluir"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OccurrenceList;