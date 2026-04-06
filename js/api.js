const URL = "http://localhost:3000";

export const api = {
  async get(rota) {
    return (await fetch(`${URL}/${rota}`)).json();
  },

  async post(rota, dados) {
    return fetch(`${URL}/${rota}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });
  },

  async put(rota, id, dados) {
    return fetch(`${URL}/${rota}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });
  },

  async patch(rota, id, dados) {
    return fetch(`${URL}/${rota}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });
  },

  async delete(rota, id) {
    return fetch(`${URL}/${rota}/${id}`, {
      method: 'DELETE'
    });
  }
};