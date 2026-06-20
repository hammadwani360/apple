import { useState, useEffect } from 'react';
import axios from 'axios';

const BASE = 'https://fakestoreapi.com';
const EMPTY = { title: '', price: '', description: '', category: '', image: '' };

function Products() {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(EMPTY);
    const [editingId, setEditingId] = useState(null);

    useEffect(() => { fetchAll(); }, []);

    const fetchAll = async () => {
        const { data } = await axios.get(`${BASE}/products`);
        setProducts(data);
    };

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        if (editingId) {
            await axios.put(`${BASE}/products/${editingId}`, form);
            setProducts(products.map(p => p.id === editingId ? { ...p, ...form } : p));
        } else {
            const { data } = await axios.post(`${BASE}/products`, form);
            setProducts([...products, { ...form, id: data.id }]);
        }
        setForm(EMPTY);
        setEditingId(null);
    };

    const handleEdit = p => {
        setEditingId(p.id);
        setForm({ title: p.title, price: p.price, description: p.description, category: p.category, image: p.image });
    };

    const handleDelete = async id => {
        await axios.delete(`${BASE}/products/${id}`);
        setProducts(products.filter(p => p.id !== id));
    };

    const cancel = () => { setForm(EMPTY); setEditingId(null); };

    return (
        <div>
            <h2>Products</h2>
            <form onSubmit={handleSubmit} style={{ marginBottom: 12 }}>
                {['title', 'price', 'description', 'category', 'image'].map(f => (
                    <input key={f} name={f} placeholder={f} value={form[f]} onChange={handleChange} style={{ marginRight: 4 }} />
                ))}
                <button type="submit">{editingId ? 'Update' : 'Create'}</button>
                {editingId && <button type="button" onClick={cancel} style={{ marginLeft: 4 }}>Cancel</button>}
            </form>
            <table border="1" cellPadding="4">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Image</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td><img src={p.image} alt="" width={40} /></td>
                            <td>{p.title}</td>
                            <td>${p.price}</td>
                            <td>{p.category}</td>
                            <td>
                                <button onClick={() => handleEdit(p)}>Edit</button>{' '}
                                <button onClick={() => handleDelete(p.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Products;
