import { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import Alert from '../../utils/Alert';
import { LayoutDashboard, ShoppingBag, Layers, Package, Clock, DollarSign, Edit2, Trash2, ChevronDown, Users as UsersIcon, LogOut, X } from 'lucide-react';
import { AdminStatsSkeleton, AdminTableSkeleton } from '../../Components/Skeleton';

const API = 'https://projetparfums-production.up.railway.app/api/admin';

// ─── Sidebar ─────────────────────────────────────────────────
function Sidebar({ onLogout, isOpen, setIsOpen }) {
    const location = useLocation();
    const links = [
        { to: '/admin', label: 'Tableau de bord', icon: LayoutDashboard },
        { to: '/admin/products', label: 'Produits', icon: ShoppingBag },
        { to: '/admin/categories', label: 'Catégories', icon: Layers },
        { to: '/admin/orders', label: 'Commandes', icon: Package },
        { to: '/admin/users', label: 'Utilisateurs', icon: UsersIcon },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div className={`fixed inset-0 bg-black/60 z-40 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsOpen(false)}></div>
            
            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-gray-900 text-white flex flex-col transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-6 border-b border-gray-800 flex items-center justify-between">
                    <h1 className="text-xl font-bold tracking-widest uppercase">
                        MOUTII <span className="text-yellow-500">Admin</span>
                    </h1>
                    <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 hover:bg-gray-800 rounded-lg">
                        <X className="w-6 h-6" />
                    </button>
                </div>
                
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {links.map(l => (
                        <Link
                            key={l.to}
                            to={l.to}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center gap-3 px-4 py-4 rounded-xl text-sm font-bold transition-all ${location.pathname === l.to
                                ? 'bg-yellow-500 text-gray-900 shadow-lg shadow-yellow-500/20'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                }`}
                        >
                            <l.icon className={`w-5 h-5 ${location.pathname === l.to ? 'text-gray-900' : 'text-yellow-500'}`} />
                            {l.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center gap-3 px-4 py-4 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
                    >
                        <LogOut className="w-5 h-5" />
                        Déconnexion
                    </button>
                </div>
            </aside>
        </>
    );
}

// ─── Dashboard ───────────────────────────────────────────────
function Dashboard() {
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
                                <Link to="/admin/products" className="bg-white text-red-600 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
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

// ─── Products ─────────────────────────────────────────────────
function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ name: '', category_id: '', description: '', price: '', discount_price: '', stock: '', is_featured: false, image: null });
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [fetching, setFetching] = useState(false);

    const load = () => {
        setLoading(true);
        axios.get(`${API}/products`).then(r => {
            setProducts(r.data.products);
            setCategories(r.data.categories);
        }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const openAdd = () => {
        setEditing(null);
        setForm({ name: '', category_id: categories[0]?.id || '', description: '', price: '', discount_price: '', stock: '', is_featured: false, image: null });
        setImagePreview(null);
        setShowForm(true);
    };

    const openEdit = (p) => {
        setEditing(p);
        setForm({ name: p.name, category_id: p.category_id, description: p.description || '', price: p.price, discount_price: p.discount_price || '', stock: p.stock, is_featured: !!p.is_featured, image: null });
        setImagePreview(p.image || null);
        setShowForm(true);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setForm({ ...form, image: file });
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFetching(true);

        try {
            const formData = new FormData();
            formData.append('name', form.name);
            formData.append('category_id', form.category_id);
            formData.append('description', form.description || '');
            formData.append('price', form.price);
            formData.append('discount_price', form.discount_price || '');
            formData.append('stock', form.stock);

            if (form.image instanceof File) {
                formData.append('image', form.image);
            }

            const url = editing ? `${API}/products/${editing.id}` : `${API}/products`;
            const response = await axios.post(url, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            Alert.success(editing ? 'Produit mis à jour !' : 'Produit créé !');
            setShowForm(false);
            load(); // Recharger la liste
        } catch (err) {
            console.error('Submission error:', err);
            const msg = err.response?.data?.message || 'Une erreur est survenue lors de l\'enregistrement.';
            Alert.error(msg);
        } finally {
            setFetching(false);
        }
    };
    const handleDelete = async (id, name) => {
        const result = await Alert.confirm(`Voulez-vous vraiment supprimer "${name}" ? Cette action est irréversible.`);
        if (!result.isConfirmed) return;

        try {
            await axios.delete(`${API}/products/${id}`);
            Alert.success('Le produit a été supprimé.');
            setProducts(prev => prev.filter(p => p.id !== id));
        } catch (err) {
            console.error('Delete error:', err);
            const msg = err.response?.data?.message || 'Erreur lors de la suppression.';
            Alert.error(msg);
            load();
        }
    };

    if (loading && !showForm) return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Gestion des Produits</h2>
                <div className="w-48 h-12 bg-gray-200 animate-pulse rounded-xl"></div>
            </div>
            <AdminTableSkeleton cols={6} rows={8} />
        </div>
    );

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Gestion des Produits</h2>
                <button onClick={openAdd} className="bg-black hover:bg-gray-800 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                    Ajouter un produit
                </button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl my-auto transform transition-all">
                        <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 rounded-t-3xl">
                            <h3 className="text-2xl font-serif font-bold text-gray-900">{editing ? 'Modifier le produit' : 'Créer un nouveau produit'}</h3>
                            <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-red-500 hover:bg-red-50 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {/* Left Col - Image */}
                                <div className="md:col-span-1 space-y-4">
                                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Image du produit</label>
                                    <div className="relative group w-full aspect-[4/5] bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl overflow-hidden hover:border-yellow-400 hover:bg-yellow-50/10 transition-colors cursor-pointer flex flex-col items-center justify-center">
                                        <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                                        {imagePreview ? (
                                            <img loading="lazy" src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="flex flex-col items-center p-4 text-center">
                                                <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3">
                                                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                                </div>
                                                <span className="text-sm font-medium text-gray-600">Cliquez ou glissez une image</span>
                                                <span className="text-xs text-gray-400 mt-1">JPEG, PNG, WEBP</span>
                                            </div>
                                        )}
                                        {/* Overlay on hover */}
                                        {imagePreview && (
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <span className="bg-white/90 text-gray-900 text-xs font-bold px-4 py-2 rounded-full">Changer l'image</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Col - Details */}
                                <div className="md:col-span-2 space-y-5">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Nom du produit *</label>
                                        <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                                            className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-4 text-base font-medium focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all placeholder-gray-300" placeholder="Ex: Oud Majestueux" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Catégorie *</label>
                                            <select required value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })}
                                                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-4 text-sm font-medium focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all appearance-none cursor-pointer">
                                                <option value="">Sélectionnez...</option>
                                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Stock *</label>
                                            <input required type="number" min="0" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })}
                                                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-4 text-sm font-medium focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all" placeholder="Quantité" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Prix (DH) *</label>
                                            <div className="relative">
                                                <input required type="number" step="0.01" min="0" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
                                                    className="w-full bg-gray-50/50 border border-gray-200 rounded-xl pl-12 pr-4 py-4 text-sm font-bold focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all" placeholder="0.00" />
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs">DH</span>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 text-red-500">Prix Promo (DH)</label>
                                            <div className="relative">
                                                <input type="number" step="0.01" min="0" value={form.discount_price} onChange={e => setForm({ ...form, discount_price: e.target.value })}
                                                    className="w-full bg-red-50/30 border border-red-100 rounded-xl pl-12 pr-4 py-4 text-sm font-bold text-red-600 focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all" placeholder="Optionnel" />
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-red-400 font-bold text-xs">DH</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Description du produit</label>
                                        <textarea rows="4" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                                            className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all resize-none" placeholder="Notes olfactives, histoire du parfum..." />
                                    </div>
                                </div>
                            </div>

                            {/* Footer Actions */}
                            <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-100">
                                <button type="button" onClick={() => setShowForm(false)}
                                    className="px-6 py-3 text-gray-500 font-bold hover:text-gray-800 transition-colors">
                                    Annuler
                                </button>
                                <button type="submit" disabled={fetching}
                                    className="bg-black hover:bg-gray-800 text-white font-bold px-8 py-3 rounded-xl transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-black/20">
                                    {fetching ? (
                                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    )}
                                    {editing ? 'Sauvegarder les modifications' : 'Créer le produit'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Products Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm min-w-[1000px]">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr className="text-left text-gray-400 text-xs uppercase tracking-widest">
                                <th className="px-6 py-4">Image</th>
                                <th className="px-6 py-4">Nom</th>
                                <th className="px-6 py-4">Catégorie</th>
                                <th className="px-6 py-4">Prix</th>
                                <th className="px-6 py-4">Stock</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(p => (
                                <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <img loading="lazy" src={p.image} alt={p.name} className="w-14 h-14 object-cover rounded-lg bg-gray-100" onError={e => e.target.style.display = 'none'} />
                                    </td>
                                    <td className="px-6 py-4 font-bold text-gray-800">{p.name}</td>
                                    <td className="px-6 py-4 text-gray-500">{p.category?.name}</td>
                                    <td className="px-6 py-4">
                                        <span className="font-bold">{p.discount_price ? <><span className="text-red-500">{p.discount_price}</span> <span className="text-gray-300 line-through text-xs">{p.price}</span></> : p.price} DH</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${p.stock > 10 ? 'bg-green-100 text-green-700' : p.stock > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                            {p.stock}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            <button onClick={() => openEdit(p)} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-bold rounded-lg transition-all">
                                                <Edit2 className="w-3 h-3" />
                                            </button>
                                            <button onClick={() => handleDelete(p.id, p.name)} className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-lg transition-all">
                                                <Trash2 className="w-3 h-3" />
                                            </button>
                                        </div>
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

// ─── Categories ───────────────────────────────────────────────
function Categories() {
    const [categories, setCategories] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ name: '', image: null });
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [fetching, setFetching] = useState(false);

    const load = () => {
        setLoading(true);
        axios.get(`${API}/categories`).then(r => setCategories(r.data.categories)).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setForm({ ...form, image: file });
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFetching(true);
        try {
            const formData = new FormData();
            formData.append('name', form.name);
            if (form.image instanceof File) formData.append('image', form.image);

            const url = editing ? `${API}/categories/${editing.id}` : `${API}/categories`;
            await axios.post(url, formData, { headers: { 'Content-Type': 'multipart/form-data' } });

            Alert.success(editing ? 'Catégorie mise à jour !' : 'Catégorie créée !');
            setShowForm(false);
            load();
        } catch (err) {
            Alert.error(err.response?.data?.message || 'Une erreur est survenue.');
        } finally {
            setFetching(false);
        }
    };

    const handleDelete = async (id, name) => {
        const result = await Alert.confirm(`Supprimer "${name}" ?`);
        if (!result.isConfirmed) return;
        try {
            await axios.delete(`${API}/categories/${id}`);
            Alert.success('Catégorie supprimée.');
            setCategories(prev => prev.filter(c => c.id !== id));
        } catch (err) {
            Alert.error(err.response?.data?.message || 'Erreur lors de la suppression.');
            load();
        }
    };

    if (loading && !showForm) return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Gestion des Catégories</h2>
                <div className="w-48 h-12 bg-gray-200 animate-pulse rounded-xl"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => (
                    <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-64 animate-pulse">
                        <div className="h-48 bg-gray-200"></div>
                        <div className="p-4 flex gap-2">
                            <div className="h-8 flex-1 bg-gray-200 rounded-lg"></div>
                            <div className="h-8 flex-1 bg-gray-200 rounded-lg"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Gestion des Catégories</h2>
                <button onClick={() => { setEditing(null); setForm({ name: '', image: null }); setImagePreview(null); setShowForm(true); }} className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                    Nouvelle Catégorie
                </button>
            </div>

            {showForm && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl">
                        <h3 className="text-xl font-bold mb-6">{editing ? 'Modifier' : 'Ajouter'} une catégorie</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Image de couverture</label>
                                <div className="relative aspect-video bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 overflow-hidden hover:border-black transition-colors cursor-pointer flex flex-col items-center justify-center">
                                    <input type="file" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                                    {imagePreview ? (
                                        <img loading="lazy" src={imagePreview} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="text-center p-4">
                                            <span className="text-xs text-gray-400">Cliquez pour ajouter une image</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Nom de la catégorie</label>
                                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-4 text-base font-medium focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all placeholder-gray-300" placeholder="Ex: Coffrets Cadeaux" />
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="submit" disabled={fetching} className="flex-1 bg-black text-white py-4 rounded-xl font-bold disabled:opacity-50">
                                    {fetching ? '...' : (editing ? 'Sauvegarder' : 'Créer')}
                                </button>
                                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-4 text-gray-500 font-bold">Annuler</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map(c => (
                    <div key={c.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group">
                        <div className="h-48 bg-gray-100 relative">
                            <img loading="lazy" src={c.image || '/images/hero.png'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div className="absolute bottom-4 left-4 text-white">
                                <h3 className="font-bold text-xl">{c.name}</h3>
                                <p className="text-xs opacity-80">{c.products_count} produits</p>
                            </div>
                        </div>
                        <div className="p-4 flex gap-2">
                            <button onClick={() => { setEditing(c); setForm({ name: c.name, image: null }); setImagePreview(c.image); setShowForm(true); }} className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-bold rounded-lg transition-colors">
                                <Edit2 className="w-3.5 h-3.5" /> Modifier
                            </button>
                            <button onClick={() => handleDelete(c.id, c.name)} className="flex-1 flex items-center justify-center gap-2 py-2 text-red-500 text-sm font-bold hover:bg-red-50 rounded-lg transition-colors">
                                <Trash2 className="w-3.5 h-3.5" /> Supprimer
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── Orders ───────────────────────────────────────────────────
function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${API}/orders`).then(r => setOrders(r.data.orders)).catch(console.error).finally(() => setLoading(false));
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`${API}/orders/${id}/status`, { status });
            const updated = orders.map(o => o.id === id ? { ...o, status } : o);
            setOrders(updated);
            const labels = {
                pending: 'En attente',
                processing: 'Préparation',
                shipped: 'Expédiée',
                delivered: 'Livrée',
                cancelled: 'Annulée'
            };
            Alert.success(`Statut mis à jour : ${labels[status] || status}`);
        } catch (err) {
            Alert.error('Erreur lors de la mise à jour du statut.');
        }
    };

    const deleteOrder = async (id) => {
        if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette commande ?')) return;
        try {
            await axios.delete(`${API}/orders/${id}`);
            setOrders(orders.filter(o => o.id !== id));
            Alert.success('Commande supprimée.');
        } catch (err) {
            Alert.error('Erreur lors de la suppression.');
        }
    };

    const statusOptions = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    const statusColors = {
        pending: 'bg-yellow-100 text-yellow-700',
        processing: 'bg-blue-100 text-blue-700',
        shipped: 'bg-purple-100 text-purple-700',
        delivered: 'bg-green-100 text-green-700',
        cancelled: 'bg-red-100 text-red-700',
    };

    if (loading) return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Commandes</h2>
            <div className="space-y-4">
                {[1, 2, 3].map(i => (
                    <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-pulse">
                        <div className="flex justify-between mb-4">
                            <div className="space-y-2">
                                <div className="h-3 w-32 bg-gray-200 rounded"></div>
                                <div className="h-5 w-48 bg-gray-200 rounded"></div>
                                <div className="h-4 w-64 bg-gray-200 rounded"></div>
                            </div>
                            <div className="space-y-2 text-right">
                                <div className="h-8 w-24 bg-gray-200 rounded ml-auto"></div>
                                <div className="h-8 w-32 bg-gray-200 rounded ml-auto"></div>
                            </div>
                        </div>
                        <div className="border-t border-gray-50 pt-4">
                            <div className="h-3 w-20 bg-gray-200 rounded mb-2"></div>
                            <div className="h-4 w-full bg-gray-200 rounded"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Commandes ({orders.length})</h2>
            <div className="space-y-4">
                {orders.map(o => (
                    <div key={o.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <div className="flex flex-wrap gap-4 justify-between items-start mb-4">
                            <div>
                                <p className="text-xs text-gray-400 mb-1">Commande #{o.id} — {new Date(o.created_at).toLocaleDateString('fr-FR')}</p>
                                <p className="font-bold text-gray-800">{o.customer_name}</p>
                                <p className="text-sm text-gray-500">{o.customer_email} · {o.customer_phone}</p>
                                <p className="text-sm text-gray-500 mt-1">📍 {o.customer_address}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-2xl font-bold text-gray-800">{o.total_amount} DH</p>
                                <div className="flex items-center justify-end gap-2 mt-2">
                                    <div className="relative text-left">
                                        <select
                                            value={o.status}
                                            onChange={e => updateStatus(o.id, e.target.value)}
                                            className={`appearance-none pr-10 pl-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest border-2 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 ${o.status === 'pending' ? 'bg-yellow-50 border-yellow-200 text-yellow-700 focus:ring-yellow-400' :
                                                o.status === 'processing' ? 'bg-blue-50 border-blue-200 text-blue-700 focus:ring-blue-400' :
                                                    o.status === 'shipped' ? 'bg-purple-50 border-purple-200 text-purple-700 focus:ring-purple-400' :
                                                        o.status === 'delivered' ? 'bg-green-50 border-green-200 text-green-700 focus:ring-green-400' :
                                                            'bg-red-50 border-red-200 text-red-700 focus:ring-red-400'
                                                }`}
                                        >
                                            <option value="pending">En attente</option>
                                            <option value="processing">Préparation</option>
                                            <option value="shipped">Expédiée</option>
                                            <option value="delivered">Livrée</option>
                                            <option value="cancelled">Annulée</option>
                                        </select>
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                                            <ChevronDown className="w-3 h-3" />
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => deleteOrder(o.id)}
                                        className="p-2.5 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                                        title="Supprimer la commande"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                        {o.items?.length > 0 && (
                            <div className="border-t border-gray-50 pt-4">
                                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Articles</p>
                                <div className="space-y-1">
                                    {o.items.map((item, i) => (
                                        <div key={i} className="flex justify-between text-sm">
                                            <span className="text-gray-600">{item.product ? item.product.name : `Produit #${item.product_id}`} × {item.quantity}</span>
                                            <span className="font-bold">{item.price * item.quantity} DH</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                {orders.length === 0 && <p className="text-center text-gray-400 py-12">Aucune commande pour le moment.</p>}
            </div>
        </div>
    );
}

// ─── Users ────────────────────────────────────────────────────
function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        axios.get(`${API}/users`).then(r => setUsers(r.data.users)).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleDelete = async (id, name) => {
        const result = await Alert.confirm(`Supprimer l'utilisateur "${name}" ?`);
        if (!result.isConfirmed) return;
        try {
            await axios.delete(`${API}/users/${id}`);
            Alert.success('Utilisateur supprimé.');
            setUsers(prev => prev.filter(u => u.id !== id));
        } catch (err) {
            Alert.error(err.response?.data?.message || 'Erreur lors de la suppression.');
        }
    };

    if (loading) return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Gestion des Utilisateurs</h2>
            <AdminTableSkeleton cols={5} rows={6} />
        </div>
    );

    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Gestion des Utilisateurs</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left min-w-[800px]">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr className="text-gray-400 text-xs uppercase tracking-widest">
                                <th className="px-6 py-4">Nom</th>
                                <th className="px-6 py-4">Email</th>
                                <th className="px-6 py-4">Rôle</th>
                                <th className="px-6 py-4">Date d'inscription</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-gray-800">{u.name}</td>
                                    <td className="px-6 py-4 text-gray-500">{u.email}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${u.is_admin ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {u.is_admin ? 'Admin' : 'Client'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-400">{new Date(u.created_at).toLocaleDateString('fr-FR')}</td>
                                    <td className="px-6 py-4">
                                        {!u.is_admin && (
                                            <button onClick={() => handleDelete(u.id, u.name)} className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-lg transition-all">
                                                <Trash2 className="w-3 h-3" /> Supprimer
                                            </button>
                                        )}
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

// ─── Admin App ────────────────────────────────────────────────
export default function AdminApp() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar onLogout={() => { logout(); navigate('/login'); }} isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
            
            <main className="flex-1 min-w-0 overflow-y-auto relative">
                {/* Mobile Header */}
                <header className="lg:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-30">
                    <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
                        <LayoutDashboard className="w-6 h-6 text-gray-600" />
                    </button>
                    <h1 className="text-lg font-serif font-bold uppercase tracking-widest">
                        MOUTII <span className="text-gold-600">Admin</span>
                    </h1>
                    <div className="w-10"></div> {/* Spacer for alignment */}
                </header>

                <div className="max-w-[1600px] mx-auto">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/categories" element={<Categories />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="/users" element={<Users />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
}
