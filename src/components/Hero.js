import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { getSettings } from "@/lib/supabase";

export default function Hero() {
    const [heroBg, setHeroBg] = useState("https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=2000");

    useEffect(() => {
        async function loadSettings() {
            const settings = await getSettings();
            if (settings.hero_bg && settings.hero_bg.length > 50) {
                setHeroBg(settings.hero_bg);
            }
        }
        loadSettings();
    }, []);

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background with zoom effect */}
            <motion.div
                key={heroBg}
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src={heroBg}
                    fill
                    priority
                    className="object-cover object-[center_25%]"
                    alt="Hero Background"
                    onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=2000";
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-luxury-black/80 to-luxury-black" />
            </motion.div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-gold text-xs uppercase tracking-[0.5em] mb-6 block"
                >
                    Since 2021
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="text-5xl md:text-8xl font-bold mb-8 tracking-tight text-white"
                >
                    Timeless <span className="text-gold italic font-heading">Beyond</span> Measure
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="text-luxury-gray text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    Crafting legacies through precision and prestige.
                    Discover the pinnacle of horological excellence and signature jewelry.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.5 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <Link href="/collections" className="w-full sm:w-auto">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-5 bg-gold text-luxury-black text-[11px] uppercase font-bold tracking-[0.3em] hover:bg-transparent hover:text-gold border border-gold transition-colors duration-300 w-full sm:w-auto"
                        >
                            Explore Collection
                        </motion.button>
                    </Link>
                    <Link href="/about" className="w-full sm:w-auto">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-5 bg-transparent text-white text-[11px] uppercase font-bold tracking-[0.3em] hover:bg-white hover:text-luxury-black border border-white/20 transition-colors duration-300 w-full sm:w-auto"
                        >
                            Our Story
                        </motion.button>
                    </Link>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:block"
            >
                <div className="w-[1px] h-20 bg-gradient-to-b from-gold/50 to-transparent" />
            </motion.div>
        </section>
    );
}
