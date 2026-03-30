import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { seedTestUser } from './utils/storage';

// Seed test credentials so you can log in without creating an account.
// Remove before real backend integration.
seedTestUser();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
