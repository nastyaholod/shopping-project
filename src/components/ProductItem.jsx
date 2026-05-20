export default function ProductItem({ product, onToggle, onDelete }) {
  return (
    <li className={`product-item ${product.isBought ? 'bought' : ''}`}>
      <div className="product-info">
        <div className="product-title">{product.title}</div>
        <div className="product-meta">{product.amount} шт. • {product.category}</div>
      </div>
      <div className="product-actions">
        <button
          className={`btn-icon btn-bought ${product.isBought ? 'active' : ''}`}
          onClick={() => onToggle(product.id)}
          aria-label={product.isBought ? 'Вернуть в список' : 'Отметить купленным'}
          title={product.isBought ? 'Вернуть' : 'Куплено'}
        >
          ✓
        </button>
        <button
          className="btn-icon btn-delete"
          onClick={() => onDelete(product.id)}
          aria-label="Удалить продукт"
          title="Удалить"
        >
          ✕
        </button>
      </div>
    </li>
  );
}