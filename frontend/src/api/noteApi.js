import api from './axios';

export const getNotes = (params) => api.get('/notes', { params });
export const createNote = (data) => api.post('/notes', data);
export const updateNote = (id, data) => api.put(`/notes/${id}`, data);
export const deleteNote = (id) => api.delete(`/notes/${id}`);
export const shareNote = (id) => api.post(`/notes/${id}/share`);
export const getPublicNote = (token) => api.get(`/notes/public/${token}`);
