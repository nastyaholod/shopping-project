import { useState } from 'react';

const CATEGORIES = ['Молочные продукты', 'Мясо и птица', 'Хлебобулочные', 'Овощи и фрукты', 'Напитки', 'Прочее'];

export default function ProductForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!title.trim() || title.trim().length < 2) newErrors.title = 'Название должно содержать минимум 2 символа';
    if (!amount || Number(amount) <= 0) newErrors.amount = 'Количество должно быть больше 0';
    if (!category) newErrors.category = 'Выберите категорию';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: Number(amount),
      category,
      isBought: false
    });

    setTitle('');
    setAmount('');
    setCategory('');
    setErrors({});
  };

  const isValid = !errors.title && !errors.amount && !errors.category && title.trim().length >= 2 && Number(amount) > 0 && category;

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="title">Название продукта</label>
          <input
            id="title"
            className="form-input"
            type="text"
            value={title}
            onChange={(e) => { setTitle(e.target.value); if(errors.title) setErrors(p => ({...p, title: undefined})); }}
            placeholder="Например: Молоко"
          />
          <span className="form-error">{errors.title}</span>
        </div>

        <div className="form-group">
          <label htmlFor="amount">Количество</label>
          <input
            id="amount"
            className="form-input"
            type="number"
            min="1"
            value={amount}
            onChange={(e) => { setAmount(e.target.value); if(errors.amount) setErrors(p => ({...p, amount: undefined})); }}
            placeholder="1"
          />
          <span className="form-error">{errors.amount}</span>
        </div>

        <div className="form-group">
          <label htmlFor="category">Категория</label>
          <select
            id="category"
            className="form-select"
            value={category}
            onChange={(e) => { setCategory(e.target.value); if(errors.category) setErrors(p => ({...p, category: undefined})); }}
          >
            <option value="">Выберите...</option>
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <span className="form-error">{errors.category}</span>
        </div>

        <button className="form-submit" type="submit" disabled={!isValid}>Добавить</button>
      </div>
    </form>
  );
}