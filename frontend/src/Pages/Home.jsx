import { Link } from 'react-router-dom';
import Layout from '../Components/Layout';
import { ArrowRight, Star, Truck, ShieldCheck, Clock, Mail, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ProductSkeleton, CategorySkeleton } from '../Components/Skeleton';
import axios from 'axios';

export default function Home() {
    const [allProducts, setAllProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('https://projetparfums-production.up.railway.app/api/home')
            .then(response => {
                setAllProducts(response.data.allProducts);
                setCategories(response.data.categories);
            })
            .catch(error => console.error(error))
            .finally(() => setLoading(false));
    }, []);

    return (
        <Layout>
            {/* ... rest of the sections ... */}
            {/* Hero Section */}
            <section className="relative h-[calc(100vh-80px)] flex items-center justify-start overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/hero.png"
                        alt="Luxury Perfume"
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30"></div>
                </div>

                <div className="relative z-10 max-w-7xl px-4 sm:px-6 lg:px-20 text-white">
                    <div className="max-w-3xl">
                        <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 leading-tight tracking-tighter drop-shadow-2xl">
                            L'essence de <br />
                            <span className="text-gold-500 italic">l'élégance</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200 mb-12 max-w-2xl leading-relaxed font-light drop-shadow-lg">
                            Découvrez notre sélection exclusive de parfums rares et envoûtants.
                            Une signature olfactive pour chaque instant.
                        </p>
                        <div className="flex justify-start">
                            <Link to="/shop" className="group bg-gold-600 hover:bg-gold-500 text-black px-12 py-6 text-sm font-bold uppercase tracking-[0.3em] transition-all flex items-center justify-center shadow-2xl">
                                Découvrir la boutique
                                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gray-50 py-12 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                <Truck className="w-5 h-5 text-gold-600" />
                            </div>
                            <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Livraison Gratuite</h4>
                            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Partout au Maroc</p>
                        </div>
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                <ShieldCheck className="w-5 h-5 text-gold-600" />
                            </div>
                            <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Paiement Sécurisé</h4>
                            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Paiement à la livraison</p>
                        </div>
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                <Star className="w-5 h-5 text-gold-600" />
                            </div>
                            <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Qualité Premium</h4>
                            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">100% Authentique</p>
                        </div>
                        <div className="flex flex-col items-center text-center group">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                <Clock className="w-5 h-5 text-gold-600" />
                            </div>
                            <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Service 24/7</h4>
                            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Support client réactif</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Collection Section - Dynamic Categories */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-gold-600 text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Explorer par univers</span>
                        <h2 className="text-4xl font-serif font-bold text-black uppercase tracking-tighter">Nos Collections</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {loading ? (
                            [1, 2, 3].map(i => <CategorySkeleton key={i} />)
                        ) : (
                            categories.map((cat) => {
                                let defaultImg = '/images/hero.png';
                                if (cat.name.toLowerCase().includes('homme')) defaultImg = '/images/men.png';
                                if (cat.name.toLowerCase().includes('femme')) defaultImg = '/images/women.png';

                                return (
                                    <Link key={cat.id} to={`/shop?category=${cat.slug}`} className="relative h-[400px] group overflow-hidden bg-black rounded-2xl">
                                        <img loading="lazy" src={cat.image || defaultImg} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-70 group-hover:opacity-50" />
                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8">
                                            <h3 className="text-2xl font-serif font-bold mb-4 uppercase tracking-widest">{cat.name}</h3>
                                            <span className="px-6 py-2 border border-white text-[10px] font-bold uppercase tracking-widest group-hover:bg-white group-hover:text-black transition-all">
                                                Découvrir
                                            </span>
                                        </div>
                                    </Link>
                                );
                            })
                        )}
                    </div>
                </div>
            </section>

            {/* All Products Section */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
                        <div>
                            <span className="text-gold-600 text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Catalogue Complet</span>
                            <h2 className="text-4xl font-serif font-bold text-black uppercase tracking-tighter">Toute notre Collection</h2>
                        </div>
                        <Link to="/shop" className="text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-gold-600 hover:border-gold-600 transition-all">
                            Voir sur la boutique
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {loading ? (
                            [1, 2, 3, 4, 5, 6, 7, 8].map(i => <ProductSkeleton key={i} />)
                        ) : (
                            allProducts.map((product) => (
                                <div key={product.id} className="group bg-white p-4 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500">
                                    <Link to={`/products/${product.slug}`} className="block relative overflow-hidden bg-gray-50 aspect-[4/5] rounded-xl mb-6">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        {product.discount_price && (
                                            <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-full">
                                                Promo
                                            </div>
                                        )}
                                    </Link>
                                    <div className="text-center px-2 pb-2">
                                        <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em] mb-2">{product.category?.name}</p>
                                        <h3 className="text-sm font-bold uppercase tracking-widest mb-3 group-hover:text-gold-600 transition-colors line-clamp-1">{product.name}</h3>
                                        <div className="flex justify-center items-center space-x-3 font-bold">
                                            {product.discount_price ? (
                                                <>
                                                    <span className="text-red-600">{product.discount_price} DH</span>
                                                    <span className="text-gray-400 line-through text-xs font-light">{product.price} DH</span>
                                                </>
                                            ) : (
                                                <span className="text-black">{product.price} DH</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Professional Contact & Founder Section */}
            <section className="py-32 bg-black text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-l from-black via-transparent to-black z-10"></div>
                    <img src="/founder_portrait.png" alt="Founder Background" className="w-full h-full object-cover grayscale" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-10">
                            <div>
                                <span className="text-gold-500 text-xs font-bold uppercase tracking-[0.4em] mb-6 block">Contact Privilégié</span>
                                <h2 className="text-5xl font-serif font-bold leading-tight mb-8">
                                    Une Question ? <br />
                                    <span className="text-gold-500">Parlons-en ensemble.</span>
                                </h2>
                                <p className="text-gray-400 text-lg leading-relaxed max-w-lg font-light italic">
                                    "La parfumerie est une histoire de passion. Je m'engage personnellement à vous offrir une expérience d'exception."
                                </p>
                            </div>

                            <div className="space-y-6">
                                <a href="tel:0663894748" className="group flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 hover:border-gold-500/50 transition-all duration-500">
                                    <div className="w-16 h-16 bg-gold-600 rounded-2xl flex items-center justify-center shadow-lg shadow-gold-600/20 group-hover:scale-110 transition-transform">
                                        <Phone className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-1">Téléphone Direct</span>
                                        <span className="text-2xl font-bold tracking-tighter">06 63 89 47 48</span>
                                    </div>
                                </a>

                                <a href="mailto:abdooomoutiii@gmail.com" className="group flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 hover:border-gold-500/50 transition-all duration-500">
                                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-gold-600 transition-colors">
                                        <Mail className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-1">Email Personnel</span>
                                        <span className="text-xl font-bold tracking-tight">abdooomoutiii@gmail.com</span>
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="relative group">
                            <div className="absolute -inset-4 bg-gold-600/20 rounded-[40px] blur-2xl group-hover:bg-gold-600/30 transition-all duration-1000"></div>
                            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
                                <img src="/founder_portrait.png" alt="MOUTII Founder" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
