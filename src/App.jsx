import { useState } from 'react';
import Products from './Products';
import Carts from './Carts';
import Users from './Users';
import Auth from './Auth';

const TABS = ['Products', 'Carts', 'Users', 'Auth'];

function App() {
  const [tab, setTab] = useState('Products');

  return (
    <div style={{ padding: 16 }}>
      <nav style={{ marginBottom: 16 }}>
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{ marginRight: 4, fontWeight: tab === t ? 'bold' : 'normal' }}
          >
            {t}
          </button>
        ))}
      </nav>
      {tab === 'Products' && <Products />}
      {tab === 'Carts' && <Carts />}
      {tab === 'Users' && <Users />}
      {tab === 'Auth' && <Auth />}
    </div>
  );
}

export default App;