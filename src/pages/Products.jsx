import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import '../styles/Products.css';

const Products = () => {
  const [products] = useState([
    {
      id: 1,
      name: 'Планшет',
      price: 111,
      image: ''
    },
    {
      id: 2,
      name: 'MacBook Pro',
      price: 1999,
      image: ''
    },
    {
      id: 3,
      name: 'Наушники Redmi',
      price: 1000,
      image: ''
    },
    {
      id: 4,
      name: 'Apple Watch',
      price: 3333,
      image: ''
    },
    {
      id: 5,
      name: 'Телефон Redmi',
      price: 999,
      image: ''
    }
  ]);

  return (
    <div className="products-page">
      <h1>Наши товары</h1>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
