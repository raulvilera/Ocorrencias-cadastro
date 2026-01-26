const API_URL = 'https://script.google.com/macros/s/AKfycbwRngxphGcqlyMCf25VAgqlVOkVJIVH5rSFLinI8oVYB-l1HZzXoaFQjyspPDzESbuB/exec';

export const occurrenceAPI = {
  async getOccurrences() {
    try {
      // Adiciona timestamp para evitar cache
      const url = `${API_URL}?action=getOccurrences&t=${Date.now()}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const text = await response.text();
      try {
        return JSON.parse(text);
      } catch (e) {
        console.log('Resposta da API (texto):', text);
        return { occurrences: [], success: false, message: 'Resposta inválida da API' };
      }
    } catch (error) {
      console.error('Erro na requisição:', error);
      return { occurrences: [], success: false, message: error.message };
    }
  },

  async createOccurrence(occurrenceData) {
    try {
      const formData = new FormData();
      formData.append('action', 'createOccurrence');
      Object.keys(occurrenceData).forEach(key => {
        formData.append(key, occurrenceData[key]);
      });

      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
      });

      return { success: true, message: 'Ocorrência criada com sucesso!' };
    } catch (error) {
      console.error('Erro:', error);
      return { success: false, message: error.message };
    }
  },

  async updateOccurrence(id, updateData) {
    try {
      const formData = new FormData();
      formData.append('action', 'updateOccurrence');
      formData.append('id', id);
      Object.keys(updateData).forEach(key => {
        formData.append(key, updateData[key]);
      });

      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
      });

      return { success: true, message: 'Ocorrência atualizada com sucesso!' };
    } catch (error) {
      console.error('Erro:', error);
      return { success: false, message: error.message };
    }
  },

  async deleteOccurrence(id) {
    try {
      const formData = new FormData();
      formData.append('action', 'deleteOccurrence');
      formData.append('id', id);

      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
      });

      return { success: true, message: 'Ocorrência excluída com sucesso!' };
    } catch (error) {
      console.error('Erro:', error);
      return { success: false, message: error.message };
    }
  }
};
