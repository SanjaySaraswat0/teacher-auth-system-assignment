import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BookOpen, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', password: '', phone: '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await register(form)
    if (res.success) navigate('/dashboard')
  }

  return (
    <div className="auth-bg">
      <div className="auth-card" style={{ maxWidth: '480px' }}>
        <div className="auth-logo">
          <div className="auth-logo-icon"><BookOpen size={22} color="#fff" /></div>
          <div className="auth-logo-text">Teacher<span>Portal</span></div>
        </div>

        <h1 className="auth-title">Create an account ✨</h1>
        <p className="auth-subtitle">Join the portal in just a few seconds</p>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">First Name</label>
              <input id="first_name" name="first_name" type="text" className="form-input"
                placeholder="John" value={form.first_name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input id="last_name" name="last_name" type="text" className="form-input"
                placeholder="Doe" value={form.last_name} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input id="email" name="email" type="email" className="form-input"
              placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Phone (optional)</label>
            <input id="phone" name="phone" type="tel" className="form-input"
              placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input id="password" name="password" type="password" className="form-input"
              placeholder="Min. 6 characters" value={form.password} onChange={handleChange} required minLength={6} />
          </div>

          <button id="register-btn" type="submit" className="btn btn-primary btn-full"
            disabled={loading} style={{ marginTop: '0.5rem' }}>
            {loading ? 'Creating account…' : <>Create Account <ArrowRight size={16} /></>}
          </button>
        </form>

        <div className="auth-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  )
}
