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

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('https://projetparfums-production.up.railway.app/api/checkout', {
            customer_name: form.name,
            customer_email: form.email,
            customer_phone: form.phone,
            customer_address: form.address,
            cart: cart
        }).then(() => {
            localStorage.removeItem('cart');
            Alert.success('Commande reçue ! Merci de votre confiance.');
            navigate('/');
        }).catch(error => {
            console.error('Erreur lors de la commande', error);
            Alert.error('Une erreur est survenue lors de la commande.');
        });
    };

    return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 py-12">
                <h1 className="text-3xl font-serif font-bold uppercase mb-12">Finaliser la commande</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <input type="text" placeholder="Nom complet" required value={form.name} className="w-full bg-gray-50/50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all" onChange={e => setForm({ ...form, name: e.target.value })} />
                        <input type="email" placeholder="Email" required value={form.email} className="w-full bg-gray-50/50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all" onChange={e => setForm({ ...form, email: e.target.value })} />
                        <input type="tel" placeholder="Téléphone" required value={form.phone} className="w-full bg-gray-50/50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all" onChange={e => setForm({ ...form, phone: e.target.value })} />
                        <textarea placeholder="Adresse de livraison" required value={form.address} className="w-full bg-gray-50/50 border border-gray-200 p-4 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all h-32" onChange={e => setForm({ ...form, address: e.target.value })}></textarea>
                        <div className="bg-gray-50 p-6 border border-gold-200 flex items-center space-x-4">
                            <CreditCard className="text-gold-600" />
                            <span className="font-bold uppercase text-xs tracking-widest">Paiement à la livraison (COD)</span>
                        </div>
                        <button type="submit" className="w-full bg-black text-white py-5 font-bold uppercase tracking-widest hover:bg-gold-700">Confirmer la commande</button>
                    </form>
                    <div className="bg-gray-50 p-8 h-fit">
                        <h2 className="font-bold uppercase tracking-widest mb-6 pb-4 border-b">Résumé</h2>
                        {cart.map(item => (
                            <div key={item.id} className="flex justify-between mb-4 text-sm uppercase">
                                <span>{item.name} x {item.quantity}</span>
                                <span>{item.price * item.quantity} DH</span>
                            </div>
                        ))}
                        <div className="border-t pt-4 flex justify-between font-bold text-xl">
                            <span>TOTAL</span>
                            <span>{total} DH</span>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
