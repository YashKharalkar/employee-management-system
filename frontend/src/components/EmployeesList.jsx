import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddEmployeeForm from './AddEmployeeForm'; // 1. MPORT THE FORM

const EmployeesList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2. We moved this outside of useEffect so our Form can trigger it!
  const fetchEmployees = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/employees');
      setEmployees(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to load employees");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  if (loading) return <p>Loading employees...</p>;

  return (
    <div style={{ marginTop: '20px', fontFamily: 'sans-serif' }}>
      
      {/* 3. ADD THE FORM HERE! Pass it the fetch function */}
      <AddEmployeeForm refreshList={fetchEmployees} />

      <h3>Employee Roster</h3>
      
      {employees.length === 0 ? (
        <p>No employees found. Time to hire someone!</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ backgroundColor: '#002B5B', color: 'white', textAlign: 'left' }}>
              <th style={{ padding: '10px' }}>ID</th>
              <th style={{ padding: '10px' }}>Name</th>
              <th style={{ padding: '10px' }}>Email</th>
              <th style={{ padding: '10px' }}>Department</th>
              <th style={{ padding: '10px' }}>Password</th>
              <th style={{ padding: '10px' }}>Hire Date</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>EMP-{emp.id}</td>
                <td style={{ padding: '10px' }}>{emp.fullName}</td>
                <td style={{ padding: '10px' }}>{emp.email}</td>
                <td style={{ padding: '10px' }}>{emp.departmentName || '---'}</td>
                <td style={{ padding: '10px', fontFamily: 'monospace' }}>{emp.password}</td>
                <td style={{ padding: '10px' }}>{new Date(emp.joinDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default EmployeesList;
