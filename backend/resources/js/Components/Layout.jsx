import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Instagram, Facebook, Phone } from 'lucide-react';

export default function Layout({ children }) {
    const { auth } = usePage().props;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cart, setCart] = useState([]);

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
        const newCart = cart.filter(item => item.id !== id);
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('cart-updated'));
    };

    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans">
            {/* Announcement Bar */}
            <div className="bg-black text-white py-2 text-center text-xs tracking-widest uppercase">
                Livraison gratuite partout au Maroc à partir de 500 DH
            </div>

            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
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
                            <Link href="/" className="text-2xl font-serif font-bold tracking-tighter text-black">
                                MOUTII<span className="text-gold-600">PARFUMS</span>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden sm:flex space-x-8">
                            <Link href="/" className="text-sm font-medium hover:text-gold-600 transition-colors uppercase tracking-widest">Accueil</Link>
                            <Link href="/shop" className="text-sm font-medium hover:text-gold-600 transition-colors uppercase tracking-widest">Boutique</Link>
                            <Link href="/shop?category=homme" className="text-sm font-medium hover:text-gold-600 transition-colors uppercase tracking-widest">Homme</Link>
                            <Link href="/shop?category=femme" className="text-sm font-medium hover:text-gold-600 transition-colors uppercase tracking-widest">Femme</Link>
                        </nav>

                        {/* Icons */}
                        <div className="flex items-center space-x-4">
                            <button className="p-2 hover:text-gold-600 transition-colors">
                                <Search className="w-5 h-5" />
                            </button>
                            <button onClick={() => setIsCartOpen(true)} className="p-2 hover:text-gold-600 transition-colors relative">
                                <ShoppingBag className="w-5 h-5" />
                                {cart.length > 0 && (
                                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-gold-600 rounded-full">
                                        {cart.length}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Drawer */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-[100] sm:hidden">
                    <div className="fixed inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)}></div>
                    <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-xl flex flex-col p-6">
                        <div className="flex justify-between items-center mb-8">
                            <span className="font-serif font-bold text-xl">MOUTII</span>
                            <button onClick={() => setIsMenuOpen(false)}><X className="w-6 h-6" /></button>
                        </div>
                        <nav className="flex flex-col space-y-6">
                            <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium border-b border-gray-100 pb-2">Accueil</Link>
                            <Link href="/shop" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium border-b border-gray-100 pb-2">Boutique</Link>
                            <Link href="/shop?category=homme" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium border-b border-gray-100 pb-2">Homme</Link>
                            <Link href="/shop?category=femme" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium border-b border-gray-100 pb-2">Femme</Link>
                        </nav>
                    </div>
                </div>
            )}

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
                                    <Link href="/shop" onClick={() => setIsCartOpen(false)} className="mt-4 text-gold-600 underline">Continuer vos achats</Link>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {cart.map((item) => (
                                        <div key={item.id} className="flex space-x-4 border-b border-gray-50 pb-6">
                                            <div className="w-20 h-20 bg-gray-50 flex-shrink-0">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-grow">
                                                <h3 className="text-sm font-bold uppercase">{item.name}</h3>
                                                <p className="text-xs text-gray-500 mb-2">{item.quantity} x {item.price} DH</p>
                                                <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-500 hover:underline">Supprimer</button>
                                            </div>
                                            <div className="text-sm font-bold">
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
                                    href="/checkout"
                                    className="w-full bg-black text-white py-4 uppercase tracking-[0.2em] font-bold text-center block hover:bg-gold-700 transition-colors"
                                    onClick={() => setIsCartOpen(false)}
                                >
                                    Commander
                                </Link>
                                <p className="text-[10px] text-center text-gray-400 mt-4 uppercase tracking-wider">Paiement à la livraison disponible</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main>{children}</main>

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
                                <Instagram className="w-5 h-5 hover:text-gold-500 cursor-pointer transition-colors" />
                                <Facebook className="w-5 h-5 hover:text-gold-500 cursor-pointer transition-colors" />
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Navigation</h4>
                            <ul className="space-y-4 text-gray-400 text-sm">
                                <li><Link href="/" className="hover:text-white transition-colors">Accueil</Link></li>
                                <li><Link href="/shop" className="hover:text-white transition-colors">Boutique</Link></li>
                                <li><Link href="/shop?category=homme" className="hover:text-white transition-colors">Homme</Link></li>
                                <li><Link href="/shop?category=femme" className="hover:text-white transition-colors">Femme</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Support</h4>
                            <ul className="space-y-4 text-gray-400 text-sm">
                                <li><Link href="#" className="hover:text-white transition-colors">Contactez-nous</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Livraison</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Politique de retour</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">FAQ</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Contact</h4>
                            <div className="flex items-center space-x-3 text-gray-400 text-sm mb-4">
                                <Phone className="w-4 h-4" />
                                <span>+212 600 000 000</span>
                            </div>
                            <p className="text-gray-400 text-sm">Casablanca, Maroc</p>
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
