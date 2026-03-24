import Layout from "@/components/Layout";
import SectionHeader from "@/components/SectionHeader";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { getSettings } from "@/lib/supabase";

export default function About() {
    const [settings, setSettings] = useState({});

    useEffect(() => {
        async function load() {
            const data = await getSettings();
            setSettings(data);
        }
        load();
    }, []);

    return (
        <Layout>
            <section className="pt-48 pb-32 bg-luxury-black">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <SectionHeader
                            title="The Legacy of ZAMN"
                            subtitle="Our Heritage"
                        />

                        <div className="space-y-20">
                            {/* Vision */}
                            <div className="flex flex-col md:flex-row items-center gap-16">
                                <div className="md:w-1/2">
                                    <h3 className="text-2xl text-white mb-6">A Vision of Precision</h3>
                                    <p className="text-luxury-gray leading-relaxed mb-6">
                                        Founded with the ambition to redefine modern luxury, ZAMN explores the boundaries between
                                        traditional craftsmanship and contemporary royal aesthetics.
                                    </p>
                                    <p className="text-luxury-gray leading-relaxed">
                                        Time is our canvas, and precision is our language. Every watch and piece of jewelry that
                                        leaves our atelier is a testament to the pursuit of perfection.
                                    </p>
                                </div>
                                <div className="md:w-1/2">
                                    <img
                                        src={(settings.about_vision_img && settings.about_vision_img.length > 50) ? settings.about_vision_img : "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800"}
                                        alt="Luxury Detail"
                                        className="w-full grayscale hover:grayscale-0 transition-all duration-700"
                                        onError={(e) => {
                                            e.target.src = "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800";
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Craftsmanship */}
                            <div className="flex flex-col md:flex-row-reverse items-center gap-16">
                                <div className="md:w-1/2">
                                    <h3 className="text-2xl text-white mb-6">Master Craftsmanship</h3>
                                    <p className="text-luxury-gray leading-relaxed mb-6">
                                        We source only the rarest materials. From 18k sustainable gold to GIA certified diamonds,
                                        quality is non-negotiable.
                                    </p>
                                    <ul className="space-y-4 text-sm text-gold-light uppercase tracking-widest">
                                        <li className="flex items-center space-x-3">
                                            <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                                            <span>Swiss-Grade Movements</span>
                                        </li>
                                        <li className="flex items-center space-x-3">
                                            <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                                            <span>Hand-polished Finishes</span>
                                        </li>
                                        <li className="flex items-center space-x-3">
                                            <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                                            <span>Sustainability First</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="md:w-1/2">
                                    <img
                                        src={(settings.about_craft_img && settings.about_craft_img.length > 50) ? settings.about_craft_img : "https://images.unsplash.com/photo-1590736919024-db08b8b3b7a5?auto=format&fit=crop&q=80&w=800"}
                                        alt="Craftsman at work"
                                        className="w-full object-[center_20%] grayscale hover:grayscale-0 transition-all duration-700"
                                        onError={(e) => {
                                            e.target.src = "https://images.unsplash.com/photo-1590736919024-db08b8b3b7a5?auto=format&fit=crop&q=80&w=800";
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
