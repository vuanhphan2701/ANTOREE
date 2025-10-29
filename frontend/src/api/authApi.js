import api from './axios';

export const login = (data) => api.post('/authenticate/login/', data);
export const register = (data) => api.post('/authenticate/register/', data);
