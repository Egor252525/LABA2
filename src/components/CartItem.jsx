import { useCart } from '../context/CartContext';
import '../styles/CartItem.css';

const CartItem = ({ item }) => {
  const { removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <div className="item-info">
        <h4>{item.name}</h4>
        <p>₽{item.price}</p>
      </div>
      <div className="item-total">
        <p>₽{(item.price * item.quantity).toFixed(2)}</p>
        <button onClick={() => removeFromCart(item.id)}
           className="remove-btn"
        >Удалить
        </button>
      </div>
    </div>
  );
};

export default CartItem;
