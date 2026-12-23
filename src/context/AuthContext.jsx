// context/AuthContext.jsx

import { useContext, createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePageVisibility } from '../hooks/userVisbility';
import api from '../api/axiosConfig';

const AuthContext = createContext();

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [isAppLocked, setIsAppLocked] = useState(false);
	const [isCriticalFlow, setIsCriticalFlow] = useState(false);
	const navigate = useNavigate()

	const isVisible = usePageVisibility();

	// Check if the user is already logged in (on app load)
	useEffect(() => {
		const checkAuthStatus = async () => {
			const token = localStorage.getItem('stoken');
			const storedUser = localStorage.getItem('user');

			if (token && storedUser) {
				setUser(JSON.parse(storedUser));
				setIsAppLocked(true);
				localStorage.setItem('isAppLocked?', !!isAppLocked);

				try {
					const response = await api.get('/me/');
					setUser(response.data);
					localStorage.setItem('user', JSON.stringify(response.data));
				} catch (error) {
					if (error.response?.status === 401) {
						localStorage.removeItem('stoken');
						localStorage.removeItem('user');
						setUser(null);
					}
				}
			}

			setLoading(false);
		};

		checkAuthStatus();
	}, []);

	useEffect(() => {
	    if (document.hidden && user && !isAppLocked && !isCriticalFlow) {
	        setIsAppLocked(true);
	        localStorage.setItem('isAppLocked?', isAppLocked);
	        lockApp();
	    }
	}, [isVisible, user, isAppLocked, isCriticalFlow]);

	/**
	 * Authenticates a user with their identifier and PIN.
	 * 
	 * @async
	 * @param {string} identifier - Email or phone number
	 * @param {string} accountPin - 6-digit account PIN
	 * @returns {Promise<{success: boolean, error?: string}>}
	 * 
	 * @example
	 * const result = await login("charles@example.com", "123456");
	 * if (result.success) navigate("/dashboard");
	 * 
	 * @throws {Error} When the network fails or the server returns a 500.
	 */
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
			setIsAppLocked(false);
			localStorage.setItem('isAppLocked?', isAppLocked);

			return { success: true };
		} catch (err) {
			const serverError = err.response?.data?.error;

			// Map internal messages to user-friendly messages
			let userMessage = 'Login failed. Please try again.';
			if (serverError?.includes('not found')) userMessage = 'No account with that email or phone.';
			else if (serverError?.includes('Invalid PIN')) userMessage = 'Incorrect PIN.';
			else if (serverError?.includes('locked')) userMessage = serverError;
			else if (serverError) userMessage = serverError;

			setError(userMessage);
			return { success: false, error: userMessage };
		}
	};

	// Register function
	const register = async (userData) => {
		setError(null);
		try {
			const response = await api.post('/signup/', userData);
			const { message } = response.data;
			setIsAppLocked(false);
			localStorage.setItem('isAppLocked?', isAppLocked);

			return { success: true, message };
		} catch (err) {
			const serverError = err.response?.data?.error;

			let userMessage = 'Registration failed';
			if (serverError?.includes('brevo')) userMessage = "Make sure you are properly connected to the internet.";
			else if (serverError?.includes("['Phone number")) userMessage = "Phone number must be 11 digits, starting with 0 (or +234)."
			else if (serverError) userMessage = serverError;
			setError(userMessage);
			return { success: false, error: userMessage };
		}
	};

	// Logout function
	const logout = () => {
		localStorage.removeItem('stoken');
		localStorage.removeItem('refresh_token');
		localStorage.removeItem('user');
		setUser(null);
		setIsAppLocked(false);
		localStorage.setItem('isAppLocked?', isAppLocked);
		navigate('/')
	};

	const lockApp = async () => {
		try {
			await api.post('/lock/', {
				refresh_token: localStorage.getItem('refresh_token')
			});

			localStorage.removeItem('stoken');
			localStorage.removeItem('refresh_token');
			setIsAppLocked(true)
			localStorage.setItem('isAppLocked?', isAppLocked);
		} catch (err) {
			console.error("Lock failed", err);
			setIsAppLocked(true);
			localStorage.setItem('isAppLocked?', isAppLocked);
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
				localStorage.setItem('isAppLocked?', isAppLocked);
				return { success: true };
			}
		} catch (err) {
			return { success: false, error: err.response?.data?.error || err.response?.data?.detail };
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
		isCriticalFlow,
		setIsCriticalFlow,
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
