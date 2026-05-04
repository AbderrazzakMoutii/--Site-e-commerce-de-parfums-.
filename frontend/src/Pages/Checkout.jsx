import Layout from '../Components/Layout';
import { useState, useEffect } from 'react';
import { ShoppingBag, CreditCard, Truck } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Alert from '../utils/Alert';

export default function Checkout() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [cart, setCart] = useState([]);
    const [form, setForm] = useState({
        name: '', email: '', phone: '', address: ''
    });

    useEffect(() => {
        setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
        if (user) {
            setForm(f => ({ ...f, name: user.name, email: user.email }));
        }
    }, [user]);

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const [isProcessing, setIsProcessing] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isProcessing || cart.length === 0) return;
        
        setIsProcessing(true);
        try {
            await axios.post('https://projetparfums-production.up.railway.app/api/checkout', {
                customer_name: form.name,
                customer_email: form.email,
                customer_phone: form.phone,
                customer_address: form.address,
                cart: cart
            });
            localStorage.removeItem('cart');
            Alert.success('Commande reçue ! Merci de votre confiance.');
            navigate('/');
        } catch (error) {
            console.error('Erreur lors de la commande', error);
            const msg = error.response?.data?.message || 'Une erreur est survenue lors de la commande.';
            Alert.error(msg);
            setIsProcessing(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
                <h1 className="text-2xl sm:text-3xl font-serif font-bold uppercase mb-8 sm:mb-12 text-center sm:text-left">Finaliser la commande</h1>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 items-start">
                    {/* Order Summary - Mobile First for better UX */}
                    <div className="lg:col-span-1 lg:order-2 space-y-6">
                        <div className="bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
                            <h2 className="font-bold uppercase tracking-widest mb-6 pb-4 border-b border-gray-200 text-sm">Résumé de la commande</h2>
                            <div className="max-h-[400px] overflow-y-auto pr-2 space-y-4 mb-6">
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between items-center text-xs sm:text-sm uppercase tracking-wide group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-white rounded-lg overflow-hidden border border-gray-100">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <span className="font-medium">{item.name} <span className="text-gray-400">x {item.quantity}</span></span>
                                        </div>
                                        <span className="font-bold">{item.price * item.quantity} DH</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-gray-200 pt-6 flex justify-between items-center font-bold text-xl sm:text-2xl tracking-tighter">
                                <span className="text-sm font-serif uppercase tracking-widest text-gray-500">Total</span>
                                <span className="text-gold-600">{total} DH</span>
                            </div>
                        </div>

                        <div className="hidden lg:block bg-gold-50/50 p-6 rounded-2xl border border-gold-100">
                            <p className="text-[10px] uppercase tracking-widest font-bold text-gold-600 mb-2">Besoin d'aide ?</p>
                            <p className="text-xs text-gray-600">Contactez notre support VIP au 06 63 89 47 48 pour toute assistance immédiate.</p>
                        </div>
                    </div>

                    {/* Checkout Form */}
                    <form onSubmit={handleSubmit} className="lg:col-span-2 lg:order-1 space-y-6 sm:space-y-8 bg-white p-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Nom Complet</label>
                                <input type="text" placeholder="Ex: Ahmed Mansouri" required value={form.name} className="w-full bg-gray-50/50 border border-gray-200 p-4 sm:p-5 rounded-2xl focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all text-sm sm:text-base" onChange={e => setForm({ ...form, name: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Email</label>
                                <input type="email" placeholder="votre@email.com" required value={form.email} className="w-full bg-gray-50/50 border border-gray-200 p-4 sm:p-5 rounded-2xl focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all text-sm sm:text-base" onChange={e => setForm({ ...form, email: e.target.value })} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Téléphone (WhatsApp de préférence)</label>
                            <input type="tel" placeholder="06 00 00 00 00" required value={form.phone} className="w-full bg-gray-50/50 border border-gray-200 p-4 sm:p-5 rounded-2xl focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all text-sm sm:text-base font-bold tracking-widest" onChange={e => setForm({ ...form, phone: e.target.value })} />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">Adresse de livraison complète</label>
                            <textarea placeholder="Quartier, Rue, Numéro d'appartement, Ville..." required value={form.address} className="w-full bg-gray-50/50 border border-gray-200 p-4 sm:p-5 rounded-2xl focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all h-32 text-sm sm:text-base resize-none" onChange={e => setForm({ ...form, address: e.target.value })}></textarea>
                        </div>

                        <div className="bg-gray-900 p-6 sm:p-8 rounded-2xl border border-gold-500/30 flex items-center space-x-4 sm:space-x-6 group">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gold-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Truck className="text-white w-6 h-6 sm:w-8 sm:h-8" />
                            </div>
                            <div>
                                <span className="font-bold uppercase text-[10px] sm:text-xs tracking-[0.2em] text-gold-500 block mb-1">Méthode de Paiement</span>
                                <span className="text-white text-sm sm:text-lg font-medium">Paiement Cash à la Livraison (COD)</span>
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isProcessing}
                            className={`w-full py-5 sm:py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-xs sm:text-sm shadow-xl transition-all active:scale-[0.98] ${isProcessing ? 'bg-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gold-600 shadow-black/10'}`}
                        >
                            {isProcessing ? 'Traitement en cours...' : 'Confirmer la commande'}
                        </button>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
