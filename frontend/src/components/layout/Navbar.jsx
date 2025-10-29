import { Link, useNavigate } from 'react-router-dom';
import { clearAuth } from '../../utils/storage';

export default function Navbar() {
  const nav = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  function logout() {
    clearAuth();
    nav('/login');
  }

  return (
    <nav className="bg-gray-100 px-6 py-3 flex justify-between items-center shadow-sm">
      <div className="flex gap-4 text-sm font-medium">
        <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
        {user && <Link to="/notes" className="text-gray-700 hover:text-blue-600">Notes</Link>}
      </div>
      <div className="flex items-center gap-3">
        {user ? (
          <>
            <span className="text-gray-700 font-semibold">{user.username || user.email}</span>
            <button
              onClick={logout}
              className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
            <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
