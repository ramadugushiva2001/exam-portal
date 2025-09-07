import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Index = () => {
  const { user } = useAuth();
  
  // Redirect authenticated users to dashboard, others to login
  return user ? <Navigate to="/faculty-dashboard" replace /> : <Navigate to="/login" replace />;
};

export default Index;
