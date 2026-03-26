import React from 'react';
import styles from './LoginScreen.module.css';

export default function LoginScreen({ onLogin, sdkReady, error }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.headline}>Facebook Page Insights</h1>
        <p className={styles.sub}>Login to manage your pages and view real-time analytics.</p>
        
        {error && <div className={styles.error}>⚠ {error}</div>}
        
        <button 
          className={styles.loginBtn} 
          onClick={onLogin} 
          disabled={!sdkReady}
        >
          {sdkReady ? 'Continue with Facebook' : 'Loading SDK...'}
        </button>
      </div>
    </div>
  );
}