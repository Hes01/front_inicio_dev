import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const ProtectedRoute = ({ allowedRoles = [] }) => {
    const { isAuthenticated, user } = useAuthStore();
    const location = useLocation();

    // 1. Verificar autenticación
    if (!isAuthenticated) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    // 2. Verificar roles (RBAC opcional)
    // Si se proporciona allowedRoles y no está vacío, verificar si el usuario tiene permiso
    if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
        // Lógica de usuario: redirigir a página no autorizada o dashboard
        // Por ahora, redirigir al dashboard como fallback
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
