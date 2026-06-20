import { useState } from 'react';
import axios from 'axios';

const BASE = 'https://fakestoreapi.com';

function Auth() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setToken('');
    try {
      const { data } = await axios.post(`${BASE}/auth/login`, form);
      setToken(data.token);
    } catch {
      setError('Login failed. Check your credentials.');
    }
  };

  return (
    <div>
      <h2>Auth</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 12 }}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} style={{ marginRight: 4 }} />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} style={{ marginRight: 4 }} />
        <button type="submit">Login</button>
      </form>
      {token && <p>Token: <code>{token}</code></p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default Auth;
