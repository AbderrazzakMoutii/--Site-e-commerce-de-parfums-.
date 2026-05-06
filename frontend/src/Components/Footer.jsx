import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';

export default function Footer({ categories }) {
    return (
        <footer className="bg-black text-white pt-20 pb-10 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-serif font-bold mb-6">MOUTII<span className="text-gold-500">PARFUMS</span></h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            L'art de la parfumerie fine. Des fragrances uniques conçues pour sublimer votre présence au quotidien.
                        </p>
                        <div className="flex space-x-4">
                            <span className="hover:text-gold-500 cursor-pointer transition-colors">IG</span>
                            <span className="hover:text-gold-500 cursor-pointer transition-colors">FB</span>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Navigation</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li><Link to="/" className="hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px]">Accueil</Link></li>
                            <li><Link to="/shop" className="hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px]">Boutique</Link></li>
                            <li><Link to="/orders" className="hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px]">Mes Commandes</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Collections</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            {categories && categories.map(cat => (
                                <li key={cat.id}>
                                    <Link to={`/shop?category=${cat.slug}`} className="hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px]">
                                        {cat.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Contact</h4>
                        <div className="flex flex-col space-y-4">
                            <div className="flex items-center space-x-3 text-gray-400 text-sm">
                                <Phone className="w-4 h-4 text-gold-500" />
                                <a href="tel:0663894748" className="hover:text-gold-500 transition-colors">0663894748</a>
                            </div>
                            <div className="flex items-center space-x-3 text-gray-400 text-sm">
                                <Mail className="w-4 h-4 text-gold-500" />
                                <a href="mailto:abdooomoutiii@gmail.com" className="hover:text-gold-500 transition-colors">abdooomoutiii@gmail.com</a>
                            </div>
                            <p className="text-gray-400 text-sm pt-2">Casablanca, Maroc</p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-10 text-center text-xs text-gray-400 tracking-widest uppercase">
                    © {new Date().getFullYear()} MOUTII PARFUMS. TOUS DROITS RÉSERVÉS.
                </div>
            </div>
        </footer>
    );
}
