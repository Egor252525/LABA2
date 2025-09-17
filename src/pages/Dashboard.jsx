import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-content">
        <h2>Ваша учётная запись</h2>
        <p>Email: {user.email}</p>
        
      </div>
    </div>
  );
};

export default Dashboard;