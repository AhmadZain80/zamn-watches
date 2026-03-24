import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import SectionHeader from "@/components/SectionHeader";
import { getProducts, getSettings } from "@/lib/supabase";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [settings, setSettings] = useState({});

    useEffect(() => {
        async function load() {
            const data = await getProducts();
            setFeaturedProducts(data.slice(0, 9));

            const sets = await getSettings();
            setSettings(sets);
        }
        load();
    }, []);

    return (
        <Layout>
            <Hero />

            {/* Featured Collections */}
            <section className="py-32 bg-luxury-black">
                <div className="container mx-auto px-6">
                    <SectionHeader
                        title="Exquisite Collections"
                        subtitle="Curated Excellence"
                    />

                    {/* Horizontal Scroll Bar / Touch Bar Container */}
                    <div className="relative group">
                        <div className="flex overflow-x-auto pb-12 gap-8 snap-x snap-mandatory no-scrollbar scroll-smooth">
                            {featuredProducts.slice(0, 9).map((product) => (
                                <div key={product.id} className="min-w-[280px] md:min-w-[320px] lg:min-w-[350px] snap-start">
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>

                        {/* Custom Scroll Indicator / Luxury Progress Bar */}
                        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/5 overflow-hidden">
                            <motion.div
                                className="h-full bg-gold/50"
                                initial={{ width: "0%" }}
                                whileInView={{ width: "100%" }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                            />
                        </div>
                    </div>

                </div>
                <div className="mt-20 text-center">
                    <Link
                        href="/collections"
                        className="px-12 py-5 border border-gold text-gold text-[10px] uppercase font-bold tracking-[0.4em] hover:bg-gold hover:text-luxury-black transition-all duration-500"
                    >
                        View All Masterpieces
                    </Link>
                </div>
            </section>

            {/* About Preview */}
            <section className="py-32 bg-luxury-soft overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:w-1/2 relative"
                        >
                            <div className="relative z-10 border-8 border-gold/20 p-4 min-h-[400px] flex items-center justify-center bg-luxury-soft">
                                <img
                                    src={(settings.home_story_img && settings.home_story_img.length > 50) ? settings.home_story_img : "https://images.unsplash.com/photo-1590736919024-db08b8b3b7a5?auto=format&fit=crop&q=80&w=1000"}
                                    alt="ZAMN Craftsmanship"
                                    className="w-full h-full object-cover object-[center_20%] shadow-2xl transition-opacity duration-1000"
                                    onError={(e) => {
                                        console.warn("Home story image failed to load, using fallback.");
                                        e.target.src = "https://images.unsplash.com/photo-1590736919024-db08b8b3b7a5?auto=format&fit=crop&q=80&w=1000";
                                    }}
                                />
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold/5 -z-0 blur-3xl rounded-full" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:w-1/2"
                        >
                            <SectionHeader
                                title="The Legacy of ZAMN"
                                subtitle="Our Story"
                                centered={false}
                            />
                            <p className="text-luxury-gray text-lg mb-8 leading-relaxed">
                                At ZAMN, we believe that time is the ultimate luxury. Our journey began with a simple philosophy:
                                to fuse centuries-old craftsmanship with modern royal aesthetics.
                            </p>
                            <p className="text-luxury-gray text-base mb-12 leading-relaxed italic border-l-2 border-gold pl-6">
                                "Every piece in our collection is meticulously crafted using only the finest materials—sustainable gold,
                                precision-cut diamonds, and high-grade mechanical movements."
                            </p>
                            <Link
                                href="/about"
                                className="inline-flex items-center space-x-4 text-gold text-xs uppercase font-bold tracking-[0.3em] hover:text-white transition-all"
                            >
                                <span>Discover the craft</span>
                                <div className="w-12 h-[1px] bg-gold group-hover:bg-white transition-all" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats / Social Proof */}
            <section className="py-24 bg-luxury-black">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                        {[
                            { val: "1000+", label: "Clients" },
                            { val: "5Y", label: "Heritage" },
                            { val: "20+", label: "Designs" },
                            { val: "24/7", label: "Service" }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="text-4xl md:text-5xl font-bold text-gold mb-3">{stat.val}</div>
                                <div className="text-[10px] uppercase tracking-[0.4em] text-luxury-gray">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-32 bg-luxury-soft">
                <div className="container mx-auto px-6 max-w-4xl text-center">
                    <SectionHeader title="Royal Voices" subtitle="Testimonials" />
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="space-y-12"
                    >
                        <p className="text-2xl md:text-3xl italic font-heading text-white leading-relaxed">
                            "ZAMN isn't just a brand; it's a statement. The attention to detail in their watches is unparalleled. Truly a royal experience."
                        </p>
                        <div>
                            <span className="block text-gold font-bold uppercase tracking-widest text-xs mb-2">Alexander V.</span>
                            <span className="text-luxury-gray text-[10px] uppercase tracking-[0.2em]">Collector & Entrepreneur</span>
                        </div>
                    </motion.div>
                </div>
            </section>
        </Layout >
    );
}
