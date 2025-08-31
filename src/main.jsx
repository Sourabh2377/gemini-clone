import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import ContextProvider from './context/Context.jsx'


  const handleKeyDown = (e) => {
  if (e.key === "Enter" && input.trim()) {
    onSent();
  }
};

ReactDOM.createRoot(document.getElementById('root')).render(
    <ContextProvider>
        <App />
    </ContextProvider>


)
