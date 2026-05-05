import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Phone, Mail, User, LogOut, ChevronDown, Package, Plus, Minus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

export default function Layout({ children }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cart, setCart] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(' https://projetparfums-production.up.railway.app/api/categories')
            .then(res => setCategories(res.data.categories))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    // Load cart from localStorage
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }

        const handleCartUpdate = () => {
            const updatedCart = localStorage.getItem('cart');
            if (updatedCart) setCart(JSON.parse(updatedCart));
        };

        window.addEventListener('cart-updated', handleCartUpdate);
        return () => window.removeEventListener('cart-updated', handleCartUpdate);
    }, []);

    const removeFromCart = (id) => {
        const newCart = cart.filter(item => String(item.id) !== String(id));
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('cart-updated'));
    };

    const updateQuantity = (id, newQty) => {
        const newCart = cart.map(item => {
            if (String(item.id) === String(id)) {
                const maxStock = item.stock !== undefined ? item.stock : 999;
                return { ...item, quantity: Math.max(1, Math.min(maxStock, newQty)) };
            }
            return item;
        });
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('cart-updated'));
    };

    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden flex flex-col">
            <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Mobile Menu Toggle */}
                        <div className="flex items-center sm:hidden">
                            <button onClick={() => setIsMenuOpen(true)} className="p-2">
                                <Menu className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center">
                            <Link to="/" className="text-2xl font-serif font-bold tracking-tighter text-black">
                                MOUTII<span className="text-gold-600">PARFUMS</span>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden sm:flex space-x-10 items-center h-full">
                            <Link to="/" className="text-[11px] font-bold hover:text-gold-600 transition-colors uppercase tracking-[0.2em]">Accueil</Link>

                            <div className="relative group h-full flex items-center">
                                <Link to="/shop" className="text-[11px] font-bold hover:text-gold-600 transition-colors uppercase tracking-[0.2em] flex items-center gap-1">
                                    Nos Collections <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform" />
                                </Link>
                                <div className="absolute left-0 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                                    <div className="bg-white border border-gray-100 rounded-2xl shadow-2xl p-4 w-72 overflow-hidden transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                        <div className="grid grid-cols-1 gap-1">
                                            <Link to="/shop" className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.1em] hover:bg-gold-50 hover:text-gold-600 rounded-xl transition-colors border-b border-gray-50 mb-1">
                                                Toute la boutique
                                            </Link>
                                            {loading ? (
                                                [1, 2, 3].map(i => <div key={i} className="px-5 py-3 h-10 bg-gray-100 animate-pulse rounded-xl mb-1"></div>)
                                            ) : (
                                                categories.map(cat => (
                                                    <Link key={cat.id} to={`/shop?category=${cat.slug}`} className="px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] hover:bg-gold-50 hover:text-gold-600 rounded-xl transition-colors">
                                                        {cat.name}
                                                    </Link>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {user && (
                                <Link to="/orders" className="text-[11px] font-bold hover:text-gold-600 transition-colors uppercase tracking-[0.2em] flex items-center gap-2">
                                    <Package className="w-3.5 h-3.5" /> Mes Commandes
                                </Link>
                            )}
                        </nav>

                        {/* Icons */}
                        <div className="flex items-center space-x-2">
                            <button onClick={() => setIsCartOpen(true)} className="p-2 hover:text-gold-600 transition-colors relative">
                                <ShoppingBag className="w-5 h-5" />
                                {cart.length > 0 && (
                                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-gold-600 rounded-full">
                                        {cart.length}
                                    </span>
                                )}
                            </button>
                            {/* Auth */}
                            {user ? (
                                <div className="relative group">
                                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 hover:border-gray-400 transition-all text-sm font-medium">
                                        <User className="w-4 h-4" />
                                        <span className="hidden sm:block max-w-[80px] truncate">{user.name.split(' ')[0]}</span>
                                    </button>
                                    <div className="absolute right-0 top-full mt-2 w-44 bg-white border border-gray-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                        <div className="px-4 py-3 border-b border-gray-50">
                                            <p className="text-xs font-bold text-gray-800 truncate">{user.name}</p>
                                            <p className="text-xs text-gray-400 truncate">{user.email}</p>
                                        </div>
                                        <Link to="/orders" className="flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-50">
                                            <Package className="w-4 h-4" /> Mes Commandes
                                        </Link>
                                        {Boolean(user.is_admin) && (
                                            <Link to="/admin" className="block w-full text-left px-4 py-2 text-sm text-gold-600 hover:bg-gold-50 transition-colors font-bold border-b border-gray-50">
                                                ⚙️ Administration
                                            </Link>
                                        )}
                                        <button onClick={() => { logout(); navigate('/'); }}
                                            className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors rounded-b-xl">
                                            <LogOut className="w-4 h-4" /> Se déconnecter
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <Link to="/login" className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-gray-800 transition-all">
                                    <User className="w-3.5 h-3.5" /> Connexion
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Drawer */}
            <div className={`fixed inset-0 z-[100] transition-all duration-500 ${isMenuOpen ? 'visible' : 'invisible'}`}>
                <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsMenuOpen(false)}></div>
                <div className={`absolute inset-y-0 left-0 w-[80%] max-w-[320px] bg-white shadow-2xl transition-transform duration-500 flex flex-col ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
                        <span className="font-serif font-bold text-2xl tracking-tighter">MOUTII<span className="text-gold-600">PARFUMS</span></span>
                        <button onClick={() => setIsMenuOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:bg-gold-600 transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    
                    <nav className="flex-1 overflow-y-auto py-8 px-6 space-y-1">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4 px-2">Navigation</p>
                        <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 py-4 px-4 text-sm font-bold uppercase tracking-widest hover:bg-gold-50 hover:text-gold-600 rounded-xl transition-all border-b border-gray-50">
                            Accueil
                        </Link>
                        <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 py-4 px-4 text-sm font-bold uppercase tracking-widest hover:bg-gold-50 hover:text-gold-600 rounded-xl transition-all border-b border-gray-50">
                            Boutique
                        </Link>
                        
                        {user && (
                            <Link to="/orders" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 py-4 px-4 text-sm font-bold uppercase tracking-widest hover:bg-gold-50 hover:text-gold-600 rounded-xl transition-all border-b border-gray-50 text-gold-600">
                                <Package className="w-5 h-5" /> Mes Commandes
                            </Link>
                        )}

                        <div className="pt-8">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4 px-2">Collections</p>
                            <div className="grid grid-cols-1 gap-2">
                                {loading ? (
                                    [1, 2, 3, 4].map(i => <div key={i} className="h-12 bg-gray-100 animate-pulse rounded-xl"></div>)
                                ) : (
                                    categories.map(cat => (
                                        <Link key={cat.id} to={`/shop?category=${cat.slug}`} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 py-3 px-4 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white rounded-xl transition-all">
                                            {cat.name}
                                        </Link>
                                    ))
                                )}
                            </div>
                        </div>
                    </nav>

                    <div className="p-6 border-t border-gray-50 bg-gray-50/50">
                        {user ? (
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 mb-4 p-2">
                                    <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="text-xs font-bold truncate">{user.name}</p>
                                        <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                                    </div>
                                </div>
                                <button onClick={() => { logout(); navigate('/'); setIsMenuOpen(false); }} className="w-full flex items-center justify-center gap-2 py-4 text-red-600 font-bold uppercase tracking-widest text-xs border border-red-100 rounded-xl hover:bg-red-50 transition-all">
                                    <LogOut className="w-4 h-4" /> Se déconnecter
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" onClick={() => setIsMenuOpen(false)} className="w-full flex items-center justify-center gap-2 py-4 bg-black text-white font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-gold-600 transition-all">
                                <User className="w-4 h-4" /> Connexion
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Cart Drawer */}
            {isCartOpen && (
                <div className="fixed inset-0 z-[100]">
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
                    <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-xl font-serif font-bold uppercase tracking-widest">Votre Panier</h2>
                            <button onClick={() => setIsCartOpen(false)}><X className="w-6 h-6 hover:rotate-90 transition-transform" /></button>
                        </div>

                        <div className="flex-grow overflow-y-auto p-6">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                                    <ShoppingBag className="w-16 h-16 mb-4 opacity-20" />
                                    <p className="text-lg">Votre panier est vide</p>
                                    <Link to="/shop" onClick={() => setIsCartOpen(false)} className="mt-4 text-gold-600 underline">Continuer vos achats</Link>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {cart.map((item) => (
                                        <div key={item.id} className="flex space-x-4 border-b border-gray-50 pb-6">
                                            <div className="w-20 h-20 bg-gray-50 flex-shrink-0 rounded-xl overflow-hidden">
                                                <img loading="lazy" src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-grow">
                                                <h3 className="text-sm font-bold uppercase tracking-wider mb-1">{item.name}</h3>
                                                <p className="text-xs text-gold-600 font-bold mb-3">{item.price} DH</p>
                                                
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-8">
                                                        <button 
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className="px-2 hover:bg-gray-100 transition-colors border-r border-gray-200"
                                                        >
                                                            <Minus className="w-3 h-3" />
                                                        </button>
                                                        <span className="px-3 text-xs font-bold">{item.quantity}</span>
                                                        <button 
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className="px-2 hover:bg-gray-100 transition-colors border-l border-gray-200"
                                                        >
                                                            <Plus className="w-3 h-3" />
                                                        </button>
                                                    </div>
                                                    <button onClick={() => removeFromCart(item.id)} className="text-[10px] uppercase tracking-widest font-bold text-red-400 hover:text-red-600 transition-colors">Supprimer</button>
                                                </div>
                                                {item.stock !== undefined && item.quantity >= item.stock && (
                                                    <p className="text-[9px] text-orange-500 font-bold uppercase mt-2">Stock maximum atteint</p>
                                                )}
                                            </div>
                                            <div className="text-sm font-bold text-black whitespace-nowrap">
                                                {(item.price * item.quantity).toFixed(2)} DH
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div className="p-6 border-t border-gray-100 bg-gray-50">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-gray-600 uppercase tracking-widest text-sm">Sous-total</span>
                                    <span className="text-xl font-bold">{cartTotal.toFixed(2)} DH</span>
                                </div>
                                <Link
                                    to={user ? "/checkout" : "/login"}
                                    className="w-full bg-black text-white py-4 uppercase tracking-[0.2em] font-bold text-center block hover:bg-gold-700 transition-colors"
                                    onClick={() => setIsCartOpen(false)}
                                >
                                    {user ? "Commander" : "Connectez-vous pour commander"}
                                </Link>
                                <p className="text-[10px] text-center text-gray-400 mt-4 uppercase tracking-wider">Paiement à la livraison disponible</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="pt-20">{children}</main>

            {/* Footer */}
            <footer className="bg-black text-white pt-20 pb-10 mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        <div className="col-span-1 md:col-span-1">
                            <h3 className="text-2xl font-serif font-bold mb-6">MOUTII<span className="text-gold-500">PARFUMS</span></h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                L'art de la parfumerie fine. Des fragrances uniques conçues pour sublimer votre présence au quotidien.
                            </p>
                            <div className="flex space-x-4">
                                <span className="hover:text-gold-500 cursor-pointer transition-colors">IG</span>
                                <span className="hover:text-gold-500 cursor-pointer transition-colors">FB</span>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Navigation</h4>
                            <ul className="space-y-4 text-gray-400 text-sm">
                                <li><Link to="/" className="hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px]">Accueil</Link></li>
                                <li><Link to="/shop" className="hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px]">Boutique</Link></li>
                                <li><Link to="/orders" className="hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px]">Mes Commandes</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Collections</h4>
                            <ul className="space-y-4 text-gray-400 text-sm">
                                {categories.map(cat => (
                                    <li key={cat.id}>
                                        <Link to={`/shop?category=${cat.slug}`} className="hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px]">
                                            {cat.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Contact</h4>
                            <div className="flex flex-col space-y-4">
                                <div className="flex items-center space-x-3 text-gray-400 text-sm">
                                    <Phone className="w-4 h-4 text-gold-500" />
                                    <a href="tel:0663894748" className="hover:text-gold-500 transition-colors">0663894748</a>
                                </div>
                                <div className="flex items-center space-x-3 text-gray-400 text-sm">
                                    <Mail className="w-4 h-4 text-gold-500" />
                                    <a href="mailto:abdooomoutiii@gmail.com" className="hover:text-gold-500 transition-colors">abdooomoutiii@gmail.com</a>
                                </div>
                                <p className="text-gray-400 text-sm pt-2">Casablanca, Maroc</p>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 pt-10 text-center text-xs text-gray-500 tracking-widest uppercase">
                        © {new Date().getFullYear()} MOUTII PARFUMS. TOUS DROITS RÉSERVÉS.
                    </div>
                </div>
            </footer>
        </div>
    );
}
