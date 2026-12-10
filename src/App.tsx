import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { StartInterview } from './pages/StartInterview';
import { Results } from './pages/Results';
import { QuestionBank } from './pages/QuestionBank';
import { Performance } from './pages/Performance';
import { History } from './pages/History';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';

export const App: React.FC = () => (
  <BrowserRouter>
    <AppProvider>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/interview" element={<StartInterview />} />
          <Route path="/results/:sessionId" element={<Results />} />
          <Route path="/questions" element={<QuestionBank />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/history" element={<History />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </AppProvider>
  </BrowserRouter>
);

export default App;
