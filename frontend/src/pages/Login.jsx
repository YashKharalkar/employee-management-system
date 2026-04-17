import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorText, setErrorText] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevents the page from refreshing when you click submit
    
    try {
      // 1. Send the email and password to our backend
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email: email,
        password: password
      });

      // 2. If successful, the backend gives us a Token. Save it to Local Storage!
      localStorage.setItem('token', response.data.token);
      
      // 3. Redirect the user to the Dashboard
      navigate('/dashboard');

    } catch (error) {
      // If the backend replies with an error (like "Incorrect Password")
      setErrorText(error.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
      <form onSubmit={handleLogin} style={{ padding: '30px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h2 style={{ textAlign: 'center', color: '#002B5B' }}>Corporate System</h2>
        
        <div style={{ marginBottom: '15px' }}>
          <label>Email:</label><br/>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{ width: '250px', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Password:</label><br/>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{ width: '250px', padding: '8px' }}
          />
        </div>

        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#002B5B', color: 'white' }}>
          LOGIN
        </button>

        {errorText && <p style={{ color: 'red', textAlign: 'center' }}>{errorText}</p>}
      </form>
    </div>
  );
};

export default Login;
