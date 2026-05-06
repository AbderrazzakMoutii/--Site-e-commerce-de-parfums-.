import { Link, useParams } from 'react-router-dom';
import Layout from '../../Components/Layout';
import { useState, useEffect } from 'react';
import { ShoppingBag, Truck, ShieldCheck, ArrowLeft, Plus, Minus } from 'lucide-react';
import axios from 'axios';
import Alert from '../../utils/Alert';

export default function Show() {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);

    useEffect(() => {
        axios.get(`https://projetparfums-production.up.railway.app/api/products/${slug}`)
            .then(response => {
                const p = response.data.product;
                setProduct(p);
                setRelatedProducts(response.data.relatedProducts || []);
                // Ensure quantity is valid for the new product stock
                if (p.stock === 0) setQuantity(0);
                else if (quantity > p.stock) setQuantity(p.stock);
            })
            .catch(error => console.error(error));
    }, [slug]);

    if (!product) return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="animate-pulse">
                    <div className="h-4 w-32 bg-gray-200 rounded mb-8"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div className="bg-gray-200 aspect-square rounded-2xl"></div>
                        <div className="flex flex-col justify-center space-y-6">
                            <div className="h-4 w-24 bg-gray-200 rounded"></div>
                            <div className="h-10 w-64 bg-gray-200 rounded"></div>
                            <div className="h-8 w-32 bg-gray-200 rounded"></div>
                            <div className="space-y-2">
                                <div className="h-4 w-full bg-gray-200 rounded"></div>
                                <div className="h-4 w-full bg-gray-200 rounded"></div>
                                <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
                            </div>
                            <div className="flex space-x-4">
                                <div className="h-14 w-32 bg-gray-200 rounded"></div>
                                <div className="h-14 flex-grow bg-gray-200 rounded"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );

    const addToCart = () => {
        setIsAdding(true);
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        
        // Use a more robust comparison for IDs
        const existingIndex = cart.findIndex(item => String(item.id) === String(product.id));

        if (existingIndex !== -1) {
            // Update existing item
            const currentQty = cart[existingIndex].quantity;
            const newQty = Math.min(product.stock, currentQty + quantity);
            cart[existingIndex].quantity = newQty;
            cart[existingIndex].stock = product.stock; // Keep stock updated
        } else {
            // Add new item
            cart.push({
                id: product.id,
                name: product.name,
                price: product.discount_price || product.price,
                image: product.image,
                quantity: Math.min(product.stock, quantity),
                stock: product.stock
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cart-updated'));

        Alert.success(`${quantity}x ${product.name} ajouté au panier !`);

        setTimeout(() => setIsAdding(false), 1000);
    };

    return (
        <Layout>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Link to="/shop" className="inline-flex items-center text-xs uppercase tracking-widest text-gray-500 hover:text-black mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Retour à la boutique
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Product Image */}
                    <div className="bg-gray-50 aspect-square overflow-hidden group">
                        <img
                            loading="lazy"
                            src={`${product.image}?width=800&quality=60`}
                            srcSet={`${product.image}?width=400&quality=50 400w, ${product.image}?width=800&quality=50 800w, ${product.image}?width=1200&quality=50 1200w`}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col justify-center mt-8 md:mt-0">
                        <p className="text-gold-600 text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] mb-4">{product.category?.name}</p>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold uppercase tracking-tighter mb-6 leading-tight">{product.name}</h1>

                        <div className="flex items-center space-x-4 mb-8">
                            {product.discount_price ? (
                                <>
                                    <span className="text-2xl sm:text-3xl font-bold text-red-600">{product.discount_price} DH</span>
                                    <span className="text-lg sm:text-xl text-gray-400 line-through font-light">{product.price} DH</span>
                                </>
                            ) : (
                                <span className="text-2xl sm:text-3xl font-bold text-black">{product.price} DH</span>
                            )}
                        </div>

                        <div className="prose prose-sm text-gray-600 mb-10 leading-relaxed italic border-l-4 border-gold-500 pl-6 py-2 bg-gray-50/50">
                            <p>{product.description}</p>
                        </div>

                        {/* Stock Status */}
                        <div className="mb-8">
                            {product.stock > 10 ? (
                                <span className="text-[10px] font-bold uppercase tracking-widest text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-100 flex items-center w-fit gap-2">
                                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full animate-pulse"></div>
                                    En stock (Disponible)
                                </span>
                            ) : product.stock > 0 ? (
                                <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100 flex items-center w-fit gap-2">
                                    <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-pulse"></div>
                                    Stock limité (Plus que {product.stock})
                                </span>
                            ) : (
                                <span className="text-[10px] font-bold uppercase tracking-widest text-red-600 bg-red-50 px-3 py-1.5 rounded-full border border-red-100 flex items-center w-fit gap-2">
                                    <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                                    Rupture de stock
                                </span>
                            )}
                        </div>

                        {/* Quantity & Add to Cart */}
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
                            <div className={`flex items-center border border-gray-200 h-14 ${product.stock <= 0 ? 'opacity-50 pointer-events-none' : ''}`}>
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="px-4 h-full hover:bg-gray-50 transition-colors"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="px-6 font-bold text-lg w-16 text-center">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                    className="px-4 h-full hover:bg-gray-50 transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                            <button
                                onClick={addToCart}
                                disabled={isAdding || product.stock <= 0}
                                className={`flex-grow h-14 uppercase tracking-[0.2em] font-bold transition-all flex items-center justify-center space-x-3 shadow-lg ${isAdding ? 'bg-green-600 text-white' : product.stock <= 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' : 'bg-black text-white hover:bg-gold-700'}`}
                            >
                                <ShoppingBag className="w-5 h-5" />
                                <span>{product.stock <= 0 ? 'Indisponible' : isAdding ? 'Ajouté !' : 'Ajouter au panier'}</span>
                            </button>
                        </div>

                        {/* Guarantees */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-gray-100">
                            <div className="flex items-center space-x-3">
                                <Truck className="w-5 h-5 text-gold-600" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Livraison 24h/48h</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <ShieldCheck className="w-5 h-5 text-gold-600" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Paiement à la livraison</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="py-24 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-serif font-bold uppercase tracking-widest mb-12 text-center">Vous aimerez aussi</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {relatedProducts.map((p) => (
                                <Link key={p.id} to={`/products/${p.slug}`} className="group block bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="aspect-square mb-4 overflow-hidden">
                                        <img 
                                            loading="lazy" 
                                            src={`${p.image}?width=300&quality=50`} 
                                            srcSet={`${p.image}?width=300&quality=50 300w, ${p.image}?width=600&quality=50 600w`}
                                            sizes="(max-width: 640px) 100vw, 25vw"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                        />
                                    </div>
                                    <div className="text-center">
                                        <h3 className="text-xs font-bold uppercase tracking-widest mb-1">{p.name}</h3>
                                        <p className="text-sm font-bold text-gold-600">{p.price} DH</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </Layout>
    );
}
