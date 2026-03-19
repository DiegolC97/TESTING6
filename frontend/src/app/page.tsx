'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.css';

interface HealthStatus {
  status: string;
  database: string;
}

export default function Home() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
        const response = await fetch(`${apiUrl}/api/v1/health`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch health status');
        }
        
        const data = await response.json();
        setHealth(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchHealth();
  }, []);

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Welcome to TEST1</h1>
        
        <p className={styles.description}>
          A full-stack application built with Next.js, FastAPI, PostgreSQL, and Docker
        </p>

        <div className={styles.statusCard}>
          <h2>Backend Status</h2>
          {loading && <p>Checking backend connection...</p>}
          {error && (
            <div className={styles.error}>
              <p>❌ Error: {error}</p>
              <p className={styles.errorHint}>
                Make sure the backend is running on {process.env.NEXT_PUBLIC_API_URL}
              </p>
            </div>
          )}
          {health && (
            <div className={styles.success}>
              <p>✅ API Status: {health.status}</p>
              <p>✅ Database: {health.database}</p>
            </div>
          )}
        </div>

        <div className={styles.links}>
          <a
            href={`${process.env.NEXT_PUBLIC_API_URL}/docs`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            API Documentation →
          </a>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Next.js Docs →
          </a>
          <a
            href="https://fastapi.tiangolo.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            FastAPI Docs →
          </a>
        </div>
      </div>
    </main>
  );
}
