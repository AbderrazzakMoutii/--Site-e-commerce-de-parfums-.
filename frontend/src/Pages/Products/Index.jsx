import { Link, useSearchParams } from 'react-router-dom';
import Layout from '../../Components/Layout';
import { ShoppingBag } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ProductSkeleton } from '../../Components/Skeleton';
import axios from 'axios';

export default function Index() {
    const [searchParams] = useSearchParams();
    const currentCategory = searchParams.get('category');
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const url = currentCategory
            ? ` https://projetparfums-production.up.railway.app/api/shop?category=${currentCategory}`
            : ' https://projetparfums-production.up.railway.app/api/shop';

        setLoading(true);
        axios.get(url)
            .then(response => {
                setProducts(response.data.products);
                setCategories(response.data.categories);
            })
            .catch(error => console.error(error))
            .finally(() => setLoading(false));
    }, [currentCategory]);

    return (
        <Layout>
            {/* Header Section */}
            <div className="bg-black py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <h1 className="text-3xl sm:text-5xl font-serif font-bold uppercase tracking-tighter mb-4">La Boutique</h1>
                    <nav className="flex justify-center items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-gray-400">
                        <Link to="/" className="hover:text-gold-500 transition-colors">Accueil</Link>
                        <span>/</span>
                        <span className="text-white font-bold">Catalogue</span>
                    </nav>
                </div>
            </div>

            {/* Category Filter Bar */}
            <div className="sticky top-20 z-30 bg-white border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-center space-x-8 py-6 overflow-x-auto no-scrollbar">
                        <Link
                            to="/shop"
                            className={`text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-all pb-2 border-b-2 ${!currentCategory ? 'border-black text-black font-bold' : 'border-transparent text-gray-400 hover:text-black'}`}
                        >
                            Tous les parfums
                        </Link>
                        {categories.map((cat) => (
                            <Link
                                key={cat.id}
                                to={`/shop?category=${cat.slug}`}
                                className={`text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-all pb-2 border-b-2 ${currentCategory === cat.slug ? 'border-black text-black font-bold' : 'border-transparent text-gray-400 hover:text-black'}`}
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex justify-between items-center mb-12">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{products.length} Fragrances disponibles</p>
                    <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold">
                        <span className="text-gray-400 font-normal italic">Filtrer par : </span>
                        <span>Nouveautés</span>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => <ProductSkeleton key={i} />)}
                    </div>
                ) : products.length === 0 ? (
                    <div className="text-center py-32 bg-gray-50 rounded-3xl">
                        <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                        <p className="text-gray-400 font-serif italic">Cette collection arrive très bientôt...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <div key={product.id} className="group bg-white p-4 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-700">
                                <Link to={`/products/${product.slug}`} className="block relative overflow-hidden bg-gray-50 aspect-[4/5] rounded-xl mb-6">
                                    <img
                                        loading="lazy"
                                        src={`${product.image}?width=400&quality=50`}
                                        srcSet={`${product.image}?width=300&quality=50 300w, ${product.image}?width=600&quality=50 600w`}
                                        sizes="(max-width: 640px) 100vw, 300px"
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    {product.discount_price && (
                                        <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-full">
                                            Promo
                                        </div>
                                    )}
                                </Link>
                                <div className="text-center px-2 pb-2">
                                    <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em] mb-2">{product.category?.name}</p>
                                    <h3 className="text-sm font-bold uppercase tracking-widest mb-3 group-hover:text-gold-600 transition-colors line-clamp-1">
                                        {product.name}
                                    </h3>
                                    <div className="flex justify-center items-center space-x-3 font-bold text-sm">
                                        {product.discount_price ? (
                                            <>
                                                <span className="text-red-600">{product.discount_price} DH</span>
                                                <span className="text-gray-400 line-through font-light">{product.price} DH</span>
                                            </>
                                        ) : (
                                            <span className="text-black">{product.price} DH</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
