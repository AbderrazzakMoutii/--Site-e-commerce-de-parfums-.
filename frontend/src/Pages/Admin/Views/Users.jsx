import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, UserPlus, Mail, Phone, MapPin, Trash2, ShieldCheck, User } from 'lucide-react';
import Alert from '../../../utils/Alert';
import { AdminTableSkeleton } from '../../../Components/Skeleton';

const API = 'https://projetparfums-production.up.railway.app/api/admin';

export default function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        axios.get(`${API}/users`).then(r => setUsers(r.data.users)).catch(console.error).finally(() => setLoading(false));
    }, []);

    const deleteUser = async (id, name) => {
        if (id === 1) return Alert.error("L'administrateur principal ne peut pas être supprimé.");
        const res = await Alert.confirm(`Supprimer l'utilisateur "${name}" ?`);
        if (!res.isConfirmed) return;
        try {
            await axios.delete(`${API}/users/${id}`);
            setUsers(users.filter(u => u.id !== id));
            Alert.success('Utilisateur supprimé.');
        } catch (err) {
            Alert.error('Erreur lors de la suppression.');
        }
    };

    const filtered = users.filter(u => 
        u.name.toLowerCase().includes(search.toLowerCase()) || 
        u.email.toLowerCase().includes(search.toLowerCase())
    );

    const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
    const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    if (loading) return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Gestion des Utilisateurs</h2>
                <div className="w-48 h-12 bg-gray-200 animate-pulse rounded-xl"></div>
            </div>
            <AdminTableSkeleton cols={5} rows={10} />
        </div>
    );

    return (
        <div className="p-4 sm:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Gestion des Utilisateurs</h2>
                <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2 w-full sm:w-auto">
                    <Search className="w-5 h-5 text-gray-400 ml-2" />
                    <input 
                        type="text" 
                        placeholder="Rechercher par nom ou email..." 
                        className="bg-transparent border-none focus:ring-0 text-sm w-full sm:w-64"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-[32px] text-white shadow-xl">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center"><User className="w-6 h-6 text-yellow-500" /></div>
                        <div><p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Total Clients</p><p className="text-3xl font-bold">{users.length}</p></div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-gray-400 text-[10px] uppercase tracking-[0.3em] border-b border-gray-50">
                                <th className="px-8 py-6">Utilisateur</th>
                                <th className="px-8 py-6">Coordonnées</th>
                                <th className="px-8 py-6">Rôle</th>
                                <th className="px-8 py-6">Inscrit le</th>
                                <th className="px-8 py-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {paginated.map(u => (
                                <tr key={u.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center font-bold text-gray-400 text-lg uppercase">{u.name.charAt(0)}</div>
                                            <div><p className="font-bold text-gray-900">{u.name}</p><p className="text-[10px] text-gray-400 uppercase tracking-widest">ID #{u.id}</p></div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-xs text-gray-600"><Mail className="w-3 h-3" /> {u.email}</div>
                                            {u.phone && <div className="flex items-center gap-2 text-xs text-gray-600"><Phone className="w-3 h-3" /> {u.phone}</div>}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        {u.is_admin ? (
                                            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 w-fit"><ShieldCheck className="w-3 h-3" /> Administrateur</span>
                                        ) : (
                                            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-[10px] font-black uppercase tracking-wider w-fit">Client VIP</span>
                                        )}
                                    </td>
                                    <td className="px-8 py-6 text-gray-500 text-xs">{new Date(u.created_at).toLocaleDateString('fr-FR')}</td>
                                    <td className="px-8 py-6 text-right">
                                        {u.id !== 1 && (
                                            <button onClick={() => deleteUser(u.id, u.name)} className="p-3 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all"><Trash2 className="w-5 h-5" /></button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {/* Pagination */}
                <div className="p-8 bg-gray-50/30 flex justify-between items-center border-t border-gray-50">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{filtered.length} Utilisateurs au total</p>
                    {totalPages > 1 && (
                        <div className="flex gap-2">
                            <button 
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => p - 1)}
                                className="px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] bg-white border border-gray-200 rounded-2xl disabled:opacity-50 hover:border-black transition-all"
                            >Précédent</button>
                            <button 
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] bg-white border border-gray-200 rounded-2xl disabled:opacity-50 hover:border-black transition-all"
                            >Suivant</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
