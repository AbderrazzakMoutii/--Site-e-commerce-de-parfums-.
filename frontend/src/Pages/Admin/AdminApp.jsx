import React, { useState, lazy, Suspense } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
    LayoutDashboard, ShoppingBag, Layers, Package, Users as UsersIcon,
    LogOut, X, Menu
} from 'lucide-react';

// Lazy load admin views
const Dashboard = lazy(() => import('./Views/Dashboard'));
const Products = lazy(() => import('./Views/Products'));
const Categories = lazy(() => import('./Views/Categories'));
const Orders = lazy(() => import('./Views/Orders'));
const Users = lazy(() => import('./Views/Users'));

// ─── Sidebar ─────────────────────────────────────────────────
function Sidebar({ onLogout, isOpen, setIsOpen }) {
    const location = useLocation();
    const links = [
        { to: '/admin', label: 'Tableau de bord', icon: LayoutDashboard },
        { to: '/admin/products', label: 'Produits', icon: ShoppingBag },
        { to: '/admin/categories', label: 'Catégories', icon: Layers },
        { to: '/admin/orders', label: 'Commandes', icon: Package },
        { to: '/admin/users', label: 'Utilisateurs', icon: UsersIcon },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div className={`fixed inset-0 bg-black/60 z-40 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsOpen(false)}></div>

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-gray-900 text-white flex flex-col transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-6 border-b border-gray-800 flex items-center justify-between">
                    <h1 className="text-xl font-bold tracking-widest uppercase text-center w-full">
                        MOUTII <span className="text-yellow-500">Admin</span>
                    </h1>
                    <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 hover:bg-gray-800 rounded-lg">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {links.map(l => (
                        <Link
                            key={l.to}
                            to={l.to}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center gap-3 px-4 py-4 rounded-xl text-sm font-bold transition-all ${location.pathname === l.to
                                ? 'bg-yellow-500 text-gray-900 shadow-lg shadow-yellow-500/20'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                }`}
                        >
                            <l.icon className={`w-5 h-5 ${location.pathname === l.to ? 'text-gray-900' : 'text-yellow-500'}`} />
                            {l.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center gap-3 px-4 py-4 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
                    >
                        <LogOut className="w-5 h-5" />
                        Déconnexion
                    </button>
                </div>
            </aside>
        </>
    );
}

// ─── Main Admin App ──────────────────────────────────────────
export default function AdminApp() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar 
                onLogout={handleLogout} 
                isOpen={isSidebarOpen} 
                setIsOpen={setIsSidebarOpen} 
            />

            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Header */}
                <header className="bg-white border-b border-gray-200 h-20 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30 lg:hidden">
                    <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-gray-100 rounded-lg">
                        <Menu className="w-6 h-6" />
                    </button>
                    <h1 className="font-bold tracking-widest text-sm">MOUTII ADMIN</h1>
                    <div className="w-10"></div>
                </header>

                <main className="flex-1 overflow-x-hidden">
                    <Suspense fallback={
                        <div className="p-8 flex items-center justify-center min-h-[400px]">
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
                                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Chargement du module...</p>
                            </div>
                        </div>
                    }>
                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/products" element={<Products />} />
                            <Route path="/categories" element={<Categories />} />
                            <Route path="/orders" element={<Orders />} />
                            <Route path="/users" element={<Users />} />
                        </Routes>
                    </Suspense>
                </main>
            </div>
        </div>
    );
}
