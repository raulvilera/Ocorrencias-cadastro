import React, { useState, useEffect } from 'react';
import './OccurrenceForm.css';

const OccurrenceForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    priority: 'Média',
    status: 'Pendente',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        location: initialData.location || '',
        priority: initialData.priority || 'Média',
        status: initialData.status || 'Pendente',
        date: initialData.date || new Date().toISOString().split('T')[0],
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="form-modal">
      <div className="form-overlay" onClick={onCancel}></div>
      <div className="form-container">
        <div className="form-header">
          <h2>{initialData ? '✏️ Editar Ocorrência' : '➕ Nova Ocorrência'}</h2>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Título *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-control"
                required
                placeholder="Digite o título da ocorrência"
              />
            </div>
            
            <div className="form-group">
              <label>Local *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="form-control"
                required
                placeholder="Digite o local"
              />
            </div>
            
            <div className="form-group">
              <label>Prioridade *</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="form-control"
                required
              >
                <option value="Baixa">Baixa</option>
                <option value="Média">Média</option>
                <option value="Alta">Alta</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="form-control"
                required
              >
                <option value="Pendente">Pendente</option>
                <option value="Em Andamento">Em Andamento</option>
                <option value="Resolvida">Resolvida</option>
              </select>
            </div>
            
            <div className="form-group full-width">
              <label>Descrição *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-control"
                rows="4"
                required
                placeholder="Descreva a ocorrência em detalhes"
              />
            </div>
            
            <div className="form-group">
              <label>Data *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {initialData ? 'Atualizar' : 'Criar'} Ocorrência
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OccurrenceForm;