import { motion } from "framer-motion";

export default function SectionHeader({ title, subtitle, centered = true }) {
    return (
        <div className={`mb-16 ${centered ? "text-center" : "text-left"}`}>
            <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-gold text-xs uppercase tracking-[0.5em] mb-4 block"
            >
                {subtitle}
            </motion.span>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold text-white relative inline-block pb-4"
            >
                {title}
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 60 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className={`absolute bottom-0 h-[2px] bg-gold ${centered ? "left-1/2 -translate-x-1/2" : "left-0"}`}
                />
            </motion.h2>
        </div>
    );
}
