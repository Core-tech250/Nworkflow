import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import App from './App.tsx';
import Login from './login.tsx';
import Signup from './signup.tsx';
import ExploreEcosystem from './pages/ExploreEcosystem.tsx';
import ApplyModal from './pages/ApplyModal.tsx';
import JobSeekerDashboard from './pages/JobSeekerDashboard.tsx';
import RecruiterDashboard from './pages/RecruiterDashboard.tsx';
import PostNewRole from './pages/PostNewRole.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/jobs" element={<ExploreEcosystem />} />
        <Route path="/apply" element={<ApplyModal />} />
        <Route path="/dashboard/job-seeker" element={<JobSeekerDashboard />} />
        <Route path="/dashboard/recruiter" element={<RecruiterDashboard />} />
        <Route path="/post-job" element={<PostNewRole />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);