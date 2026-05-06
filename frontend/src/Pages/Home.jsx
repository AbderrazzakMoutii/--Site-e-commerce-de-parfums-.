import { lazy, Suspense, useState, useEffect } from 'react';
import { ProductSkeleton, CategorySkeleton } from '../Components/Skeleton';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Layout from '../Components/Layout';
import { ArrowRight, Star, Truck, ShieldCheck, Clock, Mail, Phone } from 'lucide-react';

// Lazy load below-the-fold sections
const FeaturesSection = lazy(() => import('../Components/Home/FeaturesSection'));
const CollectionSection = lazy(() => import('../Components/Home/CollectionSection'));
const ProductsSection = lazy(() => import('../Components/Home/ProductsSection'));
const ContactSection = lazy(() => import('../Components/Home/ContactSection'));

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
            <section className="relative min-h-[600px] md:h-[calc(100vh-80px)] flex items-center justify-start overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/hero.webp"
                        alt="Luxury Perfume"
                        fetchpriority="high"
                        loading="eager"
                        className="w-full h-full object-cover object-[70%_center] md:object-center"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 text-white w-full">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold mb-6 sm:mb-8 leading-tight tracking-tighter drop-shadow-2xl">
                            L'essence de <br />
                            <span className="text-gold-500 italic">l'élégance</span>
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 sm:mb-12 max-w-2xl leading-relaxed font-light drop-shadow-lg">
                            Découvrez notre sélection exclusive de parfums rares et envoûtants.
                            Une signature olfactive pour chaque instant.
                        </p>
                        <div className="flex justify-start">
                            <Link to="/shop" className="group w-full sm:w-auto bg-gold-600 hover:bg-gold-500 text-black px-8 sm:px-12 py-5 sm:py-6 text-xs sm:text-sm font-bold uppercase tracking-[0.3em] transition-all flex items-center justify-center shadow-2xl">
                                Découvrir
                                <ArrowRight className="ml-3 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Suspense fallback={<div className="h-40 bg-gray-50 animate-pulse"></div>}>
                <FeaturesSection />
            </Suspense>

            <Suspense fallback={<div className="h-96 bg-white animate-pulse"></div>}>
                <CollectionSection loading={loading} categories={categories} />
            </Suspense>

            <Suspense fallback={<div className="h-96 bg-gray-50 animate-pulse"></div>}>
                <ProductsSection loading={loading} allProducts={allProducts} />
            </Suspense>

            <Suspense fallback={<div className="h-96 bg-black animate-pulse"></div>}>
                <ContactSection />
            </Suspense>
        </Layout>
    );
}
