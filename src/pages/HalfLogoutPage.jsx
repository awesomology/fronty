import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/HalfLogoutPage.module.css';
import { replace, useNavigate } from 'react-router-dom';
import { title } from '../hooks/title';

function HalfLogoutPage({ from }) {
  const { user, unlockApp, logout } = useAuth();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  title("Welcome back!🔒 | Function")
  const handleUnlock = async (e) => {
    e.preventDefault();
    setError("");
    if (!pin) return setError("Please enter your pin.");
    setLoading(true);
    const result = await unlockApp(pin);
    if (!result.success) {
      setError(result.error);
    } else {
      const destination = from || '/login';
      navigate(destination, { replace: true });
    }

    setLoading(false)
  }

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="p-8 rounded shadow-lg text-center">
        <h1>Welcome back, {user?.first_name}!</h1>
        <p>Enter your Account PIN to unlock</p>
        
        <form onSubmit={handleUnlock}>
          <input 
            type="password" 
            value={pin} 
            onChange={(e) => setPin(e.target.value)} 
            placeholder="Account PIN"
            maxLength={6}
            autoFocus
          />
          {error && <p className="text-red-500">{error}</p>}
          <button type="submit" disabled={loading}>{loading ? "Unlocking" : "Unlock"}</button>
        </form>

        <button onClick={logout} className="mt-4 text-sm">
          Not {user?.first_name}? Switch account
        </button>
      </div>
    </div>
  )
}

export default HalfLogoutPage