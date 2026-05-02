import { Head, Link } from '@inertiajs/react';
import Layout from '@/Components/Layout';
import { Filter, ChevronDown } from 'lucide-react';

export default function Index({ products, categories, currentCategory }) {
    return (
        <Layout>
            <Head title="Boutique - Moutii Parfums" />

            <div className="bg-gray-50 py-12 mb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-serif font-bold uppercase tracking-tighter mb-4">
                        {currentCategory ? `Collection ${currentCategory}` : 'Toute la Boutique'}
                    </h1>
                    <nav className="flex justify-center items-center space-x-2 text-xs uppercase tracking-widest text-gray-500">
                        <Link href="/" className="hover:text-black">Accueil</Link>
                        <span>/</span>
                        <span className="text-black font-bold">Boutique</span>
                    </nav>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row gap-12">
                    {/* Sidebar Filters */}
                    <aside className="w-full md:w-64 flex-shrink-0">
                        <div className="sticky top-24">
                            <div className="mb-10">
                                <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center">
                                    <Filter className="w-4 h-4 mr-2" />
                                    Catégories
                                </h3>
                                <ul className="space-y-4">
                                    <li>
                                        <Link 
                                            href="/shop" 
                                            className={`text-sm uppercase tracking-wider hover:text-gold-600 transition-colors ${!currentCategory ? 'text-gold-600 font-bold' : 'text-gray-600'}`}
                                        >
                                            Tous les produits
                                        </Link>
                                    </li>
                                    {categories.map((cat) => (
                                        <li key={cat.id}>
                                            <Link 
                                                href={`/shop?category=${cat.slug}`} 
                                                className={`text-sm uppercase tracking-wider hover:text-gold-600 transition-colors ${currentCategory === cat.slug ? 'text-gold-600 font-bold' : 'text-gray-600'}`}
                                            >
                                                {cat.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-grow">
                        <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
                            <p className="text-xs text-gray-500 uppercase tracking-widest">{products.length} Produits trouvés</p>
                            <div className="flex items-center space-x-2 text-xs uppercase tracking-widest font-bold cursor-pointer hover:text-gold-600">
                                <span>Trier par : Nouveautés</span>
                                <ChevronDown className="w-4 h-4" />
                            </div>
                        </div>

                        {products.length === 0 ? (
                            <div className="text-center py-20">
                                <p className="text-gray-500 italic">Aucun produit trouvé dans cette catégorie.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {products.map((product) => (
                                    <div key={product.id} className="group">
                                        <Link href={`/products/${product.slug}`} className="block relative overflow-hidden bg-gray-50 aspect-[4/5] mb-4">
                                            <img 
                                                src={product.image} 
                                                alt={product.name} 
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                            {product.discount_price && (
                                                <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
                                                    Promo
                                                </div>
                                            )}
                                        </Link>
                                        <div className="text-center">
                                            <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">{product.category?.name}</p>
                                            <h3 className="text-sm font-bold uppercase tracking-widest mb-2 group-hover:text-gold-600 transition-colors">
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
                </div>
            </div>
        </Layout>
    );
}
