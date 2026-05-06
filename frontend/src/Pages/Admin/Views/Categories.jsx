import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Edit2, Trash2 } from 'lucide-react';
import Alert from '../../../utils/Alert';

const API = 'https://projetparfums-production.up.railway.app/api/admin';

export default function Categories() {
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
