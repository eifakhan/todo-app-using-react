import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import StatsPage from './pages/StatsPage';
import AboutPage from './pages/AboutPage';
import { TodoProvider } from './hooks/useTodos';

function App() {
  return (
    <TodoProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-bg text-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#1e1e1e',
                color: '#f0f0f0',
                border: '1px solid #2a2a2a',
                fontFamily: "'DM Mono', monospace",
                fontSize: '12px',
              },
              success: { iconTheme: { primary: '#e8ff47', secondary: '#0a0a0a' } },
              error:   { iconTheme: { primary: '#ff4747', secondary: '#0a0a0a' } },
            }}
          />
        </div>
      </BrowserRouter>
    </TodoProvider>
  );
}

export default App;
