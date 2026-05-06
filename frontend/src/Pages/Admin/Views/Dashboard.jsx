import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ShoppingBag, Package, Clock, Users as UsersIcon, DollarSign, Edit2 } from 'lucide-react';
import { AdminStatsSkeleton, AdminTableSkeleton } from '../../../Components/Skeleton';

const API = 'https://projetparfums-production.up.railway.app/api/admin';

export default function Dashboard() {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        axios.get(`${API}/dashboard`).then(r => setStats(r.data)).catch(console.error);
    }, []);

    if (!stats) return (
        <div className="p-8">
            <h2 className="text-2xl font-bold mb-8 text-gray-800">Tableau de bord</h2>
            <AdminStatsSkeleton />
            <AdminTableSkeleton cols={4} rows={5} />
        </div>
    );

    const cards = [
        { label: 'Produits', value: stats.total_products, color: 'text-blue-600', bgColor: 'bg-blue-50', icon: ShoppingBag },
        { label: 'Commandes', value: stats.total_orders, color: 'text-purple-600', bgColor: 'bg-purple-50', icon: Package },
        { label: 'En attente', value: stats.pending_orders, color: 'text-yellow-600', bgColor: 'bg-yellow-50', icon: Clock },
        { label: 'Utilisateurs', value: stats.total_users, color: 'text-orange-600', bgColor: 'bg-orange-50', icon: UsersIcon },
        { label: 'Revenus (DH)', value: Number(stats.total_revenue).toLocaleString(), color: 'text-green-600', bgColor: 'bg-green-50', icon: DollarSign },
    ];

    return (
        <div className="p-4 sm:p-8">
            <h2 className="text-2xl font-bold mb-8 text-gray-800">Tableau de bord</h2>

            {/* Low Stock Alerts */}
            {stats.low_stock_products?.length > 0 && (
                <div className="mb-10 space-y-3">
                    <h3 className="text-xs font-bold text-red-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                        Alertes Stock Faible ({stats.low_stock_products.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {stats.low_stock_products.map(p => (
                            <div key={p.id} className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-center justify-between group hover:bg-red-100 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl overflow-hidden shadow-sm">
                                        <img src={p.image} className="w-full h-full object-cover" alt="" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900 text-sm">{p.name}</p>
                                        <p className="text-xs text-red-600 font-medium">Seulement {p.stock} unités restantes</p>
                                    </div>
                                </div>
                                <Link to="/admin/products" className="bg-white text-red-600 p-2 rounded-lg opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity shadow-sm">
                                    <Edit2 className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
                {cards.map(c => (
                    <div key={c.label} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`${c.bgColor} ${c.color} p-3 rounded-xl`}>
                                <c.icon className="w-6 h-6" />
                            </div>
                            <span className={`${c.bgColor} ${c.color} text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider`}>{c.label}</span>
                        </div>
                        <p className="text-2xl sm:text-3xl font-bold text-gray-800">{c.value}</p>
                    </div>
                ))}
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 overflow-hidden">
                <h3 className="font-bold text-gray-700 mb-6 uppercase tracking-widest text-xs">Dernières commandes</h3>
                <div className="overflow-x-auto -mx-6 px-6">
                    <table className="w-full text-sm min-w-[600px]">
                        <thead>
                            <tr className="text-left text-gray-400 border-b border-gray-100">
                                <th className="pb-4">#ID</th>
                                <th className="pb-4">Client</th>
                                <th className="pb-4">Montant</th>
                                <th className="pb-4">Statut</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.recent_orders?.map(o => (
                                <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50">
                                    <td className="py-4 text-gray-400">#{o.id}</td>
                                    <td className="py-4 font-medium">{o.customer_name}</td>
                                    <td className="py-4 font-bold">{o.total_amount} DH</td>
                                    <td className="py-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${o.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                            o.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                'bg-gray-100 text-gray-600'
                                            }`}>
                                            {o.status === 'pending' ? 'En attente' :
                                                o.status === 'delivered' ? 'Livrée' :
                                                    o.status === 'processing' ? 'Préparation' :
                                                        o.status === 'shipped' ? 'Expédiée' :
                                                            o.status === 'cancelled' ? 'Annulée' : o.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
