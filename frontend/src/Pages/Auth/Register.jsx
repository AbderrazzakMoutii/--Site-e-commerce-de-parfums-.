import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Eye, EyeOff, ArrowRight, Check } from 'lucide-react';

export default function Register() {
    const { register } = useAuth();
    const navigate     = useNavigate();

    const [form, setForm]       = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const [errors, setErrors]   = useState({});
    const [loading, setLoading] = useState(false);
    const [showPwd, setShowPwd] = useState(false);

    const passwordChecks = [
        { label: 'Au moins 8 caractères', ok: form.password.length >= 8 },
        { label: 'Contient un chiffre', ok: /\d/.test(form.password) },
        { label: 'Les mots de passe correspondent', ok: form.password === form.password_confirmation && form.password_confirmation.length > 0 },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setLoading(true);
        try {
            await register(form.name, form.email, form.password, form.password_confirmation);
            navigate('/');
        } catch (err) {
            setErrors(err.response?.data?.errors || { general: [err.response?.data?.message || 'Erreur lors de l\'inscription.'] });
        }
        setLoading(false);
    };

    const field = (key, label, type = 'text', placeholder = '') => (
        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
            <input
                type={type} required
                value={form[key]}
                onChange={e => setForm({...form, [key]: e.target.value})}
                placeholder={placeholder}
                className={`w-full bg-gray-50/50 border rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all placeholder-gray-300 ${errors[key] ? 'border-red-300 bg-red-50/30' : 'border-gray-200'}`}
            />
            {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key][0]}</p>}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Left decorative panel */}
            <div className="hidden lg:flex lg:w-1/2 bg-black relative overflow-hidden">
                <img src="/images/product1.png" alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
                <div className="relative z-10 flex flex-col justify-center px-16 text-white">
                    <Link to="/" className="text-3xl font-serif font-bold tracking-tighter mb-12">
                        MOUTII<span className="text-yellow-500">PARFUMS</span>
                    </Link>
                    <h2 className="text-5xl font-serif font-bold leading-tight mb-6">
                        Rejoignez <br />notre univers.
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed max-w-md">
                        Créez votre compte et achetez en quelques clics. Suivez vos commandes et découvrez des offres réservées aux membres.
                    </p>
                    <div className="mt-12 space-y-4">
                        {['Livraison rapide partout au Maroc', 'Paiement sécurisé à la livraison', 'Suivi de commandes en temps réel'].map(b => (
                            <div key={b} className="flex items-center gap-3 text-gray-300">
                                <div className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                                    <Check className="w-3 h-3 text-yellow-400" />
                                </div>
                                <span className="text-sm">{b}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right form panel */}
            <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12">
                <div className="max-w-md w-full mx-auto">
                    <Link to="/" className="lg:hidden block text-2xl font-serif font-bold tracking-tighter mb-10 text-center">
                        MOUTII<span className="text-yellow-500">PARFUMS</span>
                    </Link>

                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Créer un compte</h1>
                    <p className="text-gray-500 mb-8">
                        Déjà inscrit ?{' '}
                        <Link to="/login" className="text-yellow-600 font-semibold hover:underline">Se connecter</Link>
                    </p>

                    {errors.general && (
                        <div className="mb-5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium">
                            {errors.general[0]}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {field('name', 'Nom complet', 'text', 'Votre nom')}
                        {field('email', 'Adresse email', 'email', 'vous@example.com')}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe</label>
                            <div className="relative">
                                <input
                                    type={showPwd ? 'text' : 'password'} required
                                    value={form.password}
                                    onChange={e => setForm({...form, password: e.target.value})}
                                    placeholder="Min. 8 caractères"
                                    className={`w-full bg-gray-50/50 border rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all placeholder-gray-300 pr-12 ${errors.password ? 'border-red-300 bg-red-50/30' : 'border-gray-200'}`}
                                />
                                <button type="button" onClick={() => setShowPwd(!showPwd)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password[0]}</p>}
                        </div>

                        {field('password_confirmation', 'Confirmer le mot de passe', 'password', 'Repetez votre mot de passe')}

                        {/* Password strength indicators */}
                        {form.password.length > 0 && (
                            <div className="space-y-1.5 p-3 bg-gray-50 rounded-lg">
                                {passwordChecks.map(c => (
                                    <div key={c.label} className={`flex items-center gap-2 text-xs transition-colors ${c.ok ? 'text-green-600' : 'text-gray-400'}`}>
                                        <div className={`w-4 h-4 rounded-full flex items-center justify-center transition-colors ${c.ok ? 'bg-green-100' : 'bg-gray-200'}`}>
                                            <Check className="w-2.5 h-2.5" />
                                        </div>
                                        {c.label}
                                    </div>
                                ))}
                            </div>
                        )}

                        <button type="submit" disabled={loading}
                            className="w-full bg-black hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-60 shadow-lg shadow-black/10 mt-2">
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                    </svg>
                                    Création en cours...
                                </span>
                            ) : <><span>Créer mon compte</span><ArrowRight className="w-4 h-4" /></>}
                        </button>
                    </form>

                    <Link to="/" className="mt-8 flex items-center justify-center text-sm text-gray-400 hover:text-gray-600 transition-colors">
                        Retour à la boutique
                    </Link>
                </div>
            </div>
        </div>
    );
}
