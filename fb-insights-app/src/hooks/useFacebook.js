import { useState, useEffect, useCallback } from 'react';

export function useFacebook() {
  const [sdkReady, setSdkReady]       = useState(false);
  const [user, setUser]               = useState(null);       
  const [pages, setPages]             = useState([]);          
  const [selectedPage, setSelectedPage] = useState(null);
  const [insights, setInsights]       = useState(null);        
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState(null);

  
  useEffect(() => {
    const check = setInterval(() => {
      if (window.FB) {
        clearInterval(check);
        setSdkReady(true);
        
        window.FB.getLoginStatus((response) => {
          if (response.status === 'connected') {
            fetchUserProfile();
          }
        });
      }
    }, 300);
    return () => clearInterval(check);
  }, []);

  
  const fetchUserProfile = useCallback(() => {
    window.FB.api(
      '/me',
      { fields: 'id,name,picture.type(large)' },
      (response) => {
        if (response && !response.error) {
          setUser({
            id: response.id,
            name: response.name,
            picture: response.picture?.data?.url,
          });
          fetchPages();
        }
      }
    );
  }, []);

  
  const fetchPages = useCallback(() => {
    window.FB.api(
      '/me/accounts',
      { fields: 'id,name,access_token,picture' },
      (response) => {
        if (response && !response.error && response.data) {
          setPages(response.data);
        } else {
          setError('Could not fetch pages. Make sure you manage at least one Facebook Page.');
        }
      }
    );
  }, []);

  
  const login = useCallback(() => {
    setError(null);
    window.FB.login(
      (response) => {
        if (response.authResponse) {
          fetchUserProfile();
        } else {
          setError('Login was cancelled or failed.');
        }
      },
      {
        scope: 'pages_show_list,pages_read_engagement,pages_read_user_content,read_insights',
      }
    );
  }, [fetchUserProfile]);

 
  const logout = useCallback(() => {
    window.FB.logout(() => {
      setUser(null);
      setPages([]);
      setSelectedPage(null);
      setInsights(null);
    });
  }, []);

  
  const fetchInsights = useCallback((page, since, until) => {
    if (!page) return;
    setLoading(true);
    setError(null);
    setInsights(null);

    const metrics = [
      'page_fans',                    
      'page_post_engagements',        
      'page_impressions',             
      'page_actions_post_reactions_total', 
    ].join(',');

    const params = {
      metric: metrics,
      period: 'total_over_range',
      since: since,
      until: until,
      access_token: page.access_token,
    };

    window.FB.api(
      `/${page.id}/insights`,
      'GET',
      params,
      (response) => {
        setLoading(false);
        if (response && !response.error && response.data) {
          
          const mapped = {};
          response.data.forEach((item) => {
            const val = item.values?.[0]?.value;
            
            if (typeof val === 'object' && val !== null) {
              mapped[item.name] = Object.values(val).reduce((a, b) => a + b, 0);
            } else {
              mapped[item.name] = val ?? 0;
            }
          });
          setInsights(mapped);
        } else {
          const msg = response?.error?.message || 'Failed to fetch insights.';
          setError(`Insights error: ${msg}`);
        }
      }
    );
  }, []);

  return {
    sdkReady,
    user,
    pages,
    selectedPage,
    setSelectedPage,
    insights,
    loading,
    error,
    login,
    logout,
    fetchInsights,
  };
}