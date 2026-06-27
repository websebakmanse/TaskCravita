import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!formData.email || !formData.password) {
      setError('Both email and password are required.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3000/api/users/login', formData);
      
      // Save token and user info to localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
      
      setMessage(`Welcome, ${response.data.name}! Login successful.`);

      if (response.data.role === 'hr') {
        // Redirect to dashboard after a short delay
        setTimeout(() => navigate('/'), 1500);
      } else {
        setError('You do not have permission to access the dashboard.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="bg-orange-50 min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full mx-auto p-8 shadow-lg rounded-xl bg-white">
        <h1 className="text-center text-3xl font-bold text-orange-600 mb-8">Login</h1>
        <form onSubmit={handleSubmit} noValidate>
          {message && <div className="p-3 mb-4 rounded-lg text-white bg-green-500 text-center">{message}</div>}
          {error && <div className="p-3 mb-4 rounded-lg text-white bg-red-500 text-center">{error}</div>}
          <div className="mb-5">
            <label htmlFor="email" className="block mb-2 font-bold text-gray-600">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" required />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block mb-2 font-bold text-gray-600">Password</label>
            <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" required />
          </div>
          <button type="submit" className="w-full p-3 border-none rounded-lg bg-orange-500 text-white font-bold text-lg cursor-pointer hover:bg-orange-600 transition duration-300">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
