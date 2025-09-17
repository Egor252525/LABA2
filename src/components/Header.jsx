import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../styles/Header.css';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { getTotalItems } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className={`header ${theme}`}>
      <nav className="nav">
        <div className="nav-brand">
          <NavLink to="/" className="brand-link">
            Магазин электроники
          </NavLink>
        </div>
        
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'active' : ''}>
            Товары
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'active' : ''}>
            Корзина ({getTotalItems()})
          </NavLink>
          {user ? (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
                Dashboard
              </NavLink>
              <button onClick={logout} className="logout-btn">
                Выйти
              </button>
            </>
          ) : (
            <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>
              Авторизация
            </NavLink>
          )}
        </div>

        <button onClick={toggleTheme} className="theme-toggle">
          {theme === 'light' ? '🌙' : '🔆'}
        </button>
      </nav>
    </header>
  );
};

export default Header;
