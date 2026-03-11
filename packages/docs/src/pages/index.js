import React, { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const API_URL = 'http://localhost:3001';

const StatCard = ({ label, value, glyph, color }) => (
  <div style={{
    background: '#12121a',
    border: `1px solid ${color}33`,
    borderRadius: '12px',
    padding: '20px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    minWidth: '140px',
  }}>
    <span style={{ fontSize: '1.4rem' }}>{glyph}</span>
    <span style={{ fontSize: '2rem', fontWeight: 200, color, fontFamily: 'Inter, sans-serif' }}>
      {value}
    </span>
    <span style={{ fontSize: '0.75rem', color: '#888', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
      {label}
    </span>
  </div>
);

export default function Home() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastPoll, setLastPoll] = useState(null);

  const fetchStats = async () => {
    try {
      const res = await fetch(`${API_URL}/api/stats`);
      const data = await res.json();
      setStats(data);
      setLastPoll(new Date().toLocaleTimeString());
    } catch {
      // API offline
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    // Poll every 5 seconds — live updates during interview demo
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout title="Home" description="BonoboLab Design System">
      <main style={{
        padding: '4rem 2rem',
        maxWidth: '860px',
        margin: '0 auto',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}>

        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <p style={{ color: '#e07a5f', fontSize: '0.85rem', letterSpacing: '0.2em',
            textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            ⬢ Design System
          </p>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 200, color: '#f0f0f2',
            letterSpacing: '0.04em', marginBottom: '1rem' }}>
            BonoboLab
          </h1>
          <p style={{ color: '#888', maxWidth: '48ch', lineHeight: 1.8 }}>
            Sophisticated, elevated components for the BonoboLab platform.
            Built with React, TypeScript, and Sass. Deployed on Kubernetes.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            <Link to="/intro" style={{ color: '#e07a5f', textDecoration: 'none', fontSize: '0.9rem' }}>
              Get started →
            </Link>
            <Link to="/components/button" style={{ color: '#7ba38f', textDecoration: 'none', fontSize: '0.9rem' }}>
              Components →
            </Link>
            <Link to="/tokens/colors" style={{ color: '#8b7ec8', textDecoration: 'none', fontSize: '0.9rem' }}>
              Tokens →
            </Link>
          </div>
        </div>

        {/* Live Stats Panel */}
        <div style={{
          background: '#0a0a0f',
          border: '1px solid rgba(224,122,95,0.15)',
          borderRadius: '16px',
          padding: '2rem',
          marginBottom: '2rem',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h2 style={{ fontSize: '1rem', fontWeight: 400, color: '#f0f0f2',
                letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>
                ◈ Live Survey Stats
              </h2>
              <p style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px' }}>
                {loading ? 'Connecting to API...'
                  : stats ? `Updated ${lastPoll} · polls every 5s`
                  : '⚠ API offline'}
              </p>
            </div>
            <div style={{
              width: '8px', height: '8px', borderRadius: '50%',
              background: stats ? '#7ba38f' : '#555',
              boxShadow: stats ? '0 0 8px #7ba38f' : 'none',
            }} />
          </div>

          {stats ? (
            <>
              {/* Main counters */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <StatCard label="Total Submissions" value={stats.total} glyph="◉" color="#e07a5f" />
                <StatCard label="Open to Strangers" value={stats.openToStranger} glyph="◈" color="#7ba38f" />
                <StatCard label="Have a Tool" value={stats.hasToolToLend} glyph="⟁" color="#8b7ec8" />
                <StatCard label="Have a Space" value={stats.hasSpace} glyph="⬡" color="#d4a574" />
              </div>

              {/* Top cities and skills */}
              {stats.total > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <p style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.15em',
                      textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Top Cities
                    </p>
                    {stats.topCities.map(({ city, count }) => (
                      <div key={city} style={{ display: 'flex', justifyContent: 'space-between',
                        fontSize: '0.85rem', color: '#aaa', padding: '3px 0',
                        borderBottom: '1px solid #ffffff08' }}>
                        <span>{city}</span>
                        <span style={{ color: '#e07a5f' }}>{count}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p style={{ fontSize: '0.7rem', color: '#666', letterSpacing: '0.15em',
                      textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Skills Offered
                    </p>
                    {stats.topSkills.map(({ skill, count }) => (
                      <div key={skill} style={{ display: 'flex', justifyContent: 'space-between',
                        fontSize: '0.85rem', color: '#aaa', padding: '3px 0',
                        borderBottom: '1px solid #ffffff08' }}>
                        <span>{skill}</span>
                        <span style={{ color: '#7ba38f' }}>{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Last submission */}
              {stats.lastSubmission && (
                <div style={{ marginTop: '1rem', padding: '12px 16px',
                  background: '#12121a', borderRadius: '8px',
                  fontSize: '0.8rem', color: '#666' }}>
                  Last submission: <span style={{ color: '#e07a5f' }}>
                    {stats.lastSubmission.name}
                  </span> from <span style={{ color: '#aaa' }}>
                    {stats.lastSubmission.city}
                  </span> — offering <span style={{ color: '#7ba38f' }}>
                    {stats.lastSubmission.skillToTeach}
                  </span>
                  <span style={{ float: 'right', color: '#444' }}>
                    {stats.lastSubmission.fortunaCode}
                  </span>
                </div>
              )}
            </>
          ) : (
            <div style={{ color: '#555', fontSize: '0.9rem', padding: '1rem 0' }}>
              {loading ? '◈ Connecting...' : '◇ Start the survey to see live data appear here.'}
            </div>
          )}
        </div>

        {/* Stack */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['React', 'TypeScript', 'Sass', 'Storybook', 'Playwright', 'Kubernetes', 'Docker'].map(tag => (
            <span key={tag} style={{
              fontSize: '0.7rem', color: '#666', background: '#12121a',
              border: '1px solid #ffffff08', borderRadius: '999px',
              padding: '3px 10px', letterSpacing: '0.08em',
            }}>{tag}</span>
          ))}
        </div>
      </main>
    </Layout>
  );
}
