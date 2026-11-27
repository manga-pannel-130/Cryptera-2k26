import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function NavBar() {
  const auth = useAuth();
  const navigate = useNavigate();

  return (
    <header className="bg-white shadow">
      <div className="max-w-4xl mx-auto py-4 px-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">
          Cryptera
        </Link>
        <nav className="flex items-center space-x-4">
          <Link to="/" className="text-sm text-gray-700">
            Events
          </Link>
          {auth.token ? (
            <>
              <span className="text-sm text-gray-600">{auth.userEmail}</span>
              <button
                className="text-sm text-red-600"
                onClick={() => {
                  auth.logout();
                  navigate('/');
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-blue-600">
                Login
              </Link>
              <Link to="/register" className="text-sm text-green-600">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
