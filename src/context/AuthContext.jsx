import React, { useContext, createContext, useState, useEffect } from 'react'
import api from '../api/axiosConfig'


const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [ user, setUser ] = useState(null);
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState(null);

    // Check if the user is already logged in (on app load)
    useEffect(() => {
        const checkAuthStatus = async () => {
            const token = localStorage.getItem('stoken');

            if (token) {
                try {
                    // Verify token with backend
                    const response = await api.get('accounts/');
                    setUser(response.data);
                } catch (err) {
                    // Token is invalid or expired
                    localStorage.removeItem('stoken');
                    setUser(null);
                }
            }

            setLoading(false);
        };

        checkAuthStatus();
    }, []);

    // Login function
    const login = async (email, password) => {
        setError(null);
        try {
            const response = await api.post('/accounts/login', { email, password });
            const { token, user } = response.data;

            // Save token to localStorage
            localStorage.setItem('stoken', token);

            // Set user in state
            setUser(user);

            return { success: true };
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
            return { success: false, error:err.response?.data?.message };
        }
    };

    // Register function
    const register = async (userData) => {
        setError(null);
        try {
            const response = await api.post('/auth/register', userData);
            const { token, user } = response.data;

            localStorage.setItem('stoken', token);
            setUser(user);

            return { success: true };
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
            return { success: false, error: err.response?.data?.message };
        }
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem('stoken');
        setUser(null);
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
        isAuthenticated: !!user, // Boolean: true if user exists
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
