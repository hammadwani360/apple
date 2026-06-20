import { useState, useEffect } from 'react';
import axios from 'axios';

const BASE = 'https://fakestoreapi.com';
const EMPTY = { userId: '', productId: '', quantity: '' };

function Carts() {
  const [carts, setCarts] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    const { data } = await axios.get(`${BASE}/carts`);
    setCarts(data);
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const payload = () => ({
    userId: Number(form.userId),
    products: [{ productId: Number(form.productId), quantity: Number(form.quantity) }],
  });

  const handleSubmit = async e => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${BASE}/carts/${editingId}`, payload());
      setCarts(carts.map(c => c.id === editingId ? { ...c, ...payload(), id: editingId } : c));
    } else {
      const { data } = await axios.post(`${BASE}/carts`, payload());
      setCarts([...carts, { ...payload(), id: data.id }]);
    }
    setForm(EMPTY);
    setEditingId(null);
  };

  const handleEdit = c => {
    setEditingId(c.id);
    const first = c.products?.[0] || {};
    setForm({ userId: c.userId, productId: first.productId || '', quantity: first.quantity || '' });
  };

  const handleDelete = async id => {
    await axios.delete(`${BASE}/carts/${id}`);
    setCarts(carts.filter(c => c.id !== id));
  };

  const cancel = () => { setForm(EMPTY); setEditingId(null); };

  return (
    <div>
      <h2>Carts</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 12 }}>
        <input name="userId" placeholder="User ID" value={form.userId} onChange={handleChange} style={{ marginRight: 4 }} />
        <input name="productId" placeholder="Product ID" value={form.productId} onChange={handleChange} style={{ marginRight: 4 }} />
        <input name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} style={{ marginRight: 4 }} />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={cancel} style={{ marginLeft: 4 }}>Cancel</button>}
      </form>
      <table border="1" cellPadding="4">
        <thead>
          <tr><th>ID</th><th>User ID</th><th>Products</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {carts.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.userId}</td>
              <td>{c.products?.map(p => `#${p.productId} x${p.quantity}`).join(', ')}</td>
              <td>
                <button onClick={() => handleEdit(c)}>Edit</button>{' '}
                <button onClick={() => handleDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Carts;
