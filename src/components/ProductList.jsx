import ProductItem from './ProductItem';

export default function ProductList({ products, onToggle, onDelete }) {
  if (products.length === 0) {
    return <div className="empty-state">Список пуст. Добавьте первый продукт!</div>;
  }

  return (
    <ul className="product-list">
      {products.map(product => (
        <ProductItem
          key={product.id}
          product={product}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}