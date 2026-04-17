import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DepartmentsList = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State for the "Add Department" form
  const [showAddForm, setShowAddForm] = useState(false);
  const [departmentName, setDepartmentName] = useState('');
  const [formError, setFormError] = useState('');

  const fetchDepartments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/employees/departments');
      setDepartments(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch departments');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await axios.post('http://localhost:5000/api/employees/departments', { name: departmentName });
      setDepartmentName('');
      setShowAddForm(false);
      fetchDepartments(); // Tell the list to refresh automatically!
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to add department');
    }
  };

  if (loading) return <div className="card">Loading departments...</div>;

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ margin: 0 }}>Company Departments</h3>
        {!showAddForm && (
          <button className="btn-primary" onClick={() => setShowAddForm(true)}>+ Add Department</button>
        )}
      </div>

      {showAddForm && (
        <div style={{ padding: '20px', marginBottom: '20px', backgroundColor: 'var(--color-bg-base)', borderRadius: 'var(--border-radius)' }}>
          <h4 style={{ marginBottom: '15px' }}>Register New Department</h4>
          
          <form onSubmit={handleAddSubmit} style={{ display: 'flex', gap: '15px', alignItems: 'flex-end' }}>
             <div style={{ flex: 1 }}>
               <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px' }}>Department Name</label>
               <input 
                 type="text" 
                 value={departmentName} 
                 onChange={e => setDepartmentName(e.target.value)} 
                 placeholder="e.g. Sales, UI/UX Design..." 
                 required 
                 style={{ width: '100%', padding: '10px', borderRadius: 'var(--border-radius)', border: '1px solid var(--color-border)' }} 
               />
             </div>
             <div>
               <button type="submit" className="btn-primary" style={{ padding: '10px 20px' }}>Save</button>
               <button type="button" onClick={() => setShowAddForm(false)} style={{ marginLeft: '10px', padding: '10px 20px', background: 'white', border: '1px solid var(--color-border)', borderRadius: 'var(--border-radius)', cursor: 'pointer' }}>Cancel</button>
             </div>
          </form>
          {formError && <p style={{ color: 'red', marginTop: '10px' }}>{formError}</p>}
        </div>
      )}

      {departments.length === 0 ? (
         <p>No departments found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-border)', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>Dept ID</th>
              <th style={{ padding: '12px' }}>Department Name</th>
            </tr>
          </thead>
          <tbody>
            {departments.map(dept => (
              <tr key={dept.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>#{dept.id}</td>
                <td style={{ padding: '12px', fontWeight: 500 }}>{dept.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DepartmentsList;
