export interface Contato {
  id: string | number;
  name: string;
  email: string;
  phone?: string;
}

// GET - Busca contatos da API externa
export const getContatosDaAPI = async (): Promise<Contato[]> => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('Erro ao buscar dados da API');
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

// POST - Simula a criação na API externa
export const adicionarContatoNaAPI = async (nome: string, email: string, telefone: string) => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'POST',
      body: JSON.stringify({ name: nome, email: email, phone: telefone }),
      headers: { 'Content-type': 'application/json; charset=UTF-8' },
    });
    return await response.json();
  } catch (error) {
    console.error("Erro ao simular POST na API:", error);
    return null;
  }
};

// PUT - Simula a edição na API externa
export const editarContatoNaAPI = async (id: number, nome: string, email: string) => {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ id: id, name: nome, email: email }),
      headers: { 'Content-type': 'application/json; charset=UTF-8' },
    });
    return await response.json();
  } catch (error) {
    console.error("Erro ao simular PUT na API:", error);
    return null;
  }
};