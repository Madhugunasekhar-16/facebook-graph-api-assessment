import React, { useState } from 'react';
import dayjs from 'dayjs';
import InsightCard from './InsightCard.jsx';
import styles from './Dashboard.module.css';

export default function Dashboard({ user, pages, selectedPage, setSelectedPage, insights, loading, error, onFetchInsights, onLogout }) {
  const [since, setSince] = useState(dayjs().subtract(30, 'day').format('YYYY-MM-DD'));
  const [until, setUntil] = useState(dayjs().format('YYYY-MM-DD'));

  const handlePageChange = (e) => {
    const page = pages.find((p) => p.id === e.target.value);
    setSelectedPage(page || null);
    if (page) onFetchInsights(page, since, until);
  };

  const cardConfig = [
    { key: 'page_fans', label: 'Total Followers', icon: '👥', color: '#1877f2' },
    { key: 'page_post_engagements', label: 'Total Engagement', icon: '💬', color: '#f02849' },
    { key: 'page_impressions', label: 'Total Impressions', icon: '👁', color: '#2abba7' },
    { key: 'page_actions_post_reactions_total', label: 'Total Reactions', icon: '❤️', color: '#f7b928' },
  ];

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.userInfo}>
          {user?.picture && <img src={user.picture} className={styles.avatar} alt="profile" />}
          <span className={styles.userName}>{user?.name}</span>
          <button onClick={onLogout} className={styles.logoutBtn}>Sign Out</button>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.controls}>
          <select value={selectedPage?.id || ''} onChange={handlePageChange} className={styles.select}>
            <option value="">Select a Page</option>
            {pages.map(page => <option key={page.id} value={page.id}>{page.name}</option>)}
          </select>
          <input type="date" value={since} onChange={e => setSince(e.target.value)} />
          <input type="date" value={until} onChange={e => setUntil(e.target.value)} />
          <button onClick={() => onFetchInsights(selectedPage, since, until)} disabled={!selectedPage || loading}>
            {loading ? '...' : 'Get Insights'}
          </button>
        </div>

        {error && <div className={styles.errorMsg}>⚠ {error}</div>}

        <div className={styles.cardsGrid}>
          {cardConfig.map((config, index) => (
            <InsightCard
              key={config.key}
              label={config.label}
              icon={config.icon}
              color={config.color}
              value={insights ? insights[config.key] : 0}
              loading={loading}
              animDelay={index}
            />
          ))}
        </div>
      </main>
    </div>
  );
}