import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { GraduationCap, Search, Plus, Trash2, Eye } from 'lucide-react'

function TeacherDetailModal({ teacher, onClose }) {
  if (!teacher) return null
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">Teacher Profile</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.3rem', fontWeight: 700, color: '#fff', flexShrink: 0
          }}>
            {teacher.first_name?.[0]}{teacher.last_name?.[0]}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{teacher.first_name} {teacher.last_name}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{teacher.email}</div>
          </div>
        </div>
        {[
          ['University', teacher.university_name],
          ['Gender', teacher.gender],
          ['Year Joined', teacher.year_joined],
          ['Subject', teacher.subject],
          ['Qualification', teacher.qualification],
          ['Phone', teacher.phone],
          ['Bio', teacher.bio],
        ].map(([label, val]) => val ? (
          <div key={label} style={{ display: 'flex', gap: '1rem', padding: '0.6rem 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 120, color: 'var(--text-muted)', fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', flexShrink: 0 }}>{label}</div>
            <div style={{ color: 'var(--text-primary)', fontSize: '0.9rem', textTransform: label === 'Gender' ? 'capitalize' : 'none' }}>{val}</div>
          </div>
        ) : null)}
      </div>
    </div>
  )
}

export default function TeachersPage() {
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState('')
  const [selected, setSelected] = useState(null)

  const fetchTeachers = useCallback(() => {
    setLoading(true)
    api.get('/teachers')
      .then((r) => setTeachers(r.data.data || []))
      .catch(() => toast.error('Failed to load teachers'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { fetchTeachers() }, [fetchTeachers])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this teacher and their user account?')) return
    try {
      await api.delete(`/teachers/${id}`)
      toast.success('Teacher deleted')
      fetchTeachers()
    } catch { toast.error('Delete failed') }
  }

  const filtered = teachers.filter((t) =>
    `${t.first_name} ${t.last_name} ${t.university_name} ${t.subject}`.toLowerCase()
      .includes(search.toLowerCase())
  )

  const genderBadge = (g) => `badge badge-${g}`

  return (
    <main className="page-main">
      <div className="page-heading">
        <h1>Teachers</h1>
        <p>All teacher profiles joined from <code>auth_user</code> + <code>teachers</code> tables</p>
      </div>

      <div className="card">
        <div className="table-header">
          <div className="table-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <GraduationCap size={18} style={{ color: 'var(--accent-2)' }} />
            Teachers ({filtered.length})
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Search size={14} style={{ color: 'var(--text-muted)' }} />
              <input
                id="teachers-search"
                className="table-search"
                placeholder="Search teachers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Link to="/teachers/add" className="btn btn-primary btn-sm">
              <Plus size={14} /> Add Teacher
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="loader-wrap"><div className="loader" /></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <GraduationCap size={48} />
            <p>No teachers found</p>
            <Link to="/teachers/add" className="btn btn-primary btn-sm">Add First Teacher</Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>University</th>
                  <th>Subject</th>
                  <th>Gender</th>
                  <th>Year Joined</th>
                  <th>Qualification</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, i) => (
                  <tr key={t.id}>
                    <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                        <div className="avatar-circle">
                          {t.first_name?.[0]}{t.last_name?.[0]}
                        </div>
                        <div>
                          <div className="name">{t.first_name} {t.last_name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{t.university_name}</td>
                    <td>{t.subject || <span className="text-muted">—</span>}</td>
                    <td>
                      <span className={genderBadge(t.gender)}>{t.gender}</span>
                    </td>
                    <td>{t.year_joined}</td>
                    <td>{t.qualification || <span className="text-muted">—</span>}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button
                          className="btn btn-ghost btn-sm"
                          style={{ padding: '0.35rem 0.6rem' }}
                          onClick={() => setSelected(t)}
                          title="View details"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          style={{ padding: '0.35rem 0.6rem' }}
                          onClick={() => handleDelete(t.id)}
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && <TeacherDetailModal teacher={selected} onClose={() => setSelected(null)} />}
    </main>
  )
}
