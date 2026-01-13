import React from 'react';
import './OccurrenceList.css';

const OccurrenceList = ({ occurrences, onEdit, onDelete }) => {
  return (
    <div className="occurrence-list">
      <h2>📋 BANCODEALUNOS - Registros</h2>
      
      {occurrences.length === 0 ? (
        <div className="empty-state">
          <p>Nenhum registro encontrado no Banco de Alunos.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>NOME</th>
                <th>SÉRIE</th>
                <th>PROFESSOR</th>
                <th>RA</th>
                <th>DISCIPLINA</th>
                <th>DATA REGISTRO</th>
                <th>DESCRIÇÃO</th>
                <th>URL DOC</th>
                <th>RETORNO</th>
                <th>AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              {occurrences.map((item, index) => (
                <tr key={item.id || index}>
                  <td>{item.nome}</td>
                  <td>{item.serie}</td>
                  <td>{item.professor}</td>
                  <td>{item.ra}</td>
                  <td>{item.disciplina}</td>
                  <td>{item.data_registro}</td>
                  <td className="description-cell" title={item.descricao}>{item.descricao}</td>
                  <td>
                    {item.url_documento ? (
                      <a href={item.url_documento} target="_blank" rel="noopener noreferrer">Ver Doc</a>
                    ) : '-'}
                  </td>
                  <td>{item.data_retorno ? new Date(item.data_retorno).toLocaleDateString('pt-BR') : '-'}</td>
                  <td>
                    <div className="actions">
                      <button 
                        className="btn-action btn-edit"
                        onClick={() => onEdit(item)}
                        title="Editar"
                      >
                        ✏️
                      </button>
                      <button 
                        className="btn-action btn-delete"
                        onClick={() => onDelete(item.id || index)}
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
