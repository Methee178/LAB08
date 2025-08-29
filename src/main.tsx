import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import SubjectGPA from './SubjectGPA';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <SubjectGPA />
  </StrictMode>
);
