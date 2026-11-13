import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from '../assets/logo.svg'
import styles from '../styles/LoginPage.module.css'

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
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("")

        // Basic Validation
        if (!email || !password) {
            setError("Please fill in all fields.")
            return
        }

        setLoading(true)

        try {
            const response = await fetch(`https://localhost:8000/api/users?email=${email}&password=${password}`)
            const users = await response.json()

            if (users.length > 0) {
                login(users[0])
                navigate("/dashboard")
            } else {
                setError("Invalid email or password. Please try again.")
            }
        } catch (err) {
            setError("Cannot connect to server. Make sure the server is running.")
        } finally {
            setLoading(false)
        }
    }
  return (
    <div className={styles.body}>
        <div className={styles.container}>
            <img src={Logo} alt="" />
            <p className={styles.errorField}>{error}</p>
            <form onSubmit={handleSubmit}>
                <div className={styles.inputGroup}>
                    <label>Email</label>
                    <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className={styles.inputGroup}>
                    <label>Password</label>
                    <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff /> : <EyeOpen />}</button>
                </div>
                <button type="submit" disabled={loading} style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}>Log In</button>
            </form>
            <p>Don't have an account? <Link to='/register' style={{ color: "#248fe7" }}>Register</Link></p>
        </div>
    </div>
  )
}

export default LoginPage