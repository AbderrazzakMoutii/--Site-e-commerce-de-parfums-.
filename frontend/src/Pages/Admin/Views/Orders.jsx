import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, Eye, Truck, CheckCircle, FileText, Trash2, Edit2, X, Clock } from 'lucide-react';
import Alert from '../../../utils/Alert';
import { AdminTableSkeleton } from '../../../Components/Skeleton';

const API = 'https://projetparfums-production.up.railway.app/api/admin';

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [statusModalOrder, setStatusModalOrder] = useState(null);
    const [tempStatus, setTempStatus] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    useEffect(() => {
        setCurrentPage(1);
    }, [search, filterStatus]);

    useEffect(() => {
        axios.get(`${API}/orders`).then(r => setOrders(r.data.orders)).catch(console.error).finally(() => setLoading(false));
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`${API}/orders/${id}/status`, { status });
            setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
            setStatusModalOrder(null);
            Alert.success(`Statut mis à jour avec succès.`);
        } catch (err) {
            Alert.error('Erreur lors de la mise à jour du statut.');
        }
    };

    const deleteOrder = async (id) => {
        const res = await Alert.confirm('Supprimer cette commande et restaurer le stock ?');
        if (!res.isConfirmed) return;
        try {
            await axios.delete(`${API}/orders/${id}`);
            setOrders(orders.filter(o => o.id !== id));
            Alert.success('Commande supprimée.');
        } catch (err) {
            Alert.error('Erreur lors de la suppression.');
        }
    };

    const handlePrint = (order) => {
        const printWindow = window.open('', '_blank', 'width=500,height=700');
        const itemsHtml = order.items.map(item => `
            <tr style="font-size: 11px;">
                <td style="padding: 6px 0; border-bottom: 1px solid #f0f0f0;">${item.product?.name || 'Produit'}</td>
                <td style="padding: 6px 0; border-bottom: 1px solid #f0f0f0; text-align: center;">x${item.quantity}</td>
                <td style="padding: 6px 0; border-bottom: 1px solid #f0f0f0; text-align: right; font-weight: bold;">${item.price * item.quantity} DH</td>
            </tr>
        `).join('');

        const html = `
            <html>
                <head>
                    <title>Bon de Livraison #${order.id}</title>
                    <style>
                        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap');
                        body { 
                            font-family: 'Inter', sans-serif; 
                            color: #000; 
                            line-height: 1.3; 
                            padding: 20px; 
                            margin: 0;
                            width: 100mm; 
                            background: #fff;
                        }
                        .label-container {
                            border: 2px solid #000;
                            padding: 15px;
                            border-radius: 10px;
                        }
                        .header { 
                            display: flex; 
                            justify-content: space-between; 
                            align-items: center; 
                            margin-bottom: 20px;
                            padding-bottom: 10px;
                            border-bottom: 2px dashed #eee;
                        }
                        .logo { font-size: 14px; font-weight: 800; letter-spacing: 1px; }
                        .gold { color: #d4af37; }
                        .order-id { font-size: 18px; font-weight: 800; margin: 0; }
                        
                        .section { margin-bottom: 15px; }
                        .section-title { 
                            font-size: 9px; 
                            font-weight: 800; 
                            text-transform: uppercase; 
                            letter-spacing: 1px; 
                            color: #777; 
                            margin-bottom: 4px;
                        }
                        .client-info { font-size: 13px; font-weight: 600; }
                        .address { font-size: 12px; margin-top: 2px; line-height: 1.4; }
                        
                        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
                        
                        .total-row { 
                            margin-top: 15px; 
                            padding-top: 10px;
                            border-top: 2px solid #000;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                        }
                        .total-amount { font-size: 20px; font-weight: 800; }
                        
                        .shipping-badge {
                            display: inline-block;
                            background: #000;
                            color: #fff;
                            padding: 4px 8px;
                            font-size: 10px;
                            font-weight: 800;
                            text-transform: uppercase;
                            border-radius: 4px;
                            margin-top: 5px;
                        }

                        @media print { 
                            body { padding: 0; }
                            .label-container { border: 1px solid #000; }
                        }
                    </style>
                </head>
                <body>
                    <div class="label-container">
                        <div class="header">
                            <div class="logo">MOUTII<span class="gold">PARFUMS</span></div>
                            <div style="text-align: right;">
                                <p class="order-id">#${order.id.toString().padStart(5, '0')}</p>
                                <p style="font-size: 9px; color: #666; margin: 0;">${new Date(order.created_at).toLocaleDateString('fr-FR')}</p>
                            </div>
                        </div>

                        <div class="section">
                            <div class="section-title">Destinataire</div>
                            <div class="client-info">${order.customer_name}</div>
                            <div class="address">
                                📍 ${order.customer_address}<br>
                                📞 ${order.customer_phone}
                            </div>
                        </div>

                        <div class="section">
                            <div class="section-title">Contenu du colis</div>
                            <table>
                                <tbody>
                                    ${itemsHtml}
                                </tbody>
                            </table>
                        </div>

                        <div class="total-row">
                            <div>
                                <div class="section-title" style="margin:0">Total à percevoir</div>
                                <div class="shipping-badge">Livraison Standard</div>
                            </div>
                            <div class="total-amount">${order.total_amount} DH</div>
                        </div>

                        <div style="margin-top: 15px; text-align: center; font-size: 8px; color: #999; text-transform: uppercase; letter-spacing: 1px;">
                            Merci de votre confiance - MOUTII PARFUMS
                        </div>
                    </div>
                    <script>window.print(); setTimeout(() => window.close(), 500);</script>
                </body>
            </html>
        `;
        printWindow.document.write(html);
        printWindow.document.close();
    };

    const filtered = orders.filter(o => {
        const mSearch = o.customer_name.toLowerCase().includes(search.toLowerCase()) || 
                      o.id.toString().includes(search) ||
                      (o.customer_phone && o.customer_phone.includes(search));
        const mStatus = filterStatus === 'all' || o.status === filterStatus;
        return mSearch && mStatus;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
    const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    if (loading) return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Gestion des Commandes</h2>
                <div className="w-48 h-12 bg-gray-200 animate-pulse rounded-xl"></div>
            </div>
            <AdminTableSkeleton cols={6} rows={10} />
        </div>
    );

    return (
        <div className="p-4 sm:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Gestion des Commandes</h2>
                <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2 w-full sm:w-auto">
                    <Search className="w-5 h-5 text-gray-400 ml-2" />
                    <input 
                        type="text" 
                        placeholder="Rechercher client, ID, téléphone..." 
                        className="bg-transparent border-none focus:ring-0 text-sm w-full sm:w-64"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex overflow-x-auto no-scrollbar gap-2 mb-8 pb-2">
                {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                    <button 
                        key={s}
                        onClick={() => setFilterStatus(s)}
                        className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${filterStatus === s ? 'bg-black text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'}`}
                    >
                        {s === 'all' ? 'Toutes' : 
                         s === 'pending' ? 'En attente' : 
                         s === 'processing' ? 'Préparation' : 
                         s === 'shipped' ? 'Expédiée' : 
                         s === 'delivered' ? 'Livrée' : 'Annulée'}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm min-w-[1000px]">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr className="text-left text-gray-400 text-[10px] uppercase tracking-[0.2em]">
                                <th className="px-6 py-5">Commande</th>
                                <th className="px-6 py-5">Client</th>
                                <th className="px-6 py-5">Date</th>
                                <th className="px-6 py-5">Montant</th>
                                <th className="px-6 py-5">Statut</th>
                                <th className="px-6 py-5">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginated.map(o => (
                                <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-6 py-4 font-black text-gray-400">#ID-{o.id.toString().padStart(4, '0')}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-gray-900">{o.customer_name}</span>
                                            <span className="text-[10px] text-gray-400">{o.customer_phone}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {new Date(o.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                                    </td>
                                    <td className="px-6 py-4 font-black text-gray-900">{o.total_amount} DH</td>
                                    <td className="px-6 py-4">
                                        <button 
                                            onClick={() => { setStatusModalOrder(o); setTempStatus(o.status); }}
                                            className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-2 group-hover:scale-105 transition-transform ${
                                                o.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                                                o.status === 'delivered' ? 'bg-green-100 text-green-700' : 
                                                o.status === 'cancelled' ? 'bg-red-100 text-red-700' : 
                                                o.status === 'shipped' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                            }`}
                                        >
                                            {o.status === 'pending' ? 'En attente' : 
                                             o.status === 'processing' ? 'Préparation' : 
                                             o.status === 'shipped' ? 'Expédiée' : 
                                             o.status === 'delivered' ? 'Livrée' : 'Annulée'}
                                            <ChevronDown className="w-3 h-3" />
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            <button onClick={() => setSelectedOrder(o)} className="p-2 bg-gray-50 hover:bg-black hover:text-white rounded-lg transition-all">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handlePrint(o)} className="p-2 bg-gray-50 hover:bg-gold-500 hover:text-white rounded-lg transition-all">
                                                <FileText className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => deleteOrder(o.id)} className="p-2 bg-red-50 hover:bg-red-500 hover:text-white text-red-500 rounded-lg transition-all">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {/* Pagination */}
                <div className="p-6 bg-gray-50/30 flex justify-between items-center border-t border-gray-50">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{filtered.length} Commandes au total</p>
                    {totalPages > 1 && (
                        <div className="flex gap-2">
                            <button 
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => p - 1)}
                                className="px-4 py-2 text-xs font-bold border border-gray-200 rounded-lg disabled:opacity-50 hover:bg-white transition-colors"
                            >Précédent</button>
                            <span className="px-4 py-2 text-xs font-bold bg-white border border-gray-200 rounded-lg">{currentPage} / {totalPages}</span>
                            <button 
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="px-4 py-2 text-xs font-bold border border-gray-200 rounded-lg disabled:opacity-50 hover:bg-white transition-colors"
                            >Suivant</button>
                        </div>
                    )}
                </div>
            </div>

            {/* Status Change Modal */}
            {statusModalOrder && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h3 className="text-xl font-bold">Modifier le statut</h3>
                                <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Commande #{statusModalOrder.id}</p>
                            </div>
                            <button onClick={() => setStatusModalOrder(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <div className="space-y-3 mb-10">
                            {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                                <button 
                                    key={s}
                                    onClick={() => setTempStatus(s)}
                                    className={`w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${tempStatus === s ? 'border-black bg-black text-white' : 'border-gray-100 hover:border-gray-300 bg-gray-50/30'}`}
                                >
                                    <span className="text-sm font-bold uppercase tracking-widest">
                                        {s === 'pending' ? 'En attente' : 
                                         s === 'processing' ? 'Préparation' : 
                                         s === 'shipped' ? 'Expédiée' : 
                                         s === 'delivered' ? 'Livrée' : 'Annulée'}
                                    </span>
                                    {tempStatus === s && <CheckCircle className="w-5 h-5" />}
                                </button>
                            ))}
                        </div>

                        <button 
                            onClick={() => updateStatus(statusModalOrder.id, tempStatus)}
                            className="w-full py-5 bg-black text-white rounded-2xl font-bold uppercase tracking-[0.2em] shadow-xl hover:bg-gray-800 transition-all active:scale-[0.98]"
                        >
                            Confirmer le changement
                        </button>
                    </div>
                </div>
            )}

            {/* Order Details Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] flex items-center justify-center p-4 sm:p-8">
                    <div className="bg-white rounded-[40px] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
                        <div className="p-8 sm:p-12">
                            <div className="flex flex-col sm:flex-row justify-between items-start gap-8 mb-12">
                                <div className="space-y-2">
                                    <span className="bg-black text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">Détails Commande</span>
                                    <h3 className="text-4xl font-serif font-bold italic">#ID-{selectedOrder.id.toString().padStart(4, '0')}</h3>
                                    <p className="text-gray-400 font-medium">{new Date(selectedOrder.created_at).toLocaleString('fr-FR')}</p>
                                </div>
                                <button onClick={() => setSelectedOrder(null)} className="p-4 bg-gray-50 hover:bg-red-50 hover:text-red-500 rounded-2xl transition-all self-end sm:self-start">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                                <div className="bg-gray-50/50 p-8 rounded-[32px] border border-gray-100">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold-600 mb-6 flex items-center gap-2">
                                        <div className="w-4 h-[2px] bg-gold-600"></div> Informations Client
                                    </h4>
                                    <div className="space-y-6">
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm"><User className="w-5 h-5 text-gray-400" /></div>
                                            <div><p className="text-[10px] uppercase text-gray-400 font-bold mb-0.5">Nom Complet</p><p className="font-bold text-gray-900">{selectedOrder.customer_name}</p></div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm"><Phone className="w-5 h-5 text-gray-400" /></div>
                                            <div><p className="text-[10px] uppercase text-gray-400 font-bold mb-0.5">Téléphone</p><p className="font-bold text-gray-900">{selectedOrder.customer_phone}</p></div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm"><MapPin className="w-5 h-5 text-gray-400" /></div>
                                            <div><p className="text-[10px] uppercase text-gray-400 font-bold mb-0.5">Adresse</p><p className="font-bold text-gray-900 italic leading-relaxed">{selectedOrder.customer_address}</p></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold-600 mb-6 flex items-center gap-2">
                                        <div className="w-4 h-[2px] bg-gold-600"></div> Articles commandés
                                    </h4>
                                    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 no-scrollbar">
                                        {selectedOrder.items.map(item => (
                                            <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-50 shadow-sm group hover:border-gold-200 transition-all">
                                                <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">
                                                    <img src={item.product?.image} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-grow">
                                                    <p className="text-[10px] font-black uppercase text-gray-900 line-clamp-1">{item.product?.name}</p>
                                                    <p className="text-xs text-gray-400 font-medium">Prix: {item.price} DH</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xs font-black">x{item.quantity}</p>
                                                    <p className="text-sm font-black text-gold-600">{item.price * item.quantity} DH</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-black p-8 rounded-[32px] text-white flex justify-between items-center shadow-2xl shadow-black/20">
                                        <div><p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-1">Total de la commande</p><p className="text-xs text-gold-500 font-bold italic">Paiement à la livraison</p></div>
                                        <div className="text-right"><p className="text-4xl font-serif font-bold">{selectedOrder.total_amount} DH</p></div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button onClick={() => handlePrint(selectedOrder)} className="flex-1 py-5 bg-gold-500 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-gold-600 transition-all shadow-xl shadow-gold-500/20 flex items-center justify-center gap-3">
                                    <FileText className="w-5 h-5" /> Imprimer le bon
                                </button>
                                <button 
                                    onClick={() => { setStatusModalOrder(selectedOrder); setTempStatus(selectedOrder.status); }}
                                    className="flex-1 py-5 bg-white border-2 border-gray-100 rounded-2xl font-bold uppercase tracking-widest hover:border-black transition-all flex items-center justify-center gap-3"
                                >
                                    <Clock className="w-5 h-5" /> Modifier Statut
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function ChevronDown(props) {
    return <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>;
}
