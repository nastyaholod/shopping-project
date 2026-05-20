export default function Statistics({ products }) {
  const total = products.length;
  const bought = products.filter(p => p.isBought).length;
  const remaining = total - bought;

  return (
    <section className="statistics">
      <div className="stat-card">
        <div className="stat-value">{total}</div>
        <div className="stat-label">Всего продуктов</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{bought}</div>
        <div className="stat-label">Куплено</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{remaining}</div>
        <div className="stat-label">Осталось купить</div>
      </div>
    </section>
  );
}