import { useEffect, useRef, useState } from 'react';
import { Link, replace, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

import LoadingOverlay from '../ui/LoadingOverlay'
import styles from '../styles/LoginPage.module.css';
import { useTitle } from '../hooks/title';

const EyeOpen = () => (
	<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
		<path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
		<path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
	</svg>
)

const EyeOff = () => (
	<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
		<path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
	</svg>
)

function LoginPage() {
	const navigate = useNavigate();
	const location = useLocation();

	const [identifier, setIdentifier] = useState("");
	const [pin, setPin] = useState("");
	const [error, setError] = useState("");
	const [showPin, setShowPin] = useState(false);
	const [loading, setLoading] = useState(false);

	const submitBtnRef = useRef(null);
	const inputRef = useRef(null);
	const pinInputRef = useRef(null);

	const { login } = useAuth()

	useTitle("Login")
	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("")

		// Basic Validation
		if (!identifier || !pin) {
			setError("Please fill in all fields.")
			return;
		}

		setLoading(true)

		try {
			const response = await login(identifier, pin)

			if (response.success) {
				const destination = location.state?.from?.pathname || '/dashboard';
				navigate(destination, { replace: true });
			} else {
				setError(response.error || "Invalid email/phone or password. Please try again.")
			}
		} catch (err) {
			setError(err.message || "Something went wrong.")
		} finally {
			setLoading(false)
		}
	}
	useEffect(() => {
		const input = inputRef.current;
		const pin = pinInputRef.current;

		if (!input || !pin) return;

		const handleKeyPress = (event) => {
			if (event.key === "Enter") {
				submitBtnRef.current?.click();
			}
		}
		input.addEventListener('keydown', handleKeyPress);
		pin.addEventListener('keydown', handleKeyPress);

		return () => {
			input.removeEventListener('keydown', handleKeyPress);
			pin.removeEventListener('keydown', handleKeyPress);
		};
	}, []);

	useEffect(() => {
		if (error) {
			const timer = setTimeout(() => setError(""), 5000);
			return () => clearTimeout(timer);
		}
	}, [error]);
	return (
		<>
			{loading && (
				<LoadingOverlay />
			)}
			<div className={styles.backDrop}></div>
			<div className={styles.body}>
				<div className={styles.container}>
					<div>
						<h2>Gordon's <span>Ledger</span></h2>
						<p className={styles.subtitle}>Manage your account with ease.</p>
					</div>
					{error && (<p className={styles.errorField}>{error}</p>)}
					<form onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }}>
						<div className={styles.inputGroup}>
							<label>Email/Phone</label>
							<input ref={inputRef} type="text" value={identifier} onChange={(e) => setIdentifier(e.target.value)} autoFocus autoComplete="off" placeholder='Enter your email/phone...' />
						</div>
						<div className={styles.inputGroup}>
							<label>Pin</label>
							<div>
								<input ref={pinInputRef} inputMode="numeric" maxLength={6} type={showPin ? "text" : "password"} value={pin} onChange={(e) => setPin(e.target.value)} autoComplete="off" placeholder='Enter your account pin...' />
								<button type="button" onClick={() => setShowPin(!showPin)}>{showPin ? <EyeOff /> : <EyeOpen />}</button>
							</div>
						</div>
						<button type="button" ref={submitBtnRef} onClick={handleSubmit} disabled={loading} style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}>{loading ? "Logging In..." : "Log In"}</button>
					</form>
					<p>Don't have an account? <Link to='/register' className={styles.register}>Register</Link></p>
				</div>
			</div>
			{/* <ThemeToggle/> */}
		</>
	)
}

export default LoginPage