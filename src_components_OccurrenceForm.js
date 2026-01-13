import React, { useState, useEffect } from 'react';
import './OccurrenceForm.css';

const OccurrenceForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    nome: '',
    serie: '',
    professor: '',
    ra: '',
    disciplina: '',
    data_registro: new Date().toLocaleString('pt-BR'),
    descricao: '',
    url_documento: '',
    data_retorno: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nome: initialData.nome || '',
        serie: initialData.serie || '',
        professor: initialData.professor || '',
        ra: initialData.ra || '',
        disciplina: initialData.disciplina || '',
        data_registro: initialData.data_registro || new Date().toLocaleString('pt-BR'),
        descricao: initialData.descricao || '',
        url_documento: initialData.url_documento || '',
        data_retorno: initialData.data_retorno || '',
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
    // Atualiza a data de registro no momento do envio se for uma nova ocorrência
    const dataToSubmit = {
      ...formData,
      data_registro: initialData ? formData.data_registro : new Date().toLocaleString('pt-BR')
    };
    onSubmit(dataToSubmit);
  };

  return (
    <div className="form-modal">
      <div className="form-overlay" onClick={onCancel}></div>
      <div className="form-container">
        <div className="form-header">
          <h2>{initialData ? '✏️ Editar Registro' : '➕ Novo Registro - BANCODEALUNOS'}</h2>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>NOME *</label>
              <input
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                className="form-control"
                required
                placeholder="Nome do aluno"
              />
            </div>
            
            <div className="form-group">
              <label>SÉRIE *</label>
              <input
                type="text"
                name="serie"
                value={formData.serie}
                onChange={handleChange}
                className="form-control"
                required
                placeholder="Série/Ano"
              />
            </div>

            <div className="form-group">
              <label>RA</label>
              <input
                type="text"
                name="ra"
                value={formData.ra}
                onChange={handleChange}
                className="form-control"
                placeholder="Registro do Aluno"
              />
            </div>
            
            <div className="form-group">
              <label>PROFESSOR *</label>
              <input
                type="text"
                name="professor"
                value={formData.professor}
                onChange={handleChange}
                className="form-control"
                required
                placeholder="Nome do professor"
              />
            </div>

            <div className="form-group">
              <label>DISCIPLINA *</label>
              <input
                type="text"
                name="disciplina"
                value={formData.disciplina}
                onChange={handleChange}
                className="form-control"
                required
                placeholder="Disciplina"
              />
            </div>

            <div className="form-group">
              <label>DATA DE RETORNO</label>
              <input
                type="date"
                name="data_retorno"
                value={formData.data_retorno}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="form-group full-width">
              <label>URL DO DOCUMENTO</label>
              <input
                type="url"
                name="url_documento"
                value={formData.url_documento}
                onChange={handleChange}
                className="form-control"
                placeholder="https://link-do-documento.com"
              />
            </div>
            
            <div className="form-group full-width">
              <label>DESCRIÇÃO *</label>
              <textarea
                name="descricao"
                value={formData.descricao}
                onChange={handleChange}
                className="form-control"
                rows="4"
                required
                placeholder="Descrição detalhada"
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {initialData ? 'Atualizar' : 'Registrar'} no Banco
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OccurrenceForm;
