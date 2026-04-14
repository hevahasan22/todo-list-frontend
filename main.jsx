import "./style.css";
import React from 'react';
import ReactDOM from 'react-dom/client';  // This is for React 18
import App from './app';  // Ensure App.jsx is imported here

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement); // Create root if you're using React 18+

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);