import Navbar from "./Navbar";
import Footer from "./Footer";
import { motion } from "framer-motion";
import CartDrawer from "./CartDrawer";

export default function Layout({ children }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <CartDrawer />
            <motion.main
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="flex-grow"
            >
                {children}
            </motion.main>
            <Footer />
        </div>
    );
}

