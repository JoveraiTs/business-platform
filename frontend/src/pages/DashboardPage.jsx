import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadSummary() {
      try {
        const { data } = await api.get('/dashboard/summary');
        setSummary(data);
      } catch (apiError) {
        setError(apiError.response?.data?.message || 'Could not load dashboard data.');
      }
    }

    loadSummary();
  }, []);

  return (
    <main className="dashboard-layout">
      <header className="dashboard-header">
        <div>
          <h1>Business Dashboard</h1>
          <p>
            Signed in as {user?.name} ({user?.email})
          </p>
        </div>
        <button className="secondary-btn" type="button" onClick={logout}>
          Logout
        </button>
      </header>

      {error ? <p className="error-text">{error}</p> : null}

      <section className="stat-grid">
        <article>
          <h2>Leads</h2>
          <strong>{summary?.stats?.leads ?? '-'}</strong>
        </article>
        <article>
          <h2>Active Projects</h2>
          <strong>{summary?.stats?.activeProjects ?? '-'}</strong>
        </article>
        <article>
          <h2>Pending Invoices</h2>
          <strong>{summary?.stats?.invoicesPending ?? '-'}</strong>
        </article>
        <article>
          <h2>Monthly Revenue</h2>
          <strong>
            {summary?.stats?.monthlyRevenue
              ? `$${summary.stats.monthlyRevenue.toLocaleString()}`
              : '-'}
          </strong>
        </article>
      </section>
    </main>
  );
}
