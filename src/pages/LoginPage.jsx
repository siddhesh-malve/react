import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import surgicalImg from '../assets/Surgical setting with an automated CPR machine 1.png'
import maxLogo from '../assets/Max-Healthcare-logo_logoshape 1 (2).png'
import googleLogo from '../assets/Google-logo.png'

const CORRECT_EMAIL = 'admin@gmail.com'
const CORRECT_PASSWORD = '123456'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({ email: '', password: '' })

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = { email: '', password: '' }

    if (!email) {
      newErrors.email = 'Email is required'
      return setErrors(newErrors)
    }
    if (!email.includes('@')) {
      newErrors.email = 'Enter valid email'
      return setErrors(newErrors)
    }
    if (!password) {
      newErrors.password = 'Password is required'
      return setErrors(newErrors)
    }
    if (password.length < 6) {
      newErrors.password = 'Minimum 6 characters required'
      return setErrors(newErrors)
    }
    if (email === CORRECT_EMAIL && password === CORRECT_PASSWORD) {
      navigate('/clinic-setup')
    } else {
      newErrors.password = 'Invalid credentials'
      setErrors(newErrors)
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh' }}>

      {/* Left Panel */}
      <div style={{
        width: '40%',
        background: '#F1F5F6',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        position: 'sticky',
        top: 0,
      }}>
        <img src={surgicalImg} alt="Illustration" style={{ maxWidth: '80%', marginBottom: '32px' }} />
        <h2 style={{ color: '#121212', fontSize: '20px', fontWeight: '600', marginBottom: '8px', textAlign: 'center' }}>
          Manage Your Healthcare Seamlessly
        </h2>
        <p style={{ color: '#757575', textAlign: 'center', fontSize: '14px' }}>
          Track patients, manage clinics, and improve care.
        </p>
      </div>

      {/* Right Panel */}
      <div style={{
        width: '60%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflowY: 'auto',
        height: '100vh',
        padding: '40px',
      }}>
        <div style={{ width: '100%', maxWidth: '420px' }}>

          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <img src={maxLogo} alt="Max Healthcare Logo" />
          </div>

          <h2 style={{ color: '#121212', fontSize: '22px', fontWeight: '700', textAlign: 'center', marginBottom: '6px' }}>
            Create your account
          </h2>
          <p style={{ color: '#757575', fontSize: '14px', textAlign: 'center', marginBottom: '32px' }}>
            Enter your details to get started
          </p>

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>
                Email <span style={{ color: 'red' }}>*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your Email"
                style={inputStyle}
              />
              {errors.email && <small style={errorStyle}>{errors.email}</small>}
            </div>

            {/* Password */}
            <div style={{ marginBottom: '8px' }}>
              <label style={labelStyle}>
                Password <span style={{ color: 'red' }}>*</span>
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter strong Password"
                style={inputStyle}
              />
              {errors.password && <small style={errorStyle}>{errors.password}</small>}
            </div>

            {/* Forgot */}
            <div style={{ textAlign: 'right', marginBottom: '20px' }}>
              <a href="#" style={{ color: '#145498', fontSize: '13px', textDecoration: 'none' }}>
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button type="submit" style={primaryBtnStyle}>
              Create Account
            </button>

            {/* Divider */}
            <div style={{ textAlign: 'center', color: '#757575', fontSize: '13px', margin: '16px 0', position: 'relative' }}>
              OR
            </div>

            {/* Google */}
            <button type="button" style={googleBtnStyle}>
              <img src={googleLogo} alt="Google" style={{ height: '20px' }} />
              Signup with Google
            </button>

            {/* Terms */}
            <p style={{ fontSize: '12px', color: '#757575', textAlign: 'center', marginTop: '24px' }}>
              By continuing, you agree to{' '}
              <a href="#" style={{ color: '#145498', textDecoration: 'none' }}>Terms & Conditions</a>
              {' '}and{' '}
              <a href="#" style={{ color: '#145498', textDecoration: 'none' }}>Privacy Policy</a>
            </p>

          </form>
        </div>
      </div>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  fontSize: '14px',
  fontWeight: '500',
  color: '#121212',
  marginBottom: '6px',
}

const inputStyle = {
  width: '100%',
  padding: '10px 14px',
  border: '1px solid #d0d5dd',
  borderRadius: '8px',
  fontSize: '14px',
  color: '#121212',
  outline: 'none',
  background: '#fff',
  boxSizing: 'border-box',
}

const errorStyle = {
  color: 'red',
  fontSize: '12px',
  marginTop: '4px',
  display: 'block',
}

const primaryBtnStyle = {
  width: '100%',
  padding: '11px',
  background: '#145498',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  fontSize: '15px',
  fontWeight: '600',
  cursor: 'pointer',
}

const googleBtnStyle = {
  width: '100%',
  padding: '10px',
  background: '#fff',
  border: '1px solid #d0d5dd',
  borderRadius: '8px',
  fontSize: '14px',
  fontWeight: '500',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  color: '#121212',
}
