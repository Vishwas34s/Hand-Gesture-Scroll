import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  // StrictMode can sometimes cause double-initialization of camera in dev, 
  // but we handle cleanup in useEffect so it should be fine.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);