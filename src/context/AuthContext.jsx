// context/AuthContext.jsx

import { useContext, createContext, useState, useEffect } from 'react';
import { usePageVisibility } from '../hooks/userVisbility';
import api from '../api/axiosConfig';


const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [ user, setUser ] = useState(null);
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState(null);
    const [ isAppLocked, setIsAppLocked ] = useState(false);

    const isVisible = usePageVisibility();

    // Check if the user is already logged in (on app load)
    useEffect(() => {
        const checkAuthStatus = async () => {
            const token = localStorage.getItem('stoken');
            const storedUser = localStorage.getItem('user');
            if (token && storedUser) {
                setUser(JSON.parse(storedUser));
                setIsAppLocked(true);
                lockApp();
            }

            setLoading(false);
        };

        checkAuthStatus();
    }, []);

    useEffect(() => {
        if (document.hidden && user && !isAppLocked) {
            setIsAppLocked(true);
            lockApp();
        }
    }, [isVisible, user, isAppLocked]);

    // Login function
    const login = async (identifier, account_pin) => {
        setError(null);
        try {
            const response = await api.post('/login/', { identifier, account_pin });
            const { access, refresh } = response.data;

            // Save token to localStorage
            localStorage.setItem('stoken', access);
            localStorage.setItem('refresh_token', refresh);

            const userResponse = await api.get('/me/', {
                headers: { Authorization: `Bearer ${access}` }
            });
            localStorage.setItem('user', JSON.stringify(userResponse.data));
            setUser(userResponse.data);

            return { success: true };
        } catch (err) {
            const errorMessage = err.response?.data?.error || 'Login failed';
            setError(errorMessage);
            return { success: false, error: errorMessage };
        }
    };

    // Register function
    const register = async (userData) => {
        setError(null);
        try {
            const response = await api.post('/signup/', userData);
            const { message } = response.data;

            return { success: true, message };
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
            return { success: false, error: err.response?.data?.message };
        }
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem('stoken');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        setUser(null);
    };

    const lockApp = async () => {
        try {
            await api.post('/accounts/lock/', {
                refresh_token: localStorage.getItem('refresh_token')
            });

            // localStorage.removeItem('stoken');
            localStorage.removeItem('refresh_token');
            setIsAppLocked(true)
        } catch (err) {
            console.error("Lock failed", err);
            setIsAppLocked(true);
        }
    }

    const unlockApp = async (account_pin) => {
        try {
            const response = await api.post('/login/', { 
                identifier: user.email,
                account_pin 
            });
            
            if (response.status === 200) {
                localStorage.setItem('stoken', response.data.access);
                localStorage.setItem('refresh_token', response.data.refresh);
                setIsAppLocked(false);
                return { success: true };
            }
        } catch (err) {
            return { success: false, error: "Invalid PIN" };
        }
    };

    // Update user function
    const updateUser = (updatedUserData) => {
        setUser(prevUser => ({ ...prevUser, ...updatedUserData }));
    };

    // Value that will be provided to consumers
    const value = {
        user,
        loading,
        error,
        login,
        register,
        logout,
        updateUser,
        isAuthenticated: !!user,
        isAppLocked,
        unlockApp,
    };
   
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

// Custom hook to use the auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext
