import { Link } from 'react-router-dom';
import { X, ShoppingBag, Minus, Plus } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, updateQuantity, removeFromCart, cartTotal, user }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100]">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
            <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-xl font-serif font-bold uppercase tracking-widest">Votre Panier</h2>
                    <button onClick={onClose} aria-label="Fermer le panier"><X className="w-6 h-6 hover:rotate-90 transition-transform" /></button>
                </div>

                <div className="flex-grow overflow-y-auto p-6">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400">
                            <ShoppingBag className="w-16 h-16 mb-4 opacity-20" />
                            <p className="text-lg">Votre panier est vide</p>
                            <Link to="/shop" onClick={onClose} className="mt-4 text-gold-600 underline">Continuer vos achats</Link>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {cart.map((item) => (
                                <div key={item.id} className="flex space-x-4 border-b border-gray-50 pb-6">
                                    <div className="w-20 h-20 bg-gray-50 flex-shrink-0 rounded-xl overflow-hidden">
                                        <img 
                                            loading="lazy" 
                                            src={item.image.replace('/object/public/', '/render/image/public/')} 
                                            alt={item.name} 
                                            className="w-full h-full object-cover" 
                                        />
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className="text-sm font-bold uppercase tracking-wider mb-1">{item.name}</h3>
                                        <p className="text-xs text-gold-700 font-bold mb-3">{item.price} DH</p>
                                        
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-8">
                                                <button 
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="px-2 hover:bg-gray-100 transition-colors border-r border-gray-200"
                                                    aria-label="Diminuer la quantité"
                                                >
                                                    <Minus className="w-3 h-3" />
                                                </button>
                                                <span className="px-3 text-xs font-bold">{item.quantity}</span>
                                                <button 
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="px-2 hover:bg-gray-100 transition-colors border-l border-gray-200"
                                                    aria-label="Augmenter la quantité"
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
                            onClick={onClose}
                        >
                            {user ? "Commander" : "Connectez-vous pour commander"}
                        </Link>
                        <p className="text-[10px] text-center text-gray-400 mt-4 uppercase tracking-wider">Paiement à la livraison disponible</p>
                    </div>
                )}
            </div>
        </div>
    );
}
