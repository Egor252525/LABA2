import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-card">
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-price">₽{product.price}</p>
        <p className="product-description">{product.description}</p>
        <button onClick={handleAddToCart} className="add-to-cart-btn">
          Добавить в корзину
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
