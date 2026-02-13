import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const MainLayout = () => {
    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* El Sidebar maneja su propio ancho (width) y es 'sticky', 
                por lo que empujará el contenido 'flex-1' adyacente automáticamente 
                sin necesidad de levantar estado de ancho aqui. */}
            <Sidebar />

            {/* Área de contenido principal */}
            <main className="flex-1 w-full p-6 md:p-8 overflow-y-auto">
                <div className="max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
