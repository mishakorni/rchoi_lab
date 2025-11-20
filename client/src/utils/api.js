import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Сервер вернул ошибку
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Запрос был отправлен, но ответа не получено
      return Promise.reject({
        message: 'Не удалось связаться с сервером. Проверьте подключение к интернету.',
      });
    } else {
      // Произошла ошибка при настройке запроса
      return Promise.reject({
        message: 'Произошла непредвиденная ошибка. Попробуйте позже.',
      });
    }
  }
);

export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/login', credentials);
    return response.data;
  },

  checkUsername: async (username) => {
    const response = await api.get(`/check-username?username=${username}`);
    return response.data;
  },
};

export default api;
