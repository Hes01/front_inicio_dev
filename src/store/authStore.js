import { create } from 'zustand';

const useAuthStore = create((set) => ({
    user: null,
    isAuthenticated: false,
    token: localStorage.getItem('token') || null,

    // Acción para iniciar sesión
    login: (userData, token) => {
        // En un caso real, el rol vendría del backend. Aquí lo simularemos o lo tomaremos de userData.
        // userData debería ser objeto: { name: '...', email: '...', role: 'admin' | 'user' }
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData)); // Persistir usuario para verificación de rol al recargar
        set({ user: userData, isAuthenticated: true, token });
    },

    // Acción para cerrar sesión
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({ user: null, isAuthenticated: false, token: null });
    },

    // Inicializar estado de autenticación
    checkAuth: () => {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');

        if (token && userStr) {
            try {
                const user = JSON.parse(userStr);
                set({ isAuthenticated: true, token, user });
            } catch (e) {
                // Si falla el parseo, limpiar todo
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                set({ user: null, isAuthenticated: false, token: null });
            }
        }
    }
}));

export default useAuthStore;
