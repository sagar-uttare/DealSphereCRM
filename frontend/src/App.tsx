import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { NewLeadModal } from './components/NewLeadModal';
import { Dashboard } from './pages/Dashboard';
import { Companies } from './pages/Companies';
import { CompanyDetail } from './pages/CompanyDetail';
import { Contacts } from './pages/Contacts';
import { Pipeline } from './pages/Pipeline';
import { Leads } from './pages/Leads';
import { Activities } from './pages/Activities';
import { Campaigns } from './pages/Campaigns';
import { CampaignDetail } from './pages/CampaignDetail';
import { Meetings } from './pages/Meetings';
import { Tasks } from './pages/Tasks';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth routes — redirect to dashboard if already logged in */}
        <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> :
                                                      <Login onLogin={() => setIsAuthenticated(true)} />
          }
        />
        <Route
          path="/signup"
          element={
            isAuthenticated
              ? <Navigate to="/" replace />
              : <Signup onSignup={() => setIsAuthenticated(true)} />
          }
        />

        {/* Protected routes — redirect to login if not authenticated */}
        <Route
          path="/*"
          element={
            !isAuthenticated ? (
              <Navigate to="/login" replace />
            ) : (
              <Layout>
                <Routes>
                  <Route path="/" element={<Dashboard onOpenNewLead={() => setIsModalOpen(true)} />} />
                  <Route path="/companies" element={<Companies />} />
                  <Route path="/companies/:id" element={<CompanyDetail />} />
                  <Route path="/contacts" element={<Contacts />} />
                  <Route path="/pipeline" element={<Pipeline />} />
                  <Route path="/leads" element={<Leads />} />
                  <Route path="/activities" element={<Activities />} />
                  <Route path="/campaigns" element={<Campaigns />} />
                  <Route path="/campaigns/:id" element={<CampaignDetail />} />
                  <Route path="/meetings" element={<Meetings />} />
                  <Route path="/tasks" element={<Tasks />} />
                  <Route path="/settings" element={<div className="p-6"><h1 className="text-2xl font-semibold">Settings</h1><p className="text-slate-500 mt-2">Settings page coming soon.</p></div>} />
                  <Route path="/help" element={<div className="p-6"><h1 className="text-2xl font-semibold">Help & Support</h1><p className="text-slate-500 mt-2">Help page coming soon.</p></div>} />
                </Routes>
                <NewLeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
              </Layout>
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;