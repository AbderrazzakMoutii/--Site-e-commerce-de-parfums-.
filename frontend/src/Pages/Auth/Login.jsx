import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Login() {
    const { login } = useAuth();
    const navigate  = useNavigate();

    const [form, setForm]       = useState({ email: '', password: '' });
    const [error, setError]     = useState('');
    const [loading, setLoading] = useState(false);
    const [showPwd, setShowPwd] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(form.email, form.password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.errors?.email?.[0] || err.response?.data?.message || 'Erreur de connexion.');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Left decorative panel */}
            <div className="hidden lg:flex lg:w-1/2 bg-black relative overflow-hidden">
                <img src="/images/hero.png" alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                <div className="relative z-10 flex flex-col justify-center px-16 text-white">
                    <Link to="/" className="text-3xl font-serif font-bold tracking-tighter mb-12">
                        MOUTII<span className="text-yellow-500">PARFUMS</span>
                    </Link>
                    <h2 className="text-5xl font-serif font-bold leading-tight mb-6">
                        Bienvenue <br />à nouveau.
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed max-w-md">
                        Connectez-vous pour accéder à votre historique de commandes et profiter d'offres exclusives.
                    </p>
                    <div className="mt-16 flex items-center gap-4">
                        <div className="w-12 h-px bg-yellow-500"></div>
                        <span className="text-yellow-500 text-xs tracking-[0.3em] uppercase font-bold">L'art de la parfumerie</span>
                    </div>
                </div>
            </div>

            {/* Right form panel */}
            <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24">
                <div className="max-w-md w-full mx-auto">
                    <Link to="/" className="lg:hidden block text-2xl font-serif font-bold tracking-tighter mb-10 text-center">
                        MOUTII<span className="text-yellow-500">PARFUMS</span>
                    </Link>

                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Connexion</h1>
                    <p className="text-gray-500 mb-8">
                        Pas encore de compte ?{' '}
                        <Link to="/register" className="text-yellow-600 font-semibold hover:underline">Creer un compte</Link>
                    </p>

                    {error && (
                        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Adresse email</label>
                            <input
                                type="email" required
                                value={form.email}
                                onChange={e => setForm({...form, email: e.target.value})}
                                placeholder="vous@example.com"
                                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all placeholder-gray-300"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe</label>
                            <div className="relative">
                                <input
                                    type={showPwd ? 'text' : 'password'} required
                                    value={form.password}
                                    onChange={e => setForm({...form, password: e.target.value})}
                                    placeholder="Min. 8 caractères"
                                    className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all placeholder-gray-300 pr-12"
                                />
                                <button type="button" onClick={() => setShowPwd(!showPwd)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                        <button type="submit" disabled={loading}
                            className="w-full bg-black hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-60 shadow-lg shadow-black/10 mt-2">
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                    </svg>
                                    Connexion...
                                </span>
                            ) : <><span>Se connecter</span><ArrowRight className="w-4 h-4" /></>}
                        </button>
                    </form>

                    <Link to="/" className="mt-8 flex items-center justify-center text-sm text-gray-400 hover:text-gray-600 transition-colors gap-1">
                        Retour à la boutique
                    </Link>
                </div>
            </div>
        </div>
    );
}
