import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/supabase";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

const categories = [
    { name: "All", id: "all" },
    { name: "Watches", id: "watches" },
    { name: "Jewelry", id: "jewelry" },
    { name: "Limited Edition", id: "limited" },
];

export default function Collections() {
    const { lastCategory, setLastCategory } = useCart();
    const [activeCat, setActiveCat] = useState(lastCategory || "all");
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const data = await getProducts();
            setProducts(data);
            setLoading(false);
        }
        load();
    }, []);

    // Update global state when category changes
    useEffect(() => {
        setLastCategory(activeCat);
    }, [activeCat, setLastCategory]);

    const filteredProducts = products.filter((p) => {
        if (activeCat === "all") return true;
        return p.category === activeCat;
    });

    return (
        <Layout>
            <section className="pt-48 pb-32 bg-luxury-black min-h-screen">
                <div className="container mx-auto px-6">
                    <SectionHeader
                        title="The Collections"
                        subtitle="Explore Excellence"
                    />

                    {/* Filters */}
                    <div className="flex flex-wrap items-center justify-center gap-8 mb-20">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCat(cat.id)}
                                className={`text-[11px] uppercase tracking-[0.3em] pb-2 transition-all duration-300 relative ${activeCat === cat.id ? "text-gold" : "text-luxury-gray hover:text-white"
                                    }`}
                            >
                                {cat.name}
                                {activeCat === cat.id && (
                                    <motion.div
                                        layoutId="activeFilter"
                                        className="absolute bottom-0 left-0 w-full h-[1px] bg-gold"
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    {loading ? (
                        <div className="text-center py-20 text-luxury-gray tracking-widest text-xs uppercase">Loading Masterpieces...</div>
                    ) : (
                        <motion.div
                            layout
                            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8"
                        >
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </motion.div>
                    )}

                    {!loading && filteredProducts.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-luxury-gray italic">No items found in this category.</p>
                        </div>
                    )}
                </div>
            </section>
        </Layout>
    );
}
