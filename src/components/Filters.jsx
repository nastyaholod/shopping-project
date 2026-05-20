export default function Filters({ filter, setFilter, search, setSearch }) {
  return (
    <div className="filters">
      <input
        className="search-input"
        type="text"
        placeholder="🔍 Поиск по названию..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Все</button>
      <button className={`filter-btn ${filter === 'unbought' ? 'active' : ''}`} onClick={() => setFilter('unbought')}>Не купленные</button>
      <button className={`filter-btn ${filter === 'bought' ? 'active' : ''}`} onClick={() => setFilter('bought')}>Купленные</button>
    </div>
  );
}