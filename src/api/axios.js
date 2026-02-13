import axios from 'axios';

// Crear una instancia centralizada de axios
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api', // Fallback por defecto
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor de solicitud para agregar token de autenticación
api.interceptors.request.use(
    (config) => {
        // La lógica para agregar el token irá aquí después, ej. desde localStorage o Zustand
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor de respuesta para manejar errores globalmente (opcional)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Manejar errores 401/403 globalmente si es necesario
        if (error.response?.status === 401) {
            // Aquí se podría limpiar el almacenamiento o redirigir
            console.warn('Unauthorized access');
        }
        return Promise.reject(error);
    }
);

export default api;
