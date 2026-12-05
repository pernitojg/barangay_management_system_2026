import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import RecordsPage from './pages/RecordsPage.jsx';
import Reports from './pages/Reports.jsx';
import SettingsPage from './pages/Settings.jsx';
import { pageConfigs } from './data/pageConfigs.js';

export default function App() {
  return <Routes><Route element={<AppLayout />}>
    <Route index element={<Dashboard />} />
    {Object.entries(pageConfigs).map(([path, config]) => <Route key={path} path={path} element={<RecordsPage config={config} />} />)}
    <Route path="reports" element={<Reports />} /><Route path="settings" element={<SettingsPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Route></Routes>;
}
