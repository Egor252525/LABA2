import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';
import '../styles/Cart.css';

const Cart = () => {
  const { items, getTotalPrice} = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <h1>Ваша корзина</h1>
        <p>Корзина пуста...</p>
        <button onClick={() => navigate('/products')} className="continue-shopping">
          Сделать покупку
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Ваша корзина</h1>
      <div className="cart-items">
        {items.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      <div className="cart-summary">
        <h2>Сумма: ₽{getTotalPrice().toFixed(2)}</h2>
        <div className="cart-actions">
        </div>
      </div>
    </div>
  );
};

export default Cart;
