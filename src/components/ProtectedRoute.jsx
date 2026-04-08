import { Navigate } from 'react-router-dom';
import { getSession } from '../session.js';

function ProtectedRoute({ children }) {
  const user = getSession();
  return user ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
