import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import Alert from '../../utils/Alert';
import {
    LayoutDashboard, ShoppingBag, Layers, Package, Users as UsersIcon,
    LogOut, Edit2, Trash2, ChevronDown, Plus, X, Menu,
    ArrowUpRight, Eye, FileText, CheckCircle, Truck, Calendar, Search, Filter, Clock, DollarSign,
    Phone, MapPin, User, UserPlus
} from 'lucide-react';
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

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;
    const totalPages = Math.ceil(products.length / itemsPerPage) || 1;
    const paginatedProducts = products.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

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
                                            <div className="absolute inset-0 bg-black/40 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none md:pointer-events-auto">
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
                            {paginatedProducts.map(p => (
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
                <div className="p-8 sm:p-10 bg-white border-t border-gray-50 flex flex-col items-center gap-8">
                    <p className="text-sm text-gray-400 font-black uppercase tracking-[0.2em]">{products.length} PRODUITS</p>
                    
                    {totalPages > 1 && (
                        <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6">
                            <button 
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className={`px-6 py-3 rounded-2xl font-bold transition-all border-2 ${currentPage === 1 ? 'border-gray-50 text-gray-300 bg-gray-50/50 cursor-not-allowed' : 'border-gray-100 text-gray-700 bg-white hover:border-black hover:text-black shadow-sm'}`}
                            >
                                ← Précédent
                            </button>

                            <div className="flex items-center">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p, index) => (
                                    <React.Fragment key={p}>
                                        {index > 0 && <div className="w-4 sm:w-8 h-[2px] bg-gray-200"></div>}
                                        <button 
                                            onClick={() => setCurrentPage(p)}
                                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-sm font-black transition-all border-2 z-10 ${currentPage === p ? 'bg-black text-white border-black shadow-lg shadow-black/20 scale-110' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-400 hover:text-black'}`}
                                        >
                                            {p}
                                        </button>
                                    </React.Fragment>
                                ))}
                            </div>

                            <button 
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className={`px-6 py-3 rounded-2xl font-bold transition-all border-2 ${currentPage === totalPages ? 'border-gray-50 text-gray-300 bg-gray-50/50 cursor-not-allowed' : 'border-gray-100 text-gray-700 bg-white hover:border-black hover:text-black shadow-sm'}`}
                            >
                                Suivant →
                            </button>
                        </div>
                    )}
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
            setStatusNote('');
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
                            width: 100mm; /* Adapté pour petit format / étiquette */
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
                                <div class="shipping-badge">PAIEMENT À LA LIVRAISON</div>
                            </div>
                            <div class="total-amount">${Number(order.total_amount).toLocaleString()} DH</div>
                        </div>

                        <div style="margin-top: 15px; text-align: center; font-size: 8px; color: #999; font-style: italic;">
                            Merci de votre achat chez Moutii Parfums.
                        </div>
                    </div>

                    <script>
                        window.onload = () => { 
                            setTimeout(() => {
                                window.print(); 
                                window.onafterprint = () => window.close();
                            }, 300);
                        };
                    </script>
                </body>
            </html>
        `;

        printWindow.document.write(html);
        printWindow.document.close();
    };

    const stats = {
        total: orders.length,
        pending: orders.filter(o => o.status === 'pending').length,
        delivered: orders.filter(o => o.status === 'delivered').length,
        revenue: orders.reduce((acc, o) => acc + (o.status !== 'cancelled' ? Number(o.total_amount) : 0), 0)
    };

    const filteredOrders = orders.filter(o => {
        const matchesSearch = o.customer_name.toLowerCase().includes(search.toLowerCase()) || o.id.toString().includes(search);
        const matchesFilter = filterStatus === 'all' || o.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage) || 1;
    const paginatedOrders = filteredOrders.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const statusLabels = {
        pending: { text: 'En attente', color: 'bg-yellow-50 text-yellow-700 border-yellow-100' },
        processing: { text: 'Confirmée', color: 'bg-blue-50 text-blue-700 border-blue-100' },
        shipped: { text: 'Expédiée', color: 'bg-purple-50 text-purple-700 border-purple-100' },
        delivered: { text: 'Livrée', color: 'bg-green-50 text-green-700 border-green-100' },
        cancelled: { text: 'Annulée', color: 'bg-red-50 text-red-700 border-red-100' },
    };

    if (loading) return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Gestion des commandes</h2>
            <AdminStatsSkeleton />
            <AdminTableSkeleton cols={6} rows={8} />
        </div>
    );

    return (
        <div className="p-4 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-2xl font-bold text-gray-800">Gestion des commandes</h2>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {[
                    { label: 'Total commandes', value: stats.total, color: 'text-blue-600', bg: 'bg-blue-50', icon: Package },
                    { label: 'En attente', value: stats.pending, color: 'text-yellow-600', bg: 'bg-yellow-50', icon: Clock },
                    { label: 'Livrées', value: stats.delivered, color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle },
                    { label: 'Chiffre d\'affaires', value: `${stats.revenue.toLocaleString()} MAD`, color: 'text-purple-600', bg: 'bg-purple-50', icon: DollarSign },
                ].map(s => (
                    <div key={s.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">{s.label}</p>
                        <div className="flex items-end justify-between">
                            <p className={`text-xl sm:text-2xl font-bold ${s.color}`}>{s.value}</p>
                            <div className={`${s.bg} ${s.color} p-2.5 rounded-xl`}>
                                <s.icon className="w-5 h-5" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-grow w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Chercher par client, ID..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-all"
                    />
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <select
                        value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value)}
                        className="flex-1 md:w-48 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold uppercase tracking-widest text-gray-600 focus:outline-none"
                    >
                        <option value="all">Tous les statuts</option>
                        {Object.keys(statusLabels).map(s => (
                            <option key={s} value={s}>{statusLabels[s].text}</option>
                        ))}
                    </select>
                    <button className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl hover:bg-gray-100 transition-colors">
                        <Filter className="w-4 h-4 text-gray-400" />
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left min-w-[900px]">
                        <thead className="bg-gray-50/50 border-b border-gray-100 text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                            <tr>
                                <th className="px-6 py-5">ID</th>
                                <th className="px-6 py-5">Client</th>
                                <th className="px-6 py-5">Date</th>
                                <th className="px-6 py-5">Montant</th>
                                <th className="px-6 py-5">Statut</th>
                                <th className="px-6 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {paginatedOrders.map(o => (
                                <tr key={o.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-6 py-5 font-medium text-gray-400">#{o.id.toString().padStart(5, '0')}</td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-[10px]">
                                                {o.customer_name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <span className="font-bold text-gray-800">{o.customer_name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-gray-500">{new Date(o.created_at).toLocaleDateString('fr-CA')}</td>
                                    <td className="px-6 py-5 font-bold text-gray-900">{Number(o.total_amount).toLocaleString()} MAD</td>
                                    <td className="px-6 py-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${statusLabels[o.status]?.color}`}>
                                            {statusLabels[o.status]?.text}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => setSelectedOrder(o)}
                                                className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-black hover:text-white text-gray-600 rounded-xl transition-all font-bold text-xs"
                                            >
                                                Détails <ArrowUpRight className="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                                onClick={() => { setStatusModalOrder(o); setTempStatus(o.status); }}
                                                className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gold-600 hover:text-white text-gray-600 rounded-xl transition-all font-bold text-xs"
                                            >
                                                Statut <ArrowUpRight className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredOrders.length === 0 ? (
                    <div className="py-20 text-center text-gray-400">
                        <Package className="w-12 h-12 mx-auto mb-4 opacity-10" />
                        <p className="font-serif italic text-lg">Aucun résultat trouvé...</p>
                    </div>
                ) : (
                    <div className="p-8 sm:p-10 bg-white border-t border-gray-50 flex flex-col items-center gap-8">
                        <p className="text-sm text-gray-400 font-black uppercase tracking-[0.2em]">{filteredOrders.length} COMMANDES</p>
                        
                        {totalPages > 1 && (
                            <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6">
                                <button 
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                    className={`px-6 py-3 rounded-2xl font-bold transition-all border-2 ${currentPage === 1 ? 'border-gray-50 text-gray-300 bg-gray-50/50 cursor-not-allowed' : 'border-gray-100 text-gray-700 bg-white hover:border-black hover:text-black shadow-sm'}`}
                                >
                                    ← Précédent
                                </button>

                                <div className="flex items-center">
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p, index) => (
                                        <React.Fragment key={p}>
                                            {index > 0 && <div className="w-4 sm:w-8 h-[2px] bg-gray-200"></div>}
                                            <button 
                                                onClick={() => setCurrentPage(p)}
                                                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-sm font-black transition-all border-2 z-10 ${currentPage === p ? 'bg-black text-white border-black shadow-lg shadow-black/20 scale-110' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-400 hover:text-black'}`}
                                            >
                                                {p}
                                            </button>
                                        </React.Fragment>
                                    ))}
                                </div>

                                <button 
                                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                    disabled={currentPage === totalPages}
                                    className={`px-6 py-3 rounded-2xl font-bold transition-all border-2 ${currentPage === totalPages ? 'border-gray-50 text-gray-300 bg-gray-50/50 cursor-not-allowed' : 'border-gray-100 text-gray-700 bg-white hover:border-black hover:text-black shadow-sm'}`}
                                >
                                    Suivant →
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Order Details Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-2xl rounded-[32px] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 flex flex-col max-h-[90vh]">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                            <div>
                                <h3 className="text-xl font-bold text-gray-800">Détails de la commande</h3>
                                <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">ID #{selectedOrder.id.toString().padStart(5, '0')}</p>
                            </div>
                            <button onClick={() => setSelectedOrder(null)} className="p-2.5 bg-white border border-gray-100 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all shadow-sm">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
                            {/* Customer Info */}
                            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex items-center gap-6">
                                <div className="w-16 h-16 bg-black text-white text-xl font-bold rounded-2xl flex items-center justify-center shadow-lg">
                                    {selectedOrder.customer_name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="flex-grow">
                                    <p className="text-lg font-bold text-gray-900">{selectedOrder.customer_name}</p>
                                    <p className="text-sm text-gray-500">{selectedOrder.customer_email} · {selectedOrder.customer_phone}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-l-2 border-gold-500 pl-3">Informations</p>
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs text-gray-500">Date commande</span>
                                            <span className="text-xs font-bold">{new Date(selectedOrder.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs text-gray-500">Mode de paiement</span>
                                            <span className="text-xs font-bold">Paiement à la livraison</span>
                                        </div>
                                        <div className="flex justify-between items-start">
                                            <span className="text-xs text-gray-500">Adresse livraison</span>
                                            <span className="text-xs font-bold text-right max-w-[150px]">{selectedOrder.customer_address}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-l-2 border-green-500 pl-3">Suivi de la commande</p>
                                    <div className="relative pl-6 space-y-6 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-100">
                                        {[
                                            { label: 'Commande passée', date: selectedOrder.created_at, active: true },
                                            { label: 'Confirmée', date: null, active: selectedOrder.status !== 'pending' && selectedOrder.status !== 'cancelled' },
                                            { label: 'Expédiée', date: null, active: ['shipped', 'delivered'].includes(selectedOrder.status) },
                                            { label: 'Livrée', date: null, active: selectedOrder.status === 'delivered' },
                                        ].map((step, i) => (
                                            <div key={i} className="relative">
                                                <div className={`absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2 border-white shadow-sm ${step.active ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                                                <p className={`text-[11px] font-bold ${step.active ? 'text-gray-800' : 'text-gray-400'}`}>{step.label}</p>
                                                {step.date && <p className="text-[9px] text-gray-400">{new Date(step.date).toLocaleString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Articles */}
                            <div className="space-y-4">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Articles commandés</p>
                                <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
                                    <table className="w-full text-xs text-left">
                                        <thead className="bg-gray-50 border-b border-gray-100 text-gray-400">
                                            <tr>
                                                <th className="px-4 py-3 font-bold uppercase tracking-widest">Produit</th>
                                                <th className="px-4 py-3 font-bold uppercase tracking-widest text-center">Qté</th>
                                                <th className="px-4 py-3 font-bold uppercase tracking-widest text-right">Prix unit.</th>
                                                <th className="px-4 py-3 font-bold uppercase tracking-widest text-right">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {selectedOrder.items?.map((item, i) => (
                                                <tr key={i}>
                                                    <td className="px-4 py-4 font-bold text-gray-800">{item.product?.name || 'Produit supprimé'}</td>
                                                    <td className="px-4 py-4 text-center font-medium">{item.quantity}</td>
                                                    <td className="px-4 py-4 text-right">{item.price} MAD</td>
                                                    <td className="px-4 py-4 text-right font-bold">{item.price * item.quantity} MAD</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                        <tfoot className="bg-gray-50/50 font-bold border-t border-gray-100">
                                            <tr>
                                                <td colSpan={3} className="px-4 py-4 uppercase tracking-widest text-gray-500">Total</td>
                                                <td className="px-4 py-4 text-right text-base text-gold-600">{Number(selectedOrder.total_amount).toLocaleString()} MAD</td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex flex-wrap gap-3">
                            <button onClick={() => { setStatusModalOrder(selectedOrder); setTempStatus(selectedOrder.status); }} className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-gold-600 transition-all">
                                Changer statut <ArrowUpRight className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => handlePrint(selectedOrder)}
                                className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-white border border-gray-200 text-gray-600 text-[10px] font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-gray-50 transition-all"
                            >
                                Imprimer facture <FileText className="w-4 h-4" />
                            </button>
                            <button onClick={() => deleteOrder(selectedOrder.id)} className="px-5 py-3.5 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Change Status Modal */}
            {statusModalOrder && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-md rounded-[32px] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-8 duration-500">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-bold text-gray-800">Changer le statut</h3>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">#{statusModalOrder.id.toString().padStart(5, '0')} — {statusModalOrder.customer_name}</p>
                            </div>
                            <button onClick={() => setStatusModalOrder(null)} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                                <X className="w-5 h-5 text-gray-400" />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Statut actuel</span>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${statusLabels[statusModalOrder.status]?.color}`}>
                                    {statusLabels[statusModalOrder.status]?.text}
                                </span>
                            </div>

                            <div className="space-y-3">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">Choisir le nouveau statut</p>
                                <div className="grid grid-cols-2 gap-3">
                                    {Object.keys(statusLabels).map(s => (
                                        <button
                                            key={s}
                                            onClick={() => setTempStatus(s)}
                                            className={`p-4 rounded-2xl border-2 flex items-center gap-3 transition-all ${tempStatus === s ? 'bg-gold-50 border-gold-500' : 'bg-white border-gray-100 hover:border-gold-500/50 hover:bg-gold-50/10'}`}
                                        >
                                            <div className={`w-2.5 h-2.5 rounded-full ${statusLabels[s].color.split(' ')[1].replace('text-', 'bg-')} ${tempStatus === s ? 'ring-4 ring-gold-500/20' : ''}`}></div>
                                            <span className={`text-[10px] font-bold uppercase tracking-widest ${tempStatus === s ? 'text-gold-700' : 'text-gray-700'}`}>{statusLabels[s].text}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="p-6 bg-gray-50 border-t border-gray-100 flex gap-3">
                            <button onClick={() => setStatusModalOrder(null)} className="flex-1 py-3.5 bg-white border border-gray-200 text-gray-600 text-xs font-bold rounded-xl hover:bg-gray-50 transition-all">Annuler</button>
                            <button
                                onClick={() => updateStatus(statusModalOrder.id, tempStatus)}
                                disabled={tempStatus === statusModalOrder.status}
                                className={`flex-1 py-3.5 text-xs font-bold rounded-xl transition-all shadow-lg ${tempStatus === statusModalOrder.status ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-black text-white hover:bg-gold-600 shadow-black/10'}`}
                            >
                                Confirmer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// ─── Users ────────────────────────────────────────────────────
function Users() {
    const { user } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filterRole, setFilterRole] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');

    // New states for modals
    const [selectedUser, setSelectedUser] = useState(null);
    const [showRoleModal, setShowRoleModal] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [updating, setUpdating] = useState(false);
    const [tempRole, setTempRole] = useState(null);
    const [tempStatus, setTempStatus] = useState(null);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newUser, setNewUser] = useState({ name: '', email: '', password: '', is_admin: 0, status: 'active' });
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    useEffect(() => {
        setCurrentPage(1);
    }, [search, filterRole, filterStatus]);

    useEffect(() => {
        axios.get(`${API}/users`).then(r => setUsers(r.data.users)).catch(console.error).finally(() => setLoading(false));
    }, []);

    const handleDelete = async (id, name) => {
        const res = await Alert.confirm(`Supprimer l'utilisateur ${name} ?`);
        if (!res.isConfirmed) return;
        try {
            await axios.delete(`${API}/users/${id}`);
            setUsers(users.filter(u => u.id !== id));
            Alert.success('Utilisateur supprimé.');
        } catch (err) {
            Alert.error('Erreur lors de la suppression.');
        }
    };

    const handleRoleUpdate = async () => {
        if (!selectedUser) return;
        setUpdating(true);
        try {
            await axios.put(`${API}/users/${selectedUser.id}/role`, { is_admin: tempRole === 'admin' });
            setUsers(users.map(u => u.id === selectedUser.id ? { ...u, is_admin: tempRole === 'admin' } : u));
            Alert.success('Rôle mis à jour avec succès.');
            setShowRoleModal(false);
        } catch (err) {
            Alert.error('Erreur lors de la mise à jour du rôle.');
        } finally {
            setUpdating(false);
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        setUpdating(true);
        try {
            const r = await axios.post(`${API}/users`, newUser);
            setUsers([r.data.user, ...users]);
            setShowCreateModal(false);
            setNewUser({ name: '', email: '', password: '', is_admin: 0, status: 'active' });
            Alert.success(r.data.message);
        } catch (err) {
            const msg = err.response?.data?.message || '';
            if (msg.includes('validation.unique')) {
                Alert.error('Cette adresse email est déjà utilisée par un autre compte.');
            } else if (err.response?.data?.errors) {
                const firstError = Object.values(err.response.data.errors)[0][0];
                Alert.error(firstError);
            } else {
                Alert.error(msg || 'Erreur lors de la création.');
            }
        } finally {
            setUpdating(false);
        }
    };

    const handleStatusUpdate = async () => {
        if (!selectedUser) return;
        setUpdating(true);
        try {
            const r = await axios.post(`${API}/users/${selectedUser.id}/status`, { status: tempStatus });
            setUsers(users.map(u => u.id === selectedUser.id ? r.data.user : u));
            setSelectedUser(r.data.user);
            Alert.success(r.data.message || 'Statut mis à jour avec succès.');
            setShowStatusModal(false);
        } catch (err) {
            Alert.error(err.response?.data?.message || 'Erreur lors de la mise à jour du statut.');
        } finally {
            setUpdating(false);
        }
    };

    const handleBanToggle = async (user) => {
        const action = user.is_banned ? 'débannir' : 'bannir';
        const res = await Alert.confirm(`Souhaitez-vous vraiment ${action} ${user.name} ?`);
        if (!res.isConfirmed) return;

        try {
            const r = await axios.put(`${API}/users/${user.id}/ban`);
            setUsers(users.map(u => u.id === user.id ? r.data.user : u));
            setSelectedUser(r.data.user);
            Alert.success(r.data.message);
        } catch (err) {
            Alert.error('Erreur lors du changement de statut.');
        }
    };

    const handleResetPassword = async (user) => {
        const res = await Alert.confirm(`Réinitialiser le mot de passe de ${user.name} ?`);
        if (!res.isConfirmed) return;

        try {
            const r = await axios.post(`${API}/users/${user.id}/reset-password`);
            Alert.success(`Nouveau mot de passe : ${r.data.new_password}`);
        } catch (err) {
            Alert.error('Erreur lors de la réinitialisation.');
        }
    };

    const stats = {
        total: users.length,
        admins: users.filter(u => u.is_admin).length,
        active: users.filter(u => u.status === 'active').length,
        inactive: users.filter(u => u.status === 'inactive').length,
        banned: users.filter(u => u.status === 'banned').length
    };

    const filteredUsers = users.filter(u => {
        const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
        const matchesRole = filterRole === 'all' || (filterRole === 'admin' ? u.is_admin : !u.is_admin);
        const matchesStatus = filterStatus === 'all' || u.status === filterStatus;
        return matchesSearch && matchesRole && matchesStatus;
    });

    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;
    const paginatedUsers = filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    if (loading) return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Gestion des utilisateurs</h2>
            <AdminStatsSkeleton />
            <AdminTableSkeleton cols={6} rows={8} />
        </div>
    );

    return (
        <div className="p-4 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-2xl font-bold text-gray-800">Gestion des utilisateurs</h2>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-gold-600 transition-all shadow-lg shadow-black/10"
                >
                    + Nouvel utilisateur <ArrowUpRight className="w-4 h-4" />
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {[
                    { label: 'Total utilisateurs', value: stats.total, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Admins', value: stats.admins, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'Actifs', value: stats.active, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Bannis', value: stats.banned, color: 'text-red-600', bg: 'bg-red-50' },
                ].map(s => (
                    <div key={s.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">{s.label}</p>
                        <p className={`text-2xl sm:text-3xl font-bold ${s.color}`}>{s.value}</p>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Chercher par nom ou email..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-all"
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                        value={filterRole}
                        onChange={e => setFilterRole(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold uppercase tracking-widest text-gray-600 focus:outline-none"
                    >
                        <option value="all">Tous les rôles</option>
                        <option value="admin">Administrateurs</option>
                        <option value="client">Clients</option>
                    </select>
                    <select
                        value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold uppercase tracking-widest text-gray-600 focus:outline-none"
                    >
                        <option value="all">Tous les statuts</option>
                        <option value="active">Actif</option>
                        <option value="inactive">Inactif</option>
                        <option value="banned">Banni</option>
                    </select>
                </div>
            </div>

            {/* List Table */}
            <div className="bg-white rounded-[32px] border border-gray-100 shadow-2xl shadow-gray-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse table-auto">
                        <thead className="bg-gray-50/50 border-b border-gray-100 text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                            <tr>
                                <th className="pl-10 pr-6 py-8">Utilisateur</th>
                                <th className="px-4 py-8 text-center w-24">Rôle</th>
                                <th className="px-4 py-8 text-center w-24">Statut</th>
                                <th className="px-4 py-8 text-center w-32">Inscription</th>
                                <th className="px-4 py-8 text-center w-24">Commandes</th>
                                <th className="pl-6 pr-10 py-8 text-right w-64">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {paginatedUsers.map(u => (
                                <tr key={u.id} className="hover:bg-gray-50/40 transition-colors group">
                                    <td className="pl-10 pr-6 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center font-bold text-sm shadow-sm transition-transform group-hover:scale-110 duration-300 ${u.is_admin ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                                                {u.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-bold text-gray-900 group-hover:text-gold-600 transition-colors truncate text-base">{u.name}</p>
                                                <p className="text-xs text-gray-400 truncate">{u.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6 text-center">
                                        <span className={`inline-flex px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em] border transition-all ${u.is_admin ? 'bg-purple-50 text-purple-600 border-purple-100 group-hover:bg-purple-600 group-hover:text-white' : 'bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600 group-hover:text-white'}`}>
                                            {u.is_admin ? 'Admin' : 'Client'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-6 text-center">
                                        <button
                                            onClick={() => { setSelectedUser(u); setTempStatus(u.status || 'active'); setShowStatusModal(true); }}
                                            className={`inline-flex px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em] border transition-all hover:scale-110 active:scale-95 ${u.status === 'banned' ? 'bg-red-50 text-red-600 border-red-100 hover:bg-red-600 hover:text-white' :
                                                    u.status === 'inactive' ? 'bg-gray-50 text-gray-400 border-gray-100 hover:bg-gray-400 hover:text-white' :
                                                        'bg-green-50 text-green-600 border-green-100 hover:bg-green-600 hover:text-white'
                                                }`}
                                        >
                                            {(u.status || 'active') === 'active' ? 'Actif' : (u.status || 'inactive') === 'inactive' ? 'Inactif' : 'Banni'}
                                        </button>
                                    </td>
                                    <td className="px-4 py-6 text-center text-gray-500 font-bold text-[11px] whitespace-nowrap">
                                        {new Date(u.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                                    </td>
                                    <td className="px-4 py-6 text-center">
                                        <span className="font-black text-gray-900 text-base">{u.orders_count || 0}</span>
                                    </td>
                                    <td className="pl-6 pr-10 py-6">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => { setSelectedUser(u); setShowProfileModal(true); }}
                                                className="group/btn flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-100 text-gray-600 rounded-xl hover:border-black hover:text-black transition-all font-bold text-[10px] uppercase tracking-widest shadow-sm whitespace-nowrap"
                                            >
                                                Profil <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                            </button>
                                            <button
                                                onClick={() => { setSelectedUser(u); setTempRole(u.is_admin ? 'admin' : 'client'); setShowRoleModal(true); }}
                                                className="group/btn flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-100 text-gray-600 rounded-xl hover:border-black hover:text-black transition-all font-bold text-[10px] uppercase tracking-widest shadow-sm whitespace-nowrap"
                                            >
                                                Rôle <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(u.id, u.name)}
                                                disabled={u.id === user?.id}
                                                className={`p-2.5 transition-all rounded-xl ${u.id === user?.id
                                                        ? 'text-gray-100 cursor-not-allowed opacity-20'
                                                        : 'text-gray-300 hover:text-red-500 hover:bg-red-50'
                                                    }`}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Table Footer / Pagination */}
                <div className="p-8 sm:p-10 bg-white border-t border-gray-50 flex flex-col items-center gap-8">
                    <p className="text-sm text-gray-400 font-black uppercase tracking-[0.2em]">{filteredUsers.length} UTILISATEURS</p>
                    
                    {totalPages > 1 && (
                        <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6">
                            <button 
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className={`px-6 py-3 rounded-2xl font-bold transition-all border-2 ${currentPage === 1 ? 'border-gray-50 text-gray-300 bg-gray-50/50 cursor-not-allowed' : 'border-gray-100 text-gray-700 bg-white hover:border-black hover:text-black shadow-sm'}`}
                            >
                                ← Précédent
                            </button>

                            <div className="flex items-center">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p, index) => (
                                    <React.Fragment key={p}>
                                        {index > 0 && <div className="w-4 sm:w-8 h-[2px] bg-gray-200"></div>}
                                        <button 
                                            onClick={() => setCurrentPage(p)}
                                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-sm font-black transition-all border-2 z-10 ${currentPage === p ? 'bg-black text-white border-black shadow-lg shadow-black/20 scale-110' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-400 hover:text-black'}`}
                                        >
                                            {p}
                                        </button>
                                    </React.Fragment>
                                ))}
                            </div>

                            <button 
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className={`px-6 py-3 rounded-2xl font-bold transition-all border-2 ${currentPage === totalPages ? 'border-gray-50 text-gray-300 bg-gray-50/50 cursor-not-allowed' : 'border-gray-100 text-gray-700 bg-white hover:border-black hover:text-black shadow-sm'}`}
                            >
                                Suivant →
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Role Modification Modal */}
            {showRoleModal && selectedUser && (
                <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-lg rounded-[32px] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-8 duration-500">
                        <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-800">Modifier le rôle</h3>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">Rôle actuel :</span>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${selectedUser.is_admin ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                                    {selectedUser.is_admin ? 'Admin' : 'Client'}
                                </span>
                            </div>
                        </div>

                        <div className="p-8 space-y-8">
                            {/* User Info Recap */}
                            <div className="flex items-center gap-5 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shadow-inner ${selectedUser.is_admin ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                                    {selectedUser.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 text-lg">{selectedUser.name}</p>
                                    <p className="text-sm text-gray-500">{selectedUser.email}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Choisir le nouveau rôle</p>

                                {/* Admin Option */}
                                <button
                                    onClick={() => setTempRole('admin')}
                                    className={`w-full p-6 rounded-[24px] border-2 text-left transition-all relative group ${tempRole === 'admin' ? 'bg-purple-50 border-purple-500 shadow-lg shadow-purple-500/10' : 'bg-white border-gray-100 hover:border-purple-200'}`}
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <h4 className={`font-bold ${tempRole === 'admin' ? 'text-purple-700' : 'text-gray-900'}`}>Admin</h4>
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${tempRole === 'admin' ? 'bg-purple-500 text-white' : 'bg-purple-50 text-purple-600'}`}>Admin</span>
                                    </div>
                                    <p className={`text-xs leading-relaxed mb-4 ${tempRole === 'admin' ? 'text-purple-600/80' : 'text-gray-500'}`}>
                                        Accès complet au tableau de bord, gestion des commandes, produits et utilisateurs.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {['Commandes', 'Produits', 'Utilisateurs', 'Rapports'].map(tag => (
                                            <span key={tag} className={`px-3 py-1 rounded-lg text-[9px] font-bold ${tempRole === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-50 text-gray-400'}`}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    {tempRole === 'admin' && <div className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center"><CheckCircle className="w-4 h-4 text-white" /></div>}
                                </button>

                                {/* Client Option */}
                                <button
                                    onClick={() => setTempRole('client')}
                                    className={`w-full p-6 rounded-[24px] border-2 text-left transition-all relative group ${tempRole === 'client' ? 'bg-blue-50 border-blue-500 shadow-lg shadow-blue-500/10' : 'bg-white border-gray-100 hover:border-blue-200'}`}
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <h4 className={`font-bold ${tempRole === 'client' ? 'text-blue-700' : 'text-gray-900'}`}>Client</h4>
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${tempRole === 'client' ? 'bg-blue-500 text-white' : 'bg-blue-50 text-blue-600'}`}>Client</span>
                                    </div>
                                    <p className={`text-xs leading-relaxed mb-4 ${tempRole === 'client' ? 'text-blue-600/80' : 'text-gray-500'}`}>
                                        Accès limité — peut consulter ses commandes et gérer son profil uniquement.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {['Mes commandes', 'Mon profil'].map(tag => (
                                            <span key={tag} className={`px-3 py-1 rounded-lg text-[9px] font-bold ${tempRole === 'client' ? 'bg-blue-100 text-blue-700' : 'bg-gray-50 text-gray-400'}`}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    {tempRole === 'client' && <div className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"><CheckCircle className="w-4 h-4 text-white" /></div>}
                                </button>
                            </div>
                        </div>

                        <div className="p-8 bg-gray-50 border-t border-gray-100 flex gap-4">
                            <button
                                onClick={() => setShowRoleModal(false)}
                                className="flex-1 py-4 bg-white border border-gray-200 text-gray-700 text-sm font-bold rounded-2xl hover:bg-gray-100 transition-all"
                            >
                                Annuler
                            </button>
                            <button
                                onClick={handleRoleUpdate}
                                disabled={updating || (tempRole === (selectedUser.is_admin ? 'admin' : 'client'))}
                                className={`flex-1 py-4 text-sm font-bold rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 ${updating || (tempRole === (selectedUser.is_admin ? 'admin' : 'client')) ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gold-600'}`}
                            >
                                {updating ? 'Mise à jour...' : <>Confirmer <ArrowUpRight className="w-4 h-4" /></>}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* User Status Modal */}
            {showStatusModal && selectedUser && (
                <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                        <div className="p-8">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center">
                                        <Filter className="w-6 h-6 text-gray-900" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">Modifier le statut</h3>
                                        <p className="text-sm text-gray-500">{selectedUser.name}</p>
                                    </div>
                                </div>
                                <button onClick={() => setShowStatusModal(false)} className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                                    <X className="w-5 h-5 text-gray-400" />
                                </button>
                            </div>

                            <div className="space-y-3">
                                {[
                                    { id: 'active', label: 'Actif', desc: 'L\'utilisateur peut se connecter et commander normalement.', color: 'green' },
                                    { id: 'inactive', label: 'Inactif', desc: 'Compte temporairement suspendu ou inactif.', color: 'gray' },
                                    { id: 'banned', label: 'Banni', desc: 'Accès totalement bloqué. Impossible de se reconnecter.', color: 'red' },
                                ].map(option => (
                                    <button
                                        key={option.id}
                                        onClick={() => setTempStatus(option.id)}
                                        className={`w-full p-5 rounded-[24px] border-2 text-left transition-all relative group ${tempStatus === option.id ? `border-${option.color}-500 bg-${option.color}-50` : 'border-gray-100 bg-white hover:border-gray-200'}`}
                                    >
                                        <div className="flex justify-between items-center mb-1">
                                            <span className={`font-bold ${tempStatus === option.id ? (option.id === 'active' ? 'text-green-700' : option.id === 'inactive' ? 'text-gray-700' : 'text-red-700') : 'text-gray-900'}`}>{option.label}</span>
                                            {tempStatus === option.id && <CheckCircle className={`w-5 h-5 ${option.id === 'active' ? 'text-green-500' : option.id === 'inactive' ? 'text-gray-500' : 'text-red-500'}`} />}
                                        </div>
                                        <p className={`text-[11px] leading-relaxed ${tempStatus === option.id ? 'opacity-80' : 'text-gray-500'}`}>
                                            {option.desc}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 bg-gray-50 border-t border-gray-100 flex gap-4">
                            <button onClick={() => setShowStatusModal(false)} className="flex-1 py-4 bg-white border border-gray-200 text-gray-700 text-sm font-bold rounded-2xl hover:bg-gray-100 transition-all">
                                Annuler
                            </button>
                            <button
                                onClick={handleStatusUpdate}
                                disabled={updating || tempStatus === selectedUser.status}
                                className={`flex-1 py-4 text-sm font-bold rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 ${updating || tempStatus === selectedUser.status ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gold-600'}`}
                            >
                                {updating ? 'Mise à jour...' : 'Enregistrer'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* User Profile Modal */}
            {showProfileModal && selectedUser && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    {selectedUser.is_admin ? (
                        /* ADMIN PROFILE VIEW (Unchanged as requested) */
                        <div className="bg-white w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                            <div className="relative h-32 bg-gradient-to-r from-gray-900 to-gray-800">
                                <button onClick={() => setShowProfileModal(false)} className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="px-8 pb-10">
                                <div className="relative -mt-16 mb-6">
                                    <div className={`w-32 h-32 rounded-3xl border-4 border-white shadow-xl flex items-center justify-center text-3xl font-black bg-purple-100 text-purple-600`}>
                                        {selectedUser.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 flex gap-2">
                                        <span className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-2 border-white shadow-lg bg-purple-500 text-white">
                                            Admin
                                        </span>
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-2 border-white shadow-lg text-white ${selectedUser.status === 'banned' ? 'bg-red-500' :
                                                selectedUser.status === 'inactive' ? 'bg-gray-400' : 'bg-green-500'
                                            }`}>
                                            {selectedUser.status === 'active' ? 'Actif' : selectedUser.status === 'inactive' ? 'Inactif' : 'Banni'}
                                        </span>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h3 className="text-3xl font-bold text-gray-900">{selectedUser.name}</h3>
                                    <p className="text-gray-500 font-medium">{selectedUser.email}</p>
                                </div>

                                <div className="space-y-1">
                                    {[
                                        { label: 'Téléphone', value: selectedUser.phone || 'Non renseigné', icon: Phone },
                                        { label: 'Date d\'inscription', value: new Date(selectedUser.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }), icon: Calendar },
                                        { label: 'Dernière connexion', value: selectedUser.last_login_at ? new Date(selectedUser.last_login_at).toLocaleString('fr-FR') : 'Jamais', icon: Clock },
                                        { label: 'Ville', value: selectedUser.city || 'Non renseignée', icon: MapPin },
                                        { label: 'Commandes gérées', value: `${selectedUser.orders_count || 0} commandes`, icon: Package },
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0 group">
                                            <div className="flex items-center gap-4 text-gray-400 group-hover:text-gray-900 transition-colors">
                                                <item.icon className="w-4 h-4" />
                                                <span className="text-sm font-bold uppercase tracking-widest text-[10px]">{item.label}</span>
                                            </div>
                                            <span className="text-sm font-bold text-gray-900">{item.value}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-10 pt-8 border-t border-gray-100">
                                    <button
                                        onClick={() => setShowProfileModal(false)}
                                        className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-gold-600 transition-all shadow-xl shadow-black/10 flex items-center justify-center gap-2"
                                    >
                                        Fermer le profil
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* CLIENT PROFILE VIEW (New detailed layout) */
                        <div className="bg-[#F8F9FA] w-full max-w-2xl rounded-[32px] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 duration-500 max-h-[90vh] flex flex-col">
                            {/* Scrollable Area */}
                            <div className="overflow-y-auto flex-1 p-8 space-y-6">
                                {/* Header */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-5">
                                        <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold border-4 border-white shadow-sm ${selectedUser.is_banned ? 'bg-red-50 text-red-600' : 'bg-[#F3EFE5] text-[#8B7355]'}`}>
                                            {selectedUser.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-900 leading-tight">{selectedUser.name}</h3>
                                            <p className="text-sm text-gray-500 font-medium mb-2">{selectedUser.email}</p>
                                            <div className="flex gap-2">
                                                <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider">Client</span>
                                                {selectedUser.status === 'banned' && (
                                                    <span className="px-3 py-1 rounded-lg bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-wider">Banni</span>
                                                )}
                                                {selectedUser.status === 'inactive' && (
                                                    <span className="px-3 py-1 rounded-lg bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-wider">Inactif</span>
                                                )}
                                                {selectedUser.status === 'active' && (
                                                    <span className="px-3 py-1 rounded-lg bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-wider">Actif</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => setShowProfileModal(false)} className="p-3 hover:bg-gray-200/50 rounded-full transition-colors">
                                        <X className="w-6 h-6 text-gray-400" />
                                    </button>
                                </div>

                                {/* Ban Alert */}
                                {selectedUser.is_banned && (
                                    <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                        <p className="text-xs font-bold text-red-700">
                                            Ce compte est banni depuis le {new Date(selectedUser.banned_at).toLocaleDateString('fr-FR')} — accès bloqué.
                                        </p>
                                    </div>
                                )}

                                {/* Info Card */}
                                <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden">
                                    {[
                                        { label: 'Téléphone', value: selectedUser.phone || 'Non renseigné' },
                                        { label: 'Date d\'inscription', value: new Date(selectedUser.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) },
                                        { label: 'Dernière connexion', value: selectedUser.last_login_at ? new Date(selectedUser.last_login_at).toLocaleString('fr-FR') : 'Jamais' },
                                        { label: 'Ville', value: selectedUser.city || 'Non renseignée' },
                                        selectedUser.is_banned && { label: 'Raison du ban', value: selectedUser.ban_reason || 'Comportement abusif', color: 'text-red-600' },
                                    ].filter(Boolean).map((item, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-5 border-b border-gray-50 last:border-0">
                                            <span className="text-sm text-gray-500 font-medium">{item.label}</span>
                                            <span className={`text-sm font-bold ${item.color || 'text-gray-900'}`}>{item.value}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Order History */}
                                <div className="space-y-4">
                                    <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">Historique des commandes ({selectedUser.orders_count})</h4>
                                    <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm p-4 space-y-3">
                                        {selectedUser.orders?.length > 0 ? (
                                            selectedUser.orders.map((order, idx) => (
                                                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-gray-50 hover:border-gray-200 transition-all group">
                                                    <div className="flex items-center gap-4">
                                                        <span className="text-xs font-black text-gray-400">#{order.id.toString().padStart(5, '0')}</span>
                                                        <span className="text-sm font-bold text-gray-600">{new Date(order.created_at).toLocaleDateString('fr-FR')}</span>
                                                    </div>
                                                    <div className="flex items-center gap-6">
                                                        <span className="text-sm font-black text-gray-900">{order.total_amount} MAD</span>
                                                        <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider ${order.status === 'cancelled' ? 'bg-red-50 text-red-600' :
                                                                order.status === 'delivered' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                                                            }`}>{order.status === 'cancelled' ? 'Annulée' : order.status === 'delivered' ? 'Livrée' : 'En cours'}</span>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-center py-4 text-xs text-gray-400 font-bold uppercase tracking-widest">Aucune commande</p>
                                        )}
                                    </div>
                                </div>

                                {/* Recent Activity (Partially Dynamic) */}
                                <div className="space-y-4">
                                    <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">Activité récente</h4>
                                    <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm p-6 space-y-5">
                                        {[
                                            selectedUser.last_login_at && { text: 'Dernière connexion réussie', date: new Date(selectedUser.last_login_at).toLocaleString('fr-FR') },
                                            selectedUser.is_banned && { text: `Compte banni : ${selectedUser.ban_reason}`, date: new Date(selectedUser.banned_at).toLocaleString('fr-FR') },
                                            { text: 'Compte créé', date: new Date(selectedUser.created_at).toLocaleString('fr-FR') },
                                        ].filter(Boolean).map((act, idx) => (
                                            <div key={idx} className="flex items-center justify-between">
                                                <p className="text-sm font-bold text-gray-800">{act.text}</p>
                                                <p className="text-[11px] font-medium text-gray-400">{act.date}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Actions Footer */}
                            <div className="p-8 bg-white border-t border-gray-100 relative">
                                <div className="flex flex-wrap gap-3">
                                    <button
                                        onClick={() => { setTempStatus(selectedUser.status || 'active'); setShowStatusModal(true); }}
                                        className={`flex items-center gap-2 px-5 py-3 border rounded-xl transition-all font-bold text-xs shadow-sm bg-white border-gray-200 text-gray-900 hover:bg-gray-50`}
                                    >
                                        Modifier Statut <ArrowUpRight className="w-3.5 h-3.5" />
                                    </button>
                                </div>

                                {/* Floating Down Arrow from Screenshot */}
                                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
                                    <button onClick={() => setShowProfileModal(false)} className="w-12 h-12 bg-white rounded-full shadow-xl border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-all group">
                                        <ChevronDown className="w-6 h-6 group-hover:translate-y-0.5 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Create User Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                        <form onSubmit={handleCreateUser}>
                            <div className="p-8">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center">
                                            <UserPlus className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900">Nouvel utilisateur</h3>
                                            <p className="text-sm text-gray-500">Créer un compte manuellement</p>
                                        </div>
                                    </div>
                                    <button type="button" onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                                        <X className="w-5 h-5 text-gray-400" />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 mb-2 block">Nom complet</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="Ex: John Doe"
                                            value={newUser.name}
                                            onChange={e => setNewUser({ ...newUser, name: e.target.value })}
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 mb-2 block">Adresse Email</label>
                                        <input
                                            required
                                            type="email"
                                            placeholder="email@exemple.com"
                                            value={newUser.email}
                                            onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 mb-2 block">Mot de passe</label>
                                        <input
                                            required
                                            type="password"
                                            placeholder="••••••••"
                                            value={newUser.password}
                                            onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 mb-2 block">Rôle</label>
                                            <select
                                                value={newUser.is_admin}
                                                onChange={e => setNewUser({ ...newUser, is_admin: parseInt(e.target.value) })}
                                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold appearance-none focus:outline-none"
                                            >
                                                <option value={0}>Client</option>
                                                <option value={1}>Admin</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 mb-2 block">Statut initial</label>
                                            <select
                                                value={newUser.status}
                                                onChange={e => setNewUser({ ...newUser, status: e.target.value })}
                                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold appearance-none focus:outline-none"
                                            >
                                                <option value="active">Actif</option>
                                                <option value="inactive">Inactif</option>
                                                <option value="banned">Banni</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 bg-gray-50 border-t border-gray-100 flex gap-4">
                                <button type="button" onClick={() => setShowCreateModal(false)} className="flex-1 py-4 bg-white border border-gray-200 text-gray-700 text-sm font-bold rounded-2xl hover:bg-gray-100 transition-all">
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    disabled={updating}
                                    className={`flex-1 py-4 text-sm font-bold rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 ${updating ? 'bg-gray-200 text-gray-400' : 'bg-black text-white hover:bg-gold-600'}`}
                                >
                                    {updating ? 'Création...' : 'Créer l\'utilisateur'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

// ─── Admin App ────────────────────────────────────────────────
export default function AdminApp() {
    const { user, logout } = useAuth();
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
