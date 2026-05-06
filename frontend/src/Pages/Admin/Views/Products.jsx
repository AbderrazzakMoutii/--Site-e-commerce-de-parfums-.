import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Edit2, Trash2 } from 'lucide-react';
import Alert from '../../../utils/Alert';
import { AdminTableSkeleton } from '../../../Components/Skeleton';

const API = 'https://projetparfums-production.up.railway.app/api/admin';

export default function Products() {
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
            await axios.post(url, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            Alert.success(editing ? 'Produit mis à jour !' : 'Produit créé !');
            setShowForm(false);
            load(); 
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
                                        {imagePreview && (
                                            <div className="absolute inset-0 bg-black/40 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none md:pointer-events-auto">
                                                <span className="bg-white/90 text-gray-900 text-xs font-bold px-4 py-2 rounded-full">Changer l'image</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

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
