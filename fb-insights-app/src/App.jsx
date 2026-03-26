import React, { useState } from 'react';
import { useFacebook } from './hooks/useFacebook.js';
import LoginScreen from './components/LoginScreen.jsx';
import Dashboard from './components/Dashboard.jsx';

export default function App() {
  const {
    sdkReady,
    user,
    pages,
    selectedPage,
    setSelectedPage,
    insights,
    setInsights, 
    loading,
    setLoading,
    error,
    setError,
    login,
    logout,
  } = useFacebook();

  const handleFetchInsights = async (page, since, until) => {
    setLoading(true);
    setError(null);

   
    const metrics = [
      'page_fans',
      'page_post_engagements',
      'page_impressions',
      'page_actions_post_reactions_total'
    ].join(',');

    
    const url = `https://graph.facebook.com/v20.0/${page.id}/insights` +
                `?metric=${metrics}` +
                `&since=${since}` +
                `&until=${until}` +
                `&period=total_over_range` +
                `&access_token=${page.access_token}`;

    try {
      const res = await fetch(url);
      const result = await res.json();
      
      if (result.error) throw new Error(result.error.message);

      
      const dataMap = {};
      result.data.forEach(item => {
        dataMap[item.name] = item.values[0]?.value || 0;
      });
      
      setInsights(dataMap);
    } catch (err) {
      setError(err.message);
      setInsights(null);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <LoginScreen onLogin={login} sdkReady={sdkReady} error={error} />;
  }

  return (
    <Dashboard
      user={user}
      pages={pages}
      selectedPage={selectedPage}
      setSelectedPage={setSelectedPage}
      insights={insights}
      loading={loading}
      error={error}
      onFetchInsights={handleFetchInsights}
      onLogout={logout}
    />
  );
}