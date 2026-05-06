import { Link } from 'react-router-dom';
import { X, Package, LogOut, User } from 'lucide-react';

export default function MobileMenu({ isOpen, onClose, user, logout, navigate, categories, loading }) {
    return (
        <div className={`fixed inset-0 z-[100] transition-all duration-500 ${isOpen ? 'visible' : 'invisible'}`}>
            <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={onClose}></div>
            <div className={`absolute inset-y-0 left-0 w-[80%] max-w-[320px] bg-white shadow-2xl transition-transform duration-500 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
                    <span className="font-serif font-bold text-2xl tracking-tighter">MOUTII<span className="text-gold-700">PARFUMS</span></span>
                    <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:bg-gold-600 transition-colors" aria-label="Fermer le menu">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                
                <nav className="flex-1 overflow-y-auto py-8 px-6 space-y-1">
                    <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] mb-4 px-2">Navigation</p>
                    <Link to="/" onClick={onClose} className="flex items-center gap-4 py-4 px-4 text-sm font-bold uppercase tracking-widest hover:bg-gold-50 hover:text-gold-600 rounded-xl transition-all border-b border-gray-50">
                        Accueil
                    </Link>
                    <Link to="/shop" onClick={onClose} className="flex items-center gap-4 py-4 px-4 text-sm font-bold uppercase tracking-widest hover:bg-gold-50 hover:text-gold-600 rounded-xl transition-all border-b border-gray-50">
                        Boutique
                    </Link>
                    
                    {user && (
                        <Link to="/orders" onClick={onClose} className="flex items-center gap-4 py-4 px-4 text-sm font-bold uppercase tracking-widest hover:bg-gold-50 hover:text-gold-600 rounded-xl transition-all border-b border-gray-50 text-gold-600">
                            <Package className="w-5 h-5" /> Mes Commandes
                        </Link>
                    )}

                    <div className="pt-8">
                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] mb-4 px-2">Collections</p>
                        <div className="grid grid-cols-1 gap-2">
                            {loading ? (
                                [1, 2, 3, 4].map(i => <div key={i} className="h-12 bg-gray-100 animate-pulse rounded-xl"></div>)
                            ) : (
                                categories.map(cat => (
                                    <Link key={cat.id} to={`/shop?category=${cat.slug}`} onClick={onClose} className="flex items-center gap-4 py-3 px-4 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white rounded-xl transition-all">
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
                            <button onClick={() => { logout(); navigate('/'); onClose(); }} className="w-full flex items-center justify-center gap-2 py-4 text-red-600 font-bold uppercase tracking-widest text-xs border border-red-100 rounded-xl hover:bg-red-50 transition-all">
                                <LogOut className="w-4 h-4" /> Se déconnecter
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" onClick={onClose} className="w-full flex items-center justify-center gap-2 py-4 bg-black text-white font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-gold-600 transition-all">
                            <User className="w-4 h-4" /> Connexion
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
