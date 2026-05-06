import { Package, Clock, Truck, CheckCircle, XCircle, ChevronRight } from 'lucide-react';

const STATUS_MAP = {
    pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
    processing: { label: 'En préparation', color: 'bg-blue-100 text-blue-700', icon: Package },
    shipped: { label: 'En cours de livraison', color: 'bg-purple-100 text-purple-700', icon: Truck },
    delivered: { label: 'Livré', color: 'bg-green-100 text-green-700', icon: CheckCircle },
    cancelled: { label: 'Annulé', color: 'bg-red-100 text-red-700', icon: XCircle },
};

export default function OrderCard({ order }) {
    if (!order) return null;
    const status = STATUS_MAP[order.status] || STATUS_MAP.pending;
    const StatusIcon = status.icon;

    return (
        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-gray-50/50">
                <div className="text-center sm:text-left">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 block mb-1">Commande #{order.id}</span>
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                        <h3 className="text-lg font-bold text-gray-900">
                            {order.created_at ? new Date(order.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Date inconnue'}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${status.color}`}>
                            <StatusIcon className="w-3 h-3" />
                            {status.label}
                        </span>
                    </div>
                </div>
                <div className="text-center sm:text-right border-t sm:border-t-0 pt-4 sm:pt-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 block mb-1">Total</span>
                    <span className="text-2xl font-serif font-bold text-black">{order.total_amount} DH</span>
                </div>
            </div>

            <div className="p-6 sm:p-8">
                <div className="space-y-6">
                    {order.items && order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 sm:gap-6">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0">
                                <img loading="lazy" src={item.product?.image || '/placeholder.png'} alt={item.product?.name || 'Produit'} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-grow min-w-0">
                                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-900 truncate">{item.product?.name || 'Produit supprimé'}</h4>
                                <p className="text-[10px] sm:text-xs text-gray-500 mt-1 uppercase tracking-widest">Quantité : {item.quantity}</p>
                            </div>
                            <div className="text-xs sm:text-sm font-bold text-gray-900 whitespace-nowrap">
                                {item.price} DH
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                        <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">Adresse de livraison</h5>
                        <p className="text-sm text-gray-600 leading-relaxed italic">
                            {order.customer_address || 'Non spécifiée'}
                        </p>
                    </div>
                    <div className="flex flex-col justify-center items-end relative z-10">
                        <a href={`https://wa.me/212663894748?text=Bonjour, j'ai besoin d'aide pour ma commande #${order.id}`}
                            target="_blank" rel="noopener noreferrer"
                            className="text-xs font-bold uppercase tracking-widest text-gold-600 hover:text-gold-700 flex items-center gap-1 transition-colors cursor-pointer py-2 px-1 relative z-20">
                            Besoin d'aide ? Contactez-nous <ChevronRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
