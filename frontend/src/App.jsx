import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import './App.css';

// Import our pages and components
import Login from './pages/Login';
import EmployeesList from './components/EmployeesList';
import DepartmentsList from './components/DepartmentsList'; 

// The new Premium Dashboard Component!
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const navigate = useNavigate();

  // If there's no token, instantly kick them to login
  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="app-layout">
      {/* 1. The Left Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">TechCorp HR</div>
        </div>
        <ul className="nav-links">
          <li className={activeTab === 'Dashboard' ? 'active' : ''} onClick={() => setActiveTab('Dashboard')}>
            Dashboard
          </li>
          <li className={activeTab === 'Employees' ? 'active' : ''} onClick={() => setActiveTab('Employees')}>
            Employees
          </li>
          <li className={activeTab === 'Leaves' ? 'active' : ''} onClick={() => setActiveTab('Leaves')}>
            Leave Requests
          </li>
          <li className={activeTab === 'Departments' ? 'active' : ''} onClick={() => setActiveTab('Departments')}>
            Departments
          </li>
          {/* Note: Payroll has been omitted entirely! */}
        </ul>
      </aside>

      {/* 2. The Main Viewing Area */}
      <main className="main-content">
        <header className="top-header">
          <div className="search-bar"></div>
          <div className="user-profile" onClick={handleLogout} style={{ cursor: 'pointer' }}>
            System Admin (Logout)
          </div>
        </header>

        <section className="content-area">
          <h1>{activeTab} Overview</h1>
          
          {/* Show the Dashboard Stats Grid only if they click the Dashboard tab */}
          {activeTab === 'Dashboard' && (
            <div className="dashboard-grid">
              <div className="card">
                <h3>System Status</h3>
                <h1 style={{color: 'green', marginTop: '10px'}}>Online</h1>
              </div>
              <div className="card">
                <h3>Welcome</h3>
                <p style={{marginTop: '10px', color: 'var(--color-text-muted)'}}>Manage your corporate workforce using the tabs on the left.</p>
              </div>
              <div className="card">
                <h3>Quick Actions</h3>
                <div style={{marginTop: '15px', display: 'flex', gap: '10px'}}>
                  <button className="btn-primary" onClick={() => setActiveTab('Employees')}>View Employees</button>
                </div>
              </div>
            </div>
          )}

                 {/* If they click Employees, show the List we built in step 19/22! */}
       {activeTab === 'Employees' && <EmployeesList />}

       {/* Placeholders for tabs we haven't built yet */}
       {activeTab === 'Leaves' && <div className="card" style={{marginTop: '20px'}}><p>Leaves Component coming soon...</p></div>}
       
       {/* We replaced the placeholder with our brand new Component! */}
       {activeTab === 'Departments' && <DepartmentsList />}
       
     </section>
   </main>

    </div>
  );
};

// Router Configuration
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
