import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'
import { Users, GraduationCap, UserPlus, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats]   = useState({ users: 0, teachers: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.get('/users'), api.get('/teachers')])
      .then(([u, t]) => setStats({ users: u.data.count, teachers: t.data.count }))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <main className="page-main">
      <div className="page-heading">
        <h1>{greeting}, {user?.first_name}! 👋</h1>
        <p>Here's what's happening in your portal today.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card indigo">
          <div className="stat-icon indigo"><Users size={20} /></div>
          <div className="stat-label">Total Users</div>
          <div className="stat-value">{loading ? '—' : stats.users}</div>
          <div className="stat-sub">Registered accounts</div>
        </div>
        <div className="stat-card violet">
          <div className="stat-icon violet"><GraduationCap size={20} /></div>
          <div className="stat-label">Teachers</div>
          <div className="stat-value">{loading ? '—' : stats.teachers}</div>
          <div className="stat-sub">Active teacher profiles</div>
        </div>
        <div className="stat-card cyan">
          <div className="stat-icon cyan"><TrendingUp size={20} /></div>
          <div className="stat-label">Coverage</div>
          <div className="stat-value">
            {loading ? '—' : stats.users ? `${Math.round((stats.teachers / stats.users) * 100)}%` : '0%'}
          </div>
          <div className="stat-sub">Users with teacher profile</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon green"><UserPlus size={20} /></div>
          <div className="stat-label">Quick Add</div>
          <div className="stat-value" style={{ fontSize: '1rem', paddingTop: '0.4rem' }}>
            <Link to="/teachers/add" className="btn btn-primary btn-sm">+ Add Teacher</Link>
          </div>
          <div className="stat-sub">Create a new teacher record</div>
        </div>
      </div>

      {/* Quick Links */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="stat-icon indigo" style={{ position: 'static', width: '36px', height: '36px' }}>
              <Users size={18} />
            </div>
            <div>
              <div style={{ fontWeight: 700 }}>Auth Users</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>View all registered users</div>
            </div>
          </div>
          <Link to="/users" className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }}>
            View Table →
          </Link>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="stat-icon violet" style={{ position: 'static', width: '36px', height: '36px' }}>
              <GraduationCap size={18} />
            </div>
            <div>
              <div style={{ fontWeight: 700 }}>Teachers</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Full teacher profiles with JOIN</div>
            </div>
          </div>
          <Link to="/teachers" className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }}>
            View Table →
          </Link>
        </div>
      </div>
    </main>
  )
}
