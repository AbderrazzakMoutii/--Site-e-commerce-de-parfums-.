import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Layout from '../../Components/Layout';
import { Package } from 'lucide-react';
import { OrderSkeleton } from '../../Components/Skeleton';
import OrderCard from '../../Components/Profile/OrderCard';

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('https://projetparfums-production.up.railway.app/api/orders')
            .then(res => {
                if (res.data && res.data.orders) {
                    setOrders(res.data.orders);
                }
            })
            .catch(err => {
                console.error('Error fetching orders:', err);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <Layout>
            <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
                <div className="mb-12 text-center sm:text-left">
                    <h1 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-2 leading-tight">Mes Commandes</h1>
                    <p className="text-gray-500 uppercase tracking-widest text-[10px] sm:text-xs">Suivez l'état de vos demandes en temps réel</p>
                </div>

                {loading ? (
                    <div className="space-y-8">
                        {[1, 2, 3].map(i => <OrderSkeleton key={i} />)}
                    </div>
                ) : !orders || orders.length === 0 ? (
                    <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                        <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                        <h2 className="text-xl font-bold text-gray-900">Aucune commande pour le moment</h2>
                        <p className="text-gray-500 mt-2 mb-8">Vous n'avez pas encore passé de commande sur MOUTII PARFUMS.</p>
                        <Link to="/shop" className="bg-black text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-gray-800 transition-all inline-block">
                            Découvrir la boutique
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {orders.map((order) => (
                            <OrderCard key={order.id} order={order} />
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
