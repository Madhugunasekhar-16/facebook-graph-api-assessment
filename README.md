# FB Page Insights — Assessment Project

A React app that logs in with Facebook and shows Page insights.

## 🗂 Project Structure

fb-insights-app/
├── public/
│   └── fbSdk.js 
├── src/
│   ├── components/
│   │   ├── LoginScreen.jsx / .module.css
│   │   ├── Dashboard.jsx  / .module.css
│   │   └── InsightCard.jsx / .module.css
│   ├── hooks/
│   │   └── useFacebook.js  
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js         
└── package.json

Features: 
  Facebook Login: Secure authentication using Facebook OAuth.
  Profile Display: Displays the logged-in user's name and profile picture.
  Page Selection: A dynamic dropdown listing all Facebook Pages managed by the authenticated user.
  Insights Dashboard: Four data cards displaying key metrics for the selected page:
    Total Followers / Fans
    Total Engagement
    Total Impressions
    Total Reactions

    
    
