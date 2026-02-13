import React, { useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import useAuthStore from '../store/authStore';
import {
    LayoutDashboard,
    ChevronLeft,
    LogOut,
    Menu,
    ChevronDown,
    ChevronUp,
    Home,
    Settings
} from "lucide-react";

// Componente Sidebar Re-factorizado
export const Sidebar = () => {
    // Estado local para controlar si el sidebar está expandido o no
    const [isOpen, setIsOpen] = useState(true);
    // Estado para el sub-menú de usuario
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    // Obtenemos datos del usuario y función de logout del store global
    const { user, logout } = useAuthStore();
    const location = useLocation();

    // Función para alternar la visibilidad del sidebar
    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    // Función para alternar el menú de usuario
    const toggleUserMenu = () => {
        setUserMenuOpen(!userMenuOpen);
    };

    // Función auxiliar para obtener iniciales del usuario
    const getUserInitials = (name) => {
        if (!name) return "U";
        return name.split(' ')
            .map(word => word.charAt(0))
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    // Definición de enlaces de navegación memorizados
    const navigationLinks = useMemo(() => [
        { label: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
        { label: "Inicio", icon: Home, to: "/inicio" },
    ], []);

    return (
        <aside
            className={`h-screen bg-white sticky top-0 left-0 border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out z-50 ${isOpen ? 'w-64' : 'w-[70px]'
                }`}
        >
            {/* Encabezado del Sidebar con Logo y Botón de Toggle Integrado */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
                {/* Logo o Título (Visible solo expandido o ajustado) */}
                <div className={`flex items-center overflow-hidden whitespace-nowrap transition-all duration-300 ${isOpen ? 'w-auto opacity-100' : 'w-0 opacity-0'}`}>
                    <span className="font-bold text-lg text-purple-700">Negocio</span>
                </div>

                {/* Botón Hamburguesa / Toggle Integrado */}
                <button
                    onClick={toggleSidebar}
                    className="p-1.5 rounded-md hover:bg-gray-100 text-gray-600 transition-colors"
                    aria-label={isOpen ? "Contraer menú" : "Expandir menú"}
                >
                    {isOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Navegación Principal */}
            <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 custom-scrollbar">
                <ul className="space-y-1 px-2">
                    {navigationLinks.map((link) => {
                        const Icon = link.icon;
                        return (
                            <li key={link.to}>
                                <NavLink
                                    to={link.to}
                                    className={({ isActive }) => `
                                    flex items-center px-2.5 py-2.5 rounded-lg transition-all duration-200 group
                                    ${isActive
                                            ? 'bg-purple-50 text-purple-700'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-purple-600'
                                        }
                                `}
                                    title={!isOpen ? link.label : ''} // Tooltip nativo si está colapsado
                                >
                                    <span className={`flex-shrink-0 ${isOpen ? '' : 'mx-auto'}`}>
                                        <Icon size={22} />
                                    </span>

                                    {/* Texto del enlace (oculto si está colapsado) */}
                                    <span className={`ml-3 text-sm font-medium whitespace-nowrap overflow-hidden transition-all duration-300 ${isOpen ? 'opacity-100 w-auto' : 'opacity-0 w-0 hidden'
                                        }`}>
                                        {link.label}
                                    </span>
                                </NavLink>
                            </li>
                        )
                    })}
                </ul>
            </nav>

            {/* Pie del Sidebar / Sección de Usuario */}
            <div className="border-t border-gray-200 p-2">
                <div className={`
                relative rounded-xl transition-all duration-300 overflow-hidden
                ${isOpen ? 'bg-gradient-to-r from-purple-600 to-indigo-600 shadow-md' : 'bg-transparent'}
            `}>
                    <button
                        onClick={isOpen ? toggleUserMenu : undefined}
                        className={`
                        w-full flex items-center p-2 transition-colors
                        ${isOpen ? 'justify-between hover:bg-white/10' : 'justify-center hover:bg-gray-100 rounded-lg'}
                    `}
                    >
                        <div className="flex items-center">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                                {getUserInitials(user?.name || "Usuario")}
                            </div>

                            {isOpen && (
                                <div className="ml-3 text-left">
                                    <p className="text-sm font-semibold text-white leading-none">{user?.name || "Usuario"}</p>
                                    <p className="text-xs text-indigo-100 mt-0.5">Admin</p>
                                </div>
                            )}
                        </div>

                        {isOpen && (
                            <div className="text-white/80">
                                {userMenuOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </div>
                        )}
                    </button>

                    {/* Dropdown de Usuario / Logout (Solo visible si sidebar expandido) */}
                    <div className={`
                    transition-all duration-300 overflow-hidden bg-white/10 backdrop-blur-sm
                    ${isOpen && userMenuOpen ? 'max-h-32 opacity-100 mt-1 border-t border-white/10' : 'max-h-0 opacity-0'}
                 `}>
                        <NavLink
                            to="/configuracion"
                            className="w-full flex items-center px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors"
                        >
                            <Settings size={16} className="mr-2" />
                            Configuración
                        </NavLink>
                        <button
                            onClick={logout}
                            className="w-full flex items-center px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors"
                        >
                            <LogOut size={16} className="mr-2" />
                            Cerrar Sesión
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
