import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { GraduationCap, ArrowLeft, Save } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

export default function AddTeacher() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    // auth_user fields
    email: '', first_name: '', last_name: '', password: '', phone: '',
    // teacher fields
    university_name: '', gender: '', year_joined: '', subject: '', qualification: '', bio: '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/teachers', form)
      toast.success('Teacher created successfully!')
      navigate('/teachers')
    } catch (err) {
      const errors = err.response?.data?.messages
      if (errors && typeof errors === 'object') {
        Object.values(errors).forEach((m) => toast.error(m))
      } else {
        toast.error(err.response?.data?.message || 'Failed to create teacher')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page-main">
      <div className="page-heading" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1>Add Teacher</h1>
          <p>Creates records in both <code>auth_user</code> and <code>teachers</code> tables atomically</p>
        </div>
        <Link to="/teachers" className="btn btn-ghost btn-sm">
          <ArrowLeft size={14} /> Back
        </Link>
      </div>

      <form onSubmit={handleSubmit}>
        {/* ---- Section 1: User Info ---- */}
        <div className="card" style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              👤
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>User Account</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Saved to auth_user table</div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">First Name *</label>
              <input id="add_first_name" name="first_name" type="text" className="form-input"
                placeholder="John" value={form.first_name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name *</label>
              <input id="add_last_name" name="last_name" type="text" className="form-input"
                placeholder="Doe" value={form.last_name} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input id="add_email" name="email" type="email" className="form-input"
                placeholder="teacher@university.edu" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input id="add_phone" name="phone" type="tel" className="form-input"
                placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group" style={{ maxWidth: '50%' }}>
            <label className="form-label">Password *</label>
            <input id="add_password" name="password" type="password" className="form-input"
              placeholder="Min. 6 characters" value={form.password} onChange={handleChange} required minLength={6} />
          </div>
        </div>

        {/* ---- Section 2: Teacher Info ---- */}
        <div className="card" style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'rgba(139,92,246,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              🎓
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Teacher Profile</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Saved to teachers table with FK</div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">University Name *</label>
            <input id="add_university" name="university_name" type="text" className="form-input"
              placeholder="e.g. Indian Institute of Technology" value={form.university_name} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Gender *</label>
              <select id="add_gender" name="gender" className="form-input" value={form.gender} onChange={handleChange} required>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Year Joined *</label>
              <input id="add_year" name="year_joined" type="number" className="form-input"
                placeholder="e.g. 2020" min="1900" max={CURRENT_YEAR}
                value={form.year_joined} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input id="add_subject" name="subject" type="text" className="form-input"
                placeholder="e.g. Mathematics" value={form.subject} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Qualification</label>
              <input id="add_qualification" name="qualification" type="text" className="form-input"
                placeholder="e.g. Ph.D Computer Science" value={form.qualification} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea id="add_bio" name="bio" className="form-input" rows={3}
              placeholder="Brief description about the teacher..."
              value={form.bio} onChange={handleChange}
              style={{ resize: 'vertical', minHeight: '80px' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button id="add-teacher-submit" type="submit" className="btn btn-primary" disabled={loading}>
            <Save size={16} />
            {loading ? 'Creating…' : 'Create Teacher'}
          </button>
          <Link to="/teachers" className="btn btn-ghost">Cancel</Link>
        </div>
      </form>
    </main>
  )
}
