// src/components/AdminDashboard.jsx
import React, { useEffect, useState, useRef } from 'react';
import API from '../services/api';

/*
  Admin Dashboard
  - Fetches metrics from GET /admin/usage
  - Fetches flagged forum posts from GET /admin/flagged-posts
  - Allows resolving posts (POST /admin/resolve-post/:id) with actions: 'retain' | 'remove'
  - Allows exporting basic reports (CSV) from metrics (client-side)
  - Shows recent appointments and PHQ distribution
  - Shows link to the uploaded presentation for reference: /mnt/data/Presentation.pptx
*/

function StatCard({ title, value, small }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h6 className="card-subtitle mb-2 text-muted">{title}</h6>
        <div className="d-flex align-items-end justify-content-between">
          <h3 className="card-title mb-0">{value}</h3>
          {small && <small className="text-muted">{small}</small>}
        </div>
      </div>
    </div>
  );
}

function ConfirmButton({ className = 'btn btn-sm btn-danger', children, onConfirm }) {
  // simple inline confirm wrapper
  const handleClick = () => {
    if (window.confirm('Are you sure? This action cannot be undone.')) {
      onConfirm();
    }
  };
  return (
    <button type="button" className={className} onClick={handleClick}>
      {children}
    </button>
  );
}

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState(null);
  const [flaggedPosts, setFlaggedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [resolvingIds, setResolvingIds] = useState(new Set());
  const mountedRef = useRef(true);

  // local path to uploaded presentation (provided in the project)
  const presentationPath = '/mnt/data/Presentation.pptx';

  useEffect(() => {
    mountedRef.current = true;
    (async function load() {
      setLoading(true);
      setError(null);
      try {
        // metrics endpoint should return an object like:
        // { metrics: { activeUsers: 12, screeningsPerWeek: 20, appointments: 5, chatsPerDay: 15, phqDistribution: [...], recentAppointments: [...] } }
        const [usageRes, postsRes] = await Promise.all([
          API.get('/admin/usage'),
          API.get('/admin/flagged-posts')
        ]);
        if (!mountedRef.current) return;
        setMetrics(usageRes.data.metrics || usageRes.data);
        setFlaggedPosts(postsRes.data || []);
      } catch (err) {
        console.error('Failed to load admin data', err);
        if (!mountedRef.current) return;
        setError(err.response?.data?.message || 'Failed to load admin data.');
      } finally {
        if (mountedRef.current) setLoading(false);
      }
    })();

    return () => {
      mountedRef.current = false;
    };
  }, []);

  const resolvePost = async (postId, action) => {
    // action: 'retain' or 'remove'
    setResolvingIds(prev => new Set(prev).add(postId));
    try {
      await API.post(`/admin/resolve-post/${postId}`, { action });
      setFlaggedPosts(prev => prev.filter(p => p.id !== postId));
    } catch (err) {
      console.error('Failed to resolve post', err);
      alert(err.response?.data?.message || 'Failed to resolve post');
    } finally {
      setResolvingIds(prev => {
        const s = new Set(prev);
        s.delete(postId);
        return s;
      });
    }
  };

  const exportMetricsCSV = () => {
    if (!metrics) return;
    // Example: convert PHQ distribution & recent appointments into CSV sections
    const rows = [];
    rows.push(['Metric', 'Value'].join(','));
    rows.push(['Active Users (24h)', metrics.activeUsers ?? 0].join(','));
    rows.push(['Screenings / week', metrics.screeningsPerWeek ?? 0].join(','));
    rows.push(['Appointments', metrics.appointments ?? 0].join(','));
    rows.push(['Chats / day', metrics.chatsPerDay ?? 0].join(','));
    rows.push('');
    rows.push(['PHQ Range', 'Count'].join(','));
    (metrics.phqDistribution || []).forEach(d => {
      rows.push([`"${d.range}"`, d.count].join(','));
    });
    rows.push('');
    rows.push(['Recent Appointments: Time', 'Student', 'Counselor', 'Status'].join(','));
    (metrics.recentAppointments || []).forEach(a => {
      rows.push([`"${a.time}"`, `"${a.student}"`, `"${a.counselor}"`, `"${a.status}"`].join(','));
    });

    const csv = rows.join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admin_metrics_${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <div className="container mt-4">Loading admin dashboard...</div>;
  }

  if (error) {
    return <div className="container mt-4"><div className="alert alert-danger">{error}</div></div>;
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Admin Dashboard</h3>
        <div>
          <button className="btn btn-outline-secondary me-2" onClick={exportMetricsCSV}>Export CSV</button>
          <a href={presentationPath} className="btn btn-outline-primary" target="_blank" rel="noreferrer">Open Requirements (Presentation)</a>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-3">
          <StatCard title="Active Users (24h)" value={metrics.activeUsers ?? 0} />
        </div>
        <div className="col-md-3">
          <StatCard title="Screenings / week" value={metrics.screeningsPerWeek ?? 0} />
        </div>
        <div className="col-md-3">
          <StatCard title="Appointments" value={metrics.appointments ?? 0} />
        </div>
        <div className="col-md-3">
          <StatCard title="Chats / day" value={metrics.chatsPerDay ?? 0} />
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">PHQ Score Distribution (last 30 days)</h5>
              {(!metrics.phqDistribution || metrics.phqDistribution.length === 0) ? (
                <div className="alert alert-info">No PHQ data available.</div>
              ) : (
                <table className="table table-sm">
                  <thead>
                    <tr><th>Range</th><th>Count</th></tr>
                  </thead>
                  <tbody>
                    {metrics.phqDistribution.map((d, i) => (
                      <tr key={i}><td>{d.range}</td><td>{d.count}</td></tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Recent Appointments</h5>
              {(!metrics.recentAppointments || metrics.recentAppointments.length === 0) ? (
                <div className="alert alert-info">No appointments found.</div>
              ) : (
                <table className="table table-sm">
                  <thead>
                    <tr><th>Time</th><th>Student</th><th>Counselor</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {metrics.recentAppointments.map(a => (
                      <tr key={a.id}>
                        <td>{a.time}</td>
                        <td>{a.student || 'Anonymous'}</td>
                        <td>{a.counselor || '-'}</td>
                        <td>{a.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h5>Flagged Forum Posts</h5>
        {flaggedPosts.length === 0 ? (
          <div className="alert alert-success">No flagged posts.</div>
        ) : (
          flaggedPosts.map(p => (
            <div className="card mb-3" key={p.id}>
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <div>
                    <strong>{p.author || 'Anonymous'}</strong>
                    <div className="text-muted small">Posted: {new Date(p.createdAt || p.created_at || p.time || Date.now()).toLocaleString()}</div>
                  </div>
                  <div>
                    {resolvingIds.has(p.id) ? (
                      <button className="btn btn-sm btn-secondary" disabled>Processing...</button>
                    ) : (
                      <>
                        <button className="btn btn-sm btn-success me-2" onClick={() => resolvePost(p.id, 'retain')}>Keep</button>
                        <ConfirmButton className="btn btn-sm btn-danger" onConfirm={() => resolvePost(p.id, 'remove')}>Remove</ConfirmButton>
                      </>
                    )}
                  </div>
                </div>

                <hr />
                <p className="mb-1">{p.text}</p>
                {p.tags && p.tags.length > 0 && (
                  <div className="mt-2">
                    {p.tags.map((t, idx) => <span key={idx} className="badge bg-secondary me-1">{t}</span>)}
                  </div>
                )}
                {p.flags && (
                  <div className="mt-2 small text-muted">Flags: {p.flags}</div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
