import { useState, useEffect } from 'react';
import axios from 'axios';

const BASE = 'https://fakestoreapi.com';
const EMPTY = { username: '', email: '', password: '' };

function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    const { data } = await axios.get(`${BASE}/users`);
    setUsers(data);
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${BASE}/users/${editingId}`, form);
      setUsers(users.map(u => u.id === editingId ? { ...u, ...form } : u));
    } else {
      const { data } = await axios.post(`${BASE}/users`, form);
      setUsers([...users, { ...form, id: data.id }]);
    }
    setForm(EMPTY);
    setEditingId(null);
  };

  const handleEdit = u => {
    setEditingId(u.id);
    setForm({ username: u.username, email: u.email, password: u.password || '' });
  };

  const handleDelete = async id => {
    await axios.delete(`${BASE}/users/${id}`);
    setUsers(users.filter(u => u.id !== id));
  };

  const cancel = () => { setForm(EMPTY); setEditingId(null); };

  return (
    <div>
      <h2>Users</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 12 }}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} style={{ marginRight: 4 }} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} style={{ marginRight: 4 }} />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} style={{ marginRight: 4 }} />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={cancel} style={{ marginLeft: 4 }}>Cancel</button>}
      </form>
      <table border="1" cellPadding="4">
        <thead>
          <tr><th>ID</th><th>Username</th><th>Email</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => handleEdit(u)}>Edit</button>{' '}
                <button onClick={() => handleDelete(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Users;
