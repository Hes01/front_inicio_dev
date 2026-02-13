import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Home from '../pages/Home';
import Configuration from '../pages/Configuration';
import AuthLayout from '../layouts/AuthLayout';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from './ProtectedRoute';
import useAuthStore from '../store/authStore';

const PublicRoute = ({ children }) => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }
    return children;
}

const AppRoutes = () => {
    return (
        <Routes>
            {/* Rutas Públicas */}
            <Route element={<AuthLayout />}>
                <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            </Route>

            {/* Rutas Protegidas (Todos los usuarios autenticados) */}
            <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/inicio" element={<Home />} />

                    {/* Ejemplo de Ruta Basada en Roles: Configuración */}
                    {/* Puedes restringir esto anidándolo bajo <ProtectedRoute allowedRoles={['admin']} /> si es necesario después */}
                    <Route path="/configuracion" element={<Configuration />} />
                </Route>
            </Route>

            {/* Ruta por defecto */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

export default AppRoutes;
