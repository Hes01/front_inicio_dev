import useAuthStore from './store/authStore';
import AppRoutes from './routes/AppRoutes';

function App() {
  const checkAuth = useAuthStore((state) => state.checkAuth);

  // Verificar token en carga inicial
  if (!useAuthStore.getState().isAuthenticated) {
    checkAuth();
  }

  return (
    <AppRoutes />
  );
}

export default App;
