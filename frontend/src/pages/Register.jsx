import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await register(form);
      alert('🎉 Đăng ký thành công!');   
      nav('/dashboard');                
    } catch (error) {
      alert('Đăng ký thất bại: ' + (error.response?.data?.error?.message || error.message || 'Vui lòng thử lại!'));
      console.error(error);
    }
   
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Đăng ký</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Tên người dùng"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={e => setForm({ ...form, username: e.target.value })}
          />
          <input
            placeholder="Email"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Mật khẩu"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-md transition"
          >
            Đăng ký
          </button>
        </form>
      </div>
    </div>
  );
}
