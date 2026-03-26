import React from 'react';
import styles from './InsightCard.module.css';

function formatNumber(n) {
  if (n === null || n === undefined || isNaN(n)) return '0';
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K';
  return n.toLocaleString();
}

export default function InsightCard({ label, icon, color, value, loading, animDelay }) {
  return (
    <div className={styles.card} style={{ '--card-accent': color }}>
      <div className={styles.icon}>{icon}</div>
      <div className={styles.valueRow}>
        {loading ? <div className={styles.skeleton} /> : <span>{formatNumber(value)}</span>}
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}