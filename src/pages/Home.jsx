import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Добро пожаловать в магазин электроники!</h1>
        <p>Предоставим качественные товары</p>
        <Link to="/products" className="cta-button">
          Совершайте покупки прямо сейчас!
        </Link>
      </section>
    </div>
  );
};

export default Home;
