import { QueryClient } from '@tanstack/react-query';

// configuración específica del query client
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1, // Reintentar solicitudes fallidas una vez
            staleTime: 1000 * 60 * 5, // Los datos se consideran obsoletos después de 5 minutos
            refetchOnWindowFocus: false, // No recargar al enfocar la ventana por defecto
        },
    },
});
