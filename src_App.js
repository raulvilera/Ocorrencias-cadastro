import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import OccurrenceList from './components/OccurrenceList';
import OccurrenceForm from './components/OccurrenceForm';
import { occurrenceAPI } from './services/api';
import './App.css';

function App() {
  const [occurrences, setOccurrences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingOccurrence, setEditingOccurrence] = useState(null);

  useEffect(() => {
    fetchOccurrences();
  }, []);

  const fetchOccurrences = async () => {
    try {
      setLoading(true);
      const data = await occurrenceAPI.getOccurrences();
      setOccurrences(data.occurrences || data);
    } catch (error) {
      console.error('Erro ao carregar ocorrências:', error);
      alert('Erro ao carregar ocorrências. Verifique o console para mais detalhes.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOccurrence = async (occurrenceData) => {
    try {
      const result = await occurrenceAPI.createOccurrence(occurrenceData);
      if (result.success) {
        alert('Ocorrência criada com sucesso!');
        setShowForm(false);
        fetchOccurrences();
      } else {
        alert('Erro ao criar ocorrência: ' + result.message);
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao criar ocorrência. Verifique o console.');
    }
  };

  const handleUpdateOccurrence = async (id, updateData) => {
    try {
      const result = await occurrenceAPI.updateOccurrence(id, updateData);
      if (result.success) {
        alert('Ocorrência atualizada com sucesso!');
        setEditingOccurrence(null);
        fetchOccurrences();
      } else {
        alert('Erro ao atualizar ocorrência: ' + result.message);
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao atualizar ocorrência.');
    }
  };

  const handleDeleteOccurrence = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta ocorrência?')) {
      try {
        const result = await occurrenceAPI.deleteOccurrence(id);
        if (result.success) {
          alert('Ocorrência excluída com sucesso!');
          fetchOccurrences();
        } else {
          alert('Erro ao excluir ocorrência: ' + result.message);
        }
      } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao excluir ocorrência.');
      }
    }
  };

  return (
    <div className="App">
      <Header />
      
      <div className="container">
        <button 
          className="btn btn-primary"
          onClick={() => {
            setEditingOccurrence(null);
            setShowForm(true);
          }}
          style={{ marginBottom: '20px' }}
        >
          + Nova Ocorrência
        </button>

        <Dashboard occurrences={occurrences} />
        
        {showForm && (
          <OccurrenceForm
            initialData={editingOccurrence}
            onSubmit={editingOccurrence ? 
              (data) => handleUpdateOccurrence(editingOccurrence.id, data) : 
              handleCreateOccurrence
            }
            onCancel={() => {
              setShowForm(false);
              setEditingOccurrence(null);
            }}
          />
        )}

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : (
          <OccurrenceList
            occurrences={occurrences}
            onEdit={(occurrence) => {
              setEditingOccurrence(occurrence);
              setShowForm(true);
            }}
            onDelete={handleDeleteOccurrence}
          />
        )}
      </div>
    </div>
  );
}

export default App;