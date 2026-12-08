import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  timeout: 10000
});

export function definirToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export function registrarSessaoExpirada(onExpirar) {
  const interceptor = api.interceptors.response.use(
    resposta => resposta,
    erro => {
      const tokenEnviado = erro.config?.headers?.Authorization;
      const tokenAtual = api.defaults.headers.common.Authorization;

      if (
        erro.response?.status === 401 &&
        tokenEnviado &&
        tokenEnviado === tokenAtual
      ) {
        onExpirar();
      }

      return Promise.reject(erro);
    }
  );

  return () => api.interceptors.response.eject(interceptor);
}

export default api;
