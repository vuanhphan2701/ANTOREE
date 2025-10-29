// hooks/useAuth.js
import { useState, useEffect } from 'react';
import { login as loginApi, register as registerApi } from '../api/authApi';
import { saveAuth, clearAuth, getUser, getToken } from '../utils/storage';

export default function useAuth() {
  // ✅ Khởi tạo từ localStorage
  const [user, setUser] = useState(getUser());
  const [token, setToken] = useState(getToken());

  // ✅ Login
  async function login(data) {
    const res = await loginApi(data);
    if (res.data && res.data.token) {
      saveAuth(res.data.token, res.data.user);
      setUser(res.data.user);
      setToken(res.data.token);
    } else {
      throw new Error('Đăng nhập thành công nhưng không nhận được token.');
    }
  }

  // ✅ Register
  async function register(data) {
    const res = await registerApi(data);
    if (res.data && res.data.token) {
      saveAuth(res.data.token, res.data.user);
      setUser(res.data.user);
      setToken(res.data.token);
    } else {
      throw new Error('Đăng ký thành công nhưng không nhận được token.');
    }
  }

  // ✅ Logout
  function logout() {
    clearAuth();
    setUser(null);
    setToken(null);
  }

  // ✅ Xuất ra để component khác dùng
  return { user, token, login, register, logout };
}
