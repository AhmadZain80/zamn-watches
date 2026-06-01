import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { getProducts } from "@/lib/supabase";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShieldCheck, Truck, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ProductDetail() {
    const router = useRouter();
    const { id } = router.query;
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);
    const { addToCart } = useCart();

    useEffect(() => {
        if (!id) return;
        async function load() {
            const data = await getProducts();
            const found = data.find((p) => p.id === id);
            setProduct(found);
            setLoading(false);
            setActiveImage(0); // Reset active image when product changes
        }
        load();
    }, [id]);

    if (loading) return (
        <Layout>
            <div className="h-screen flex items-center justify-center text-luxury-gray tracking-widest text-xs uppercase">
                Searching the royal archives...
            </div>
        </Layout>
    );

    if (!product) return (
        <Layout>
            <div className="h-screen flex items-center justify-center text-luxury-gray">
                Masterpiece not found.
            </div>
        </Layout>
    );

    const images = product.images || [product.image_url || product.image];

    const nextImage = () => setActiveImage((prev) => (prev + 1) % images.length);
    const prevImage = () => setActiveImage((prev) => (prev - 1 + images.length) % images.length);

    return (
        <Layout>
            <section className="pt-48 pb-32 bg-luxury-black">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-20">
                        {/* Gallery */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="lg:w-1/2 flex flex-col gap-6"
                        >
                            <div className="relative aspect-square bg-luxury-soft border border-white/5 overflow-hidden group">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={activeImage}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.5 }}
                                        className={`w-full h-full object-cover ${product.is_out_of_stock ? "opacity-40 grayscale" : ""}`}
                                    />
                                </AnimatePresence>

                                {product.is_out_of_stock && (
                                    <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                                        <div className="bg-red-600/90 text-white px-12 py-4 text-xs font-bold uppercase tracking-[0.5em] border border-red-500 shadow-[0_0_50px_rgba(220,38,38,0.3)] skew-x-[-12deg]">
                                            Out of Stock
                                        </div>
                                    </div>
                                )}

                                {/* Navigation Arrows */}
                                {images.length > 1 && (
                                    <>
                                        <button
                                            onClick={prevImage}
                                            className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-gold text-white p-4 transition-all opacity-0 group-hover:opacity-100"
                                        >
                                            <ChevronLeft size={24} />
                                        </button>
                                        <button
                                            onClick={nextImage}
                                            className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-gold text-white p-4 transition-all opacity-0 group-hover:opacity-100"
                                        >
                                            <ChevronRight size={24} />
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* Thumbnails */}
                            {images.length > 1 && (
                                <div className="grid grid-cols-5 gap-4">
                                    {images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setActiveImage(idx)}
                                            className={`aspect-square border transition-all ${activeImage === idx ? 'border-gold' : 'border-white/10 opacity-50 hover:opacity-100'}`}
                                        >
                                            <img src={img} className="w-full h-full object-cover" alt="" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </motion.div>

                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="lg:w-1/2"
                        >
                            <span className="text-gold text-xs uppercase tracking-[0.5em] mb-6 block">
                                {product.category}
                            </span>
                            <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
                                {product.name}
                            </h1>
                            <div className="flex flex-col mb-10">
                                <div className="text-3xl font-light text-gold tracking-widest font-heading italic">
                                    {product.price}
                                </div>
                                {product.discount && (
                                    <div className="text-sm text-red-500 font-bold uppercase tracking-widest mt-2 flex items-center space-x-3">
                                        <span className="bg-red-600 text-white px-3 py-1 text-[10px]">Special Offer</span>
                                        <span>{product.discount}% Exclusive Discount Applied</span>
                                    </div>
                                )}
                            </div>

                            <p className="text-luxury-gray text-lg mb-10 leading-relaxed border-b border-white/5 pb-10">
                                {product.description}
                            </p>
                            {/* Features List */}
                            <div className="space-y-6 mb-12">
                                {(product.features || ["Luxury Grade Material", "5 Year International Warranty", "Complimentary Secure Delivery"]).map((feature, idx) => (
                                    <div key={idx} className="flex items-center space-x-4 text-luxury-gray">
                                        <div className="bg-gold/10 p-2 rounded-full">
                                            <Check className="text-gold" size={18} />
                                        </div>
                                        <span className="tracking-wide">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-6">
                                <button
                                    onClick={() => !product.is_out_of_stock && addToCart(product)}
                                    disabled={product.is_out_of_stock}
                                    className={`flex-grow py-5 text-luxury-black text-[11px] uppercase font-bold tracking-[0.3em] transition-all flex items-center justify-center space-x-3 
                                        ${product.is_out_of_stock ? "bg-red-900/50 text-white/50 cursor-not-allowed border border-red-900/10" : "bg-gold hover:bg-gold-light"}`}
                                >
                                    {product.is_out_of_stock ? (
                                        <>
                                            <X size={18} />
                                            <span>Out of Stock</span>
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingBag size={18} />
                                            <span>Add to Cart</span>
                                        </>
                                    )}
                                </button>
                                <button 
                                    onClick={() => router.push('/contact')}
                                    className="px-12 py-5 border border-white/20 text-white text-[11px] uppercase font-bold tracking-[0.3em] hover:bg-white hover:text-luxury-black transition-all"
                                >
                                    Inquire Now
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
