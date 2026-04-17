import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddEmployeeForm = ({ refreshList }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Fetch departments when the form loads
    const fetchDepartments = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/employees/departments');
        setDepartments(response.data);
      } catch (error) {
        console.error("Failed to load departments:", error);
      }
    };
    fetchDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/employees/add', {
        fullName,
        email,
        password,
        departmentId: departmentId === '' ? null : departmentId
      });

      setMessage('Employee hired successfully!');
      setFullName('');
      setEmail('');
      setPassword('');
      setDepartmentId('');
      
      if (refreshList) refreshList(); 

    } catch (error) {
      setMessage('Failed to add employee.');
    }
  };

  return (
    <div style={{ marginBottom: '30px', padding: '20px', backgroundColor: '#f4f7f6', borderRadius: '8px' }}>
      <h3 style={{ marginTop: '0', color: '#002B5B' }}>Add New Employee</h3>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div>
          <label style={{ fontSize: '14px', display: 'block' }}>Full Name</label>
          <input 
            type="text" 
            value={fullName} 
            onChange={(e) => setFullName(e.target.value)} 
            required 
            style={{ padding: '8px', width: '200px' }}
          />
        </div>
        
        <div>
          <label style={{ fontSize: '14px', display: 'block' }}>Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{ padding: '8px', width: '200px' }}
          />
        </div>

        <div>
          <label style={{ fontSize: '14px', display: 'block' }}>Department</label>
          <select 
            value={departmentId} 
            onChange={(e) => setDepartmentId(e.target.value)} 
            required
            style={{ padding: '8px', width: '150px' }}
          >
            <option value="">Select Dept...</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>{dept.name}</option>
            ))}
          </select>
        </div>

        <div>
           <label style={{ fontSize: '14px', display: 'block' }}>Temporary Password</label>
           <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{ padding: '8px', width: '150px' }}
          />
        </div>

        <button type="submit" style={{ padding: '9px 15px', backgroundColor: '#d4af37', border: 'none', color: '#002B5B', fontWeight: 'bold', cursor: 'pointer' }}>
          + HIRE EMPLOYEE
        </button>
      </form>

      {message && <p style={{ color: message.includes('success') ? 'green' : 'red', margin: '10px 0 0 0' }}>{message}</p>}
    </div>
  );
};

export default AddEmployeeForm;
