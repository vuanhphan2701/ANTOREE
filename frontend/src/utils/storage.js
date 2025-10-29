// utils/storage.js

// Lưu token và user vào localStorage
export function saveAuth(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

// Xoá token và user
export function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

// Lấy lại token
export function getToken() {
  return localStorage.getItem('token');
}

// Lấy lại user
export function getUser() {
  return JSON.parse(localStorage.getItem('user') || 'null');
}
