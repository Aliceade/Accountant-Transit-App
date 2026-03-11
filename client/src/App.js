import React, { useState, useEffect } from 'react';

const App = () => {
  const [stops, setStops] = useState([]);
  const [metrics, setMetrics] = useState({ latency: "0ms", status: "Idle" });
  const [loading, setLoading] = useState(false);

  const runBenchmark = async () => {
    setLoading(true);
    setMetrics({ ...metrics, status: "Querying MongoDB..." });
    
    try {
      const start = performance.now();
      const response = await fetch('/api/transit/nearby?lng=3.3792&lat=6.5244');
      const result = await response.json();
      const end = performance.now();

      setStops(result.data || []);
      setMetrics({
        latency: `${Math.round(end - start)}ms`,
        status: "Online",
        count: result.count
      });
    } catch (err) {
      setMetrics({ ...metrics, status: "Error Connecting" });
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>AuditTransit</h2>
        <nav style={styles.nav}>
          <div style={styles.navItemActive}>📊 Benchmarking</div>
          <div style={styles.navItem}>📁 Expense Logs</div>
          <div style={styles.navItem}>🗺️ Network Map</div>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.title}>System Intelligence</h1>
            <p style={styles.subtitle}>GTFS Spatial Benchmarking: Redis vs. MongoDB</p>
          </div>
          <button onClick={runBenchmark} style={styles.btn}>
            {loading ? "Processing..." : "Execute Benchmark"}
          </button>
        </header>

        {/* Analytics Cards */}
        <section style={styles.grid}>
          <div style={styles.card}>
            <span style={styles.cardLabel}>Database Latency</span>
            <h2 style={styles.cardValue}>{metrics.latency}</h2>
          </div>
          <div style={styles.card}>
            <span style={styles.cardLabel}>System Status</span>
            <h2 style={{...styles.cardValue, color: '#4caf50'}}>{metrics.status}</h2>
          </div>
          <div style={styles.card}>
            <span style={styles.cardLabel}>Nodes Detected</span>
            <h2 style={styles.cardValue}>{stops.length}</h2>
          </div>
        </section>

        {/* Data Table */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th>STOP ID</th>
                <th>NAME</th>
                <th>COORDINATES</th>
                <th>ZONE</th>
              </tr>
            </thead>
            <tbody>
              {stops.length > 0 ? stops.map(stop => (
                <tr key={stop._id} style={styles.tableRow}>
                  <td>{stop.stop_id}</td>
                  <td>{stop.stop_name}</td>
                  <td>{stop.location.coordinates.join(', ')}</td>
                  <td>{stop.zone_id || 'N/A'}</td>
                </tr>
              )) : (
                <tr><td colSpan="4" style={styles.empty}>No data fetched. Click 'Execute' to benchmark.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

const styles = {
  container: { display: 'flex', minHeight: '100vh', backgroundColor: '#0f172a', color: '#f8fafc' },
  sidebar: { width: '260px', backgroundColor: '#1e293b', padding: '40px 20px', borderRight: '1px solid #334155' },
  logo: { fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '2px', color: '#38bdf8', marginBottom: '50px' },
  navItemActive: { padding: '12px', backgroundColor: '#334155', borderRadius: '8px', marginBottom: '10px', color: '#38bdf8' },
  navItem: { padding: '12px', color: '#94a3b8', cursor: 'pointer' },
  main: { flex: 1, padding: '40px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  title: { fontSize: '2rem', margin: 0 },
  subtitle: { color: '#94a3b8', marginTop: '5px' },
  btn: { padding: '12px 24px', backgroundColor: '#38bdf8', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' },
  card: { backgroundColor: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155' },
  cardLabel: { color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase' },
  cardValue: { fontSize: '1.8rem', margin: '10px 0 0 0' },
  tableWrapper: { backgroundColor: '#1e293b', borderRadius: '12px', overflow: 'hidden', border: '1px solid #334155' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  tableHeader: { backgroundColor: '#334155', color: '#94a3b8', fontSize: '0.8rem' },
  tableRow: { borderBottom: '1px solid #334155', height: '50px' },
  empty: { textAlign: 'center', padding: '40px', color: '#64748b' }
};

export default App;