import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const API_URL = import.meta.env.VITE_APP_API_URL;
    axios.get(`${API_URL}/users?_limit=3`)
      .then(res => setUsers(res.data))
      .catch(() => setError('Failed to load users'));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const envPass = import.meta.env.VITE_APP_SECRET_PASSWORD;
    if (password === envPass) {
      navigate('/todos');
    } else {
      setError('Invalid password');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Login</h2>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
        <label>
          Select user
          <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)} className="block w-full border p-2">
            <option value="">Choose a user</option>
            {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}
          </select>
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="block w-full border p-2"/>
        </label>
        <button className="px-4 py-2 rounded bg-blue-600 text-white">Login</button>
      </form>
    </div>
  );
}
