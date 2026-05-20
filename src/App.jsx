import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import ProductForm from './components/ProductForm';
import Filters from './components/Filters';
import Statistics from './components/Statistics';
import ProductList from './components/ProductList';

export default function App() {
  const [products, setProducts] = useState(() => {
    try {
      const stored = localStorage.getItem('shoppingProducts');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    localStorage.setItem('shoppingProducts', JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => setProducts(prev => [product, ...prev]);
  const toggleBought = (id) => setProducts(prev => prev.map(p => p.id === id ? { ...p, isBought: !p.isBought } : p));
  const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesFilter = filter === 'all' || (filter === 'bought' && product.isBought) || (filter === 'unbought' && !product.isBought);
      const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [products, filter, search]);

  return (
    <div className="container">
      <Header />
      <main>
        <ProductForm onAdd={addProduct} />
        <Statistics products={products} />
        <section>
          <Filters filter={filter} setFilter={setFilter} search={search} setSearch={setSearch} />
          <ProductList products={filteredProducts} onToggle={toggleBought} onDelete={deleteProduct} />
        </section>
      </main>
      <footer className="app-footer">© 2026 Список продуктов. React Project</footer>
    </div>
  );
}