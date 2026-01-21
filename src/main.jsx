// 1️⃣ Import React and ReactDOM
import React from 'react';
import ReactDOM from 'react-dom/client';

// 2️⃣ Import your main App component
import App from './App.jsx';

// 3️⃣ Optional: Import global styles
import './index.css';

// 4️⃣ Create the root and render your app
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
