import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8800',
  headers: {
    'Content-Type': 'application/json',
  },
});

function getErrorMessage(error, fallbackMessage) {
  return error?.response?.data?.mensagem || error?.response?.data?.message || fallbackMessage;
}

async function request(endpoint, options = {}, fallbackMessage = 'Nao foi possivel concluir a requisicao.') {
  try {
    const response = await api({
      url: endpoint,
      ...options,
    });

    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, fallbackMessage));
  }
}

async function tryEndpoints(requests, fallbackMessage) {
  let lastError = null;

  for (const runRequest of requests) {
    try {
      return await runRequest();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error(fallbackMessage);
}

export function listJogos() {
  return request('/listarJogos', {}, 'Nao foi possivel carregar os jogos.');
}

export async function getJogoById(id) {
  try {
    const data = await tryEndpoints(
      [
        () => request(`/getJogoId/${id}`),
        () => request(`/getJogoId?id=${id}`),
      ],
      'Nao foi possivel carregar o jogo.'
    );

    if (Array.isArray(data)) {
      return data[0] || null;
    }

    return data;
  } catch (_) {
    const jogos = await listJogos();
    return jogos.find((jogo) => String(jogo.id) === String(id)) || null;
  }
}

export function createJogo(payload) {
  return tryEndpoints(
    [
      () =>
        request('/addJogo', {
          method: 'POST',
          data: payload,
        }, 'Nao foi possivel cadastrar o jogo.'),
      () =>
        request('/jogos', {
          method: 'POST',
          data: payload,
        }, 'Nao foi possivel cadastrar o jogo.'),
    ],
    'Nao foi possivel cadastrar o jogo.'
  );
}

export function updateJogo(id, payload) {
  return tryEndpoints(
    [
      () =>
        request(`/atualizarJogo/${id}`, {
          method: 'PUT',
          data: payload,
        }, 'Nao foi possivel atualizar o jogo.'),
      () =>
        request(`/jogos/${id}`, {
          method: 'PUT',
          data: payload,
        }, 'Nao foi possivel atualizar o jogo.'),
    ],
    'Nao foi possivel atualizar o jogo.'
  );
}

export function deleteJogo(id) {
  return tryEndpoints(
    [
      () =>
        request(`/retirarJogo/${id}`, {
          method: 'DELETE',
        }, 'Nao foi possivel excluir o jogo.'),
      () =>
        request(`/jogos/${id}`, {
          method: 'DELETE',
        }, 'Nao foi possivel excluir o jogo.'),
    ],
    'Nao foi possivel excluir o jogo.'
  );
}
