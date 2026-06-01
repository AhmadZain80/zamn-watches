import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import SectionHeader from "@/components/SectionHeader";
import { getProducts, addProduct, updateProduct, deleteProduct, getOrders, updateOrder, deleteOrder, getSettings, updateSettings } from "@/lib/supabase";
import { Plus, Trash2, Edit3, Save, X, Package, DollarSign, Tag, Upload, Image as ImageIcon, ShoppingCart, User, Clock, CheckCircle, Settings, Layout as LayoutIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminDashboard() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [password, setPassword] = useState("");
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [settings, setSettings] = useState({});
    const [activeTab, setActiveTab] = useState("products"); // "products", "orders", or "settings"
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        discount: "",
        category: "watches",
        description: "",
        badge: "",
        images: [],
        sort_order: "",
        features: [],
        is_out_of_stock: false
    });

    useEffect(() => {
        if (isLoggedIn) {
            fetchProducts();
            fetchOrders();
            fetchSettings();
        }
    }, [isLoggedIn]);

    const fetchProducts = async () => {
        const data = await getProducts();
        setProducts(data);
    };

    const fetchOrders = async () => {
        const data = await getOrders();
        setOrders(data);
    };

    const handleCompleteOrder = async (id) => {
        if (confirm("Mark this order as completed?")) {
            await updateOrder(id, { status: "completed" });
            fetchOrders();
        }
    };

    const handleDeleteOrder = async (id) => {
        if (confirm("Permanently delete this order?")) {
            await deleteOrder(id);
            fetchOrders();
        }
    };

    const fetchSettings = async () => {
        const data = await getSettings();
        setSettings(data);
    };

    const handleClearSettings = async () => {
        if (window.confirm("CRITICAL: This will remove ALL custom images and settings, returning the site to defaults. Continue?")) {
            localStorage.removeItem('zamn_settings');
            // If supabase exists, we'd need to clear that too, but localstorage is the culprit for the quota error.
            window.location.reload();
        }
    };

    const handleUpdateSetting = async (key, value) => {
        await updateSettings(key, value);
        fetchSettings();
    };

    const compressImage = (dataUrl, maxWidth = 1200, quality = 0.7) => {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = (maxWidth / width) * height;
                    width = maxWidth;
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.src = dataUrl;
        });
    };

    const handleSettingImageUpload = (e, key) => {
        const file = e.target.files[0];
        if (!file) return;

        // Even with compression, we should limit the initial file size to avoid browser hang
        if (file.size > 5 * 1024 * 1024) {
            alert("This file is extremely large. Please use an image under 5MB.");
            return;
        }

        const reader = new FileReader();
        reader.onloadend = async () => {
            const compressed = await compressImage(reader.result);
            handleUpdateSetting(key, compressed);
        };
        reader.readAsDataURL(file);
    };

    const handleRemoveSetting = async (key) => {
        if (window.confirm("Restore this section to the default visual?")) {
            await updateSettings(key, null);
            fetchSettings();
        }
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        files.forEach(file => {
            // Check initial size just to avoid browser hang on massive files
            if (file.size > 10 * 1024 * 1024) {
                alert(`Image ${file.name} is extremely large (>10MB). Please resize it before uploading.`);
                return;
            }
            const reader = new FileReader();
            reader.onloadend = async () => {
                const compressed = await compressImage(reader.result, 1000, 0.6);
                setFormData(prev => ({ ...prev, images: [...prev.images, compressed] }));
            };
            reader.readAsDataURL(file);
        });
    };

    const resetForm = () => {
        setEditingId(null);
        setIsAdding(false);
        setFormData({ name: "", price: "", discount: "", category: "watches", description: "", badge: "", images: [], sort_order: "", features: [], is_out_of_stock: false });
    };

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === "PE@t16lAhmadzain@2005") { // Temporary simple auth
            setIsLoggedIn(true);
        } else {
            alert("Incorrect Access Key");
        }
    };

    const addFeature = () => {
        setFormData(prev => ({ ...prev, features: [...prev.features, ""] }));
    };

    const removeFeature = (idx) => {
        setFormData(prev => ({ ...prev, features: prev.features.filter((_, i) => i !== idx) }));
    };

    const updateFeature = (idx, val) => {
        const newFeatures = [...formData.features];
        newFeatures[idx] = val;
        setFormData(prev => ({ ...prev, features: newFeatures }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const dataToSave = { ...formData };
        const isEditing = !!editingId;
        const currentEditId = editingId;

        // Optimistic: update UI instantly before DB sync
        if (isEditing) {
            setProducts(prev => prev.map(p => p.id === currentEditId ? { ...p, ...dataToSave } : p));
        } else {
            const tempProduct = { ...dataToSave, id: `temp-${Date.now()}` };
            setProducts(prev => [tempProduct, ...prev]);
        }
        resetForm(); // Close modal immediately

        // Sync to DB in background
        try {
            if (isEditing) {
                await updateProduct(currentEditId, dataToSave);
            } else {
                await addProduct(dataToSave);
            }
            fetchProducts(); // Refresh with real IDs from DB
        } catch (error) {
            console.error("Submission failed:", error);
            fetchProducts(); // Re-sync on failure
        }
    };

    const handleDelete = async (id) => {
        if (confirm("Delete this royal masterpiece?")) {
            setProducts(prev => prev.filter(p => p.id !== id)); // Optimistic
            await deleteProduct(id);
        }
    };

    const startEdit = (product) => {
        setEditingId(product.id);
        setFormData(product);
        setIsAdding(true);
    };

    if (!isLoggedIn) {
        return (
            <Layout>
                <div className="min-h-screen flex items-center justify-center bg-luxury-black">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-luxury-soft p-12 border border-gold/20 max-w-md w-full text-center"
                    >
                        <h2 className="text-2xl font-bold text-gold mb-8 uppercase tracking-widest font-heading">Admin Access</h2>
                        <form onSubmit={handleLogin} className="space-y-6">
                            <input
                                type="password"
                                placeholder="Secure Access Key"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-black border border-white/10 px-4 py-4 text-white focus:border-gold outline-none transition-all text-left"
                            />
                            <button className="w-full bg-gold py-4 text-luxury-black font-bold uppercase tracking-widest hover:bg-gold-light transition-all">
                                Enter Portal
                            </button>
                        </form>
                    </motion.div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <section className="pt-48 pb-32 bg-luxury-black min-h-screen">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
                        <div>
                            <SectionHeader
                                title={activeTab === "products" ? "Inventory Management" : "Acquisition Orders"}
                                subtitle="Royal Dashboard"
                                centered={false}
                            />
                            {/* Tab Switcher */}
                            <div className="flex space-x-8 mt-8 border-b border-white/5">
                                <button
                                    onClick={() => setActiveTab("products")}
                                    className={`pb-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all ${activeTab === "products" ? "text-gold border-b border-gold" : "text-luxury-gray hover:text-white"}`}
                                >
                                    Products
                                </button>
                                <button
                                    onClick={() => setActiveTab("orders")}
                                    className={`pb-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all ${activeTab === "orders" ? "text-gold border-b border-gold" : "text-luxury-gray hover:text-white"}`}
                                >
                                    Orders ({orders.length})
                                </button>
                                <button
                                    onClick={() => setActiveTab("settings")}
                                    className={`pb-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all ${activeTab === "settings" ? "text-gold border-b border-gold" : "text-luxury-gray hover:text-white"}`}
                                >
                                    Site Content
                                </button>
                            </div>
                            <div className="mt-4 flex items-center space-x-2">
                                <div className={`w-2 h-2 rounded-full ${supabase ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"}`}></div>
                                <span className="text-[9px] uppercase tracking-widest text-luxury-gray font-bold">
                                    Supabase: {supabase ? "Connected" : "Disconnected (Check Project Settings)"}
                                </span>
                            </div>
                        </div>

                        {activeTab === "products" && (
                            <button
                                onClick={() => { setIsAdding(true); setEditingId(null); setFormData({ name: "", price: "", discount: "", category: "watches", description: "", badge: "", images: [], sort_order: "", features: [] }); }}
                                className="bg-gold text-luxury-black px-8 py-4 flex items-center space-x-3 font-bold uppercase tracking-widest text-xs hover:bg-gold-light transition-all shadow-lg shadow-gold/10"
                            >
                                <Plus size={18} />
                                <span>Add Product</span>
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <AnimatePresence mode="wait">
                            {activeTab === "products" ? (
                                <motion.div
                                    key="products-list"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-6"
                                >
                                    {products.map((product) => (
                                        <div
                                            key={product.id}
                                            className="bg-luxury-soft border border-white/5 p-6 flex flex-col md:flex-row items-center gap-8 group hover:border-gold/30 transition-all duration-500"
                                        >
                                            <div className="w-20 h-20 bg-black flex items-center justify-center border border-white/5 text-gold/30">
                                                <ImageIcon size={32} strokeWidth={1} />
                                            </div>
                                            <div className="flex-grow text-center md:text-left">
                                                <div className="flex items-center gap-3 mb-1">
                                                    <span className="bg-gold/10 text-gold text-[10px] w-6 h-6 flex items-center justify-center rounded-full border border-gold/20 font-bold">
                                                        {product.sort_order || "-"}
                                                    </span>
                                                    <h3 className="text-xl text-white font-medium">{product.name}</h3>
                                                </div>
                                                <p className="text-gold text-sm tracking-widest uppercase pl-9">{product.category}</p>
                                            </div>
                                            <div className="text-white font-bold tracking-widest px-8 border-x border-white/5 whitespace-nowrap">
                                                {product.price}
                                                {product.discount && (
                                                    <div className="text-[10px] text-red-500 line-through opacity-60">
                                                        {product.discount}% OFF
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex space-x-4">
                                                <button onClick={() => startEdit(product)} className="p-3 text-luxury-gray hover:text-gold transition-colors">
                                                    <Edit3 size={20} />
                                                </button>
                                                <button onClick={() => handleDelete(product.id)} className="p-3 text-luxury-gray hover:text-red-500 transition-colors">
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            ) : activeTab === "orders" ? (
                                <motion.div
                                    key="orders-list"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-8"
                                >
                                    {orders.length === 0 ? (
                                        <div className="py-20 text-center border border-dashed border-white/5">
                                            <ShoppingCart size={48} className="mx-auto text-white/5 mb-6" />
                                            <p className="text-luxury-gray uppercase tracking-widest text-xs">No orders received yet.</p>
                                        </div>
                                    ) : (
                                        orders.map((order) => (
                                            <div key={order.id} className="bg-luxury-soft border border-white/5 p-10 hover:border-gold/20 transition-all group">
                                                <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6 border-b border-white/5 pb-8">
                                                    <div className="space-y-2">
                                                        <div className="flex items-center space-x-3">
                                                            <span className="text-gold font-bold tracking-widest text-lg">{order.id}</span>
                                                            <span className="bg-green-500/10 text-green-500 text-[9px] px-3 py-1 uppercase font-bold tracking-widest border border-green-500/20">
                                                                {order.status}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center space-x-4 text-luxury-gray text-[10px] uppercase tracking-widest">
                                                            <span className="flex items-center space-x-2">
                                                                <Clock size={12} />
                                                                <span>{new Date(order.created_at).toLocaleDateString()}</span>
                                                            </span>
                                                            <span className="flex items-center space-x-2">
                                                                <CheckCircle size={12} />
                                                                <span className="text-gold">{order.payment_method}</span>
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col items-end gap-4">
                                                        <div className="text-right">
                                                            <span className="text-luxury-gray text-[10px] uppercase tracking-[0.3em] block mb-2">Acquisition Value</span>
                                                            <span className="text-3xl font-heading text-white font-medium">{order.total}</span>
                                                        </div>
                                                        <div className="flex space-x-3">
                                                            {order.status !== 'completed' && (
                                                                <button onClick={() => handleCompleteOrder(order.id)} className="px-4 py-2 border border-gold/30 text-gold text-[9px] uppercase tracking-widest hover:bg-gold/10 transition-colors">
                                                                    Mark Complete
                                                                </button>
                                                            )}
                                                            <button onClick={() => handleDeleteOrder(order.id)} className="px-4 py-2 border border-red-500/30 text-red-500 text-[9px] uppercase tracking-widest hover:bg-red-500/10 transition-colors">
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                                    {/* Customer Info */}
                                                    <div className="space-y-8">
                                                        <h4 className="flex items-center space-x-3 text-white text-xs uppercase tracking-[0.2em] font-bold">
                                                            <User size={16} className="text-gold" />
                                                            <span>Customer Intelligence</span>
                                                        </h4>
                                                        <div className="space-y-4 bg-black/30 p-6 border border-white/5">
                                                            <div>
                                                                <span className="text-[9px] text-luxury-gray uppercase tracking-widest block mb-1">Registry Name</span>
                                                                <span className="text-white text-sm tracking-wide">{order.customer.name}</span>
                                                            </div>
                                                            <div>
                                                                <span className="text-[9px] text-luxury-gray uppercase tracking-widest block mb-1">Secure Contact</span>
                                                                <span className="text-white text-sm tracking-wide">{order.customer.email}</span>
                                                            </div>
                                                            <div>
                                                                <span className="text-[9px] text-luxury-gray uppercase tracking-widest block mb-1">Direct Line</span>
                                                                <span className="text-white text-sm tracking-wide">{order.customer.phone}</span>
                                                            </div>
                                                            <div>
                                                                <span className="text-[9px] text-luxury-gray uppercase tracking-widest block mb-1">Destination</span>
                                                                <span className="text-white text-sm tracking-wide leading-relaxed">{order.customer.address}</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Items List */}
                                                    <div className="space-y-8">
                                                        <h4 className="flex items-center space-x-3 text-white text-xs uppercase tracking-[0.2em] font-bold">
                                                            <Package size={16} className="text-gold" />
                                                            <span>Acquisition Manifest</span>
                                                        </h4>
                                                        <div className="space-y-4">
                                                            {order.items.map((item, idx) => (
                                                                <div key={idx} className="flex justify-between items-center bg-black/20 p-4 border border-white/5">
                                                                    <div className="flex items-center space-x-4">
                                                                        <span className="text-gold font-bold text-xs">{item.quantity}x</span>
                                                                        <span className="text-white text-xs uppercase tracking-widest">{item.name}</span>
                                                                    </div>
                                                                    <span className="text-luxury-gray text-[10px] tracking-widest">{item.price}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="settings-view"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="max-w-4xl space-y-12"
                                >
                                    {/* Hero Background Setting */}
                                    <div className="bg-luxury-soft border border-white/5 p-10 space-y-8">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="flex items-center space-x-3 text-white text-xs uppercase tracking-[0.2em] font-bold mb-2">
                                                    <LayoutIcon size={16} className="text-gold" />
                                                    <span>Hero Master Background</span>
                                                </h4>
                                                <p className="text-[10px] text-luxury-gray uppercase tracking-widest">Global atmospheric background for the landing experience.</p>
                                            </div>
                                            <div className="flex items-center space-x-4">
                                                {settings.hero_bg && (
                                                    <button
                                                        onClick={() => handleRemoveSetting("hero_bg")}
                                                        className="p-2 text-luxury-gray hover:text-red-500 transition-colors"
                                                        title="Restore Default"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                )}
                                                <div className="relative group">
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={(e) => handleSettingImageUpload(e, "hero_bg")}
                                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                    />
                                                    <button className="bg-gold/10 border border-gold/20 text-gold px-4 py-2 text-[9px] uppercase font-bold tracking-widest hover:bg-gold hover:text-luxury-black transition-all">
                                                        Upload New Atmospheric Image
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="aspect-video w-full bg-black border border-white/10 overflow-hidden relative group">
                                            {settings.hero_bg ? (
                                                <img
                                                    src={settings.hero_bg}
                                                    className="w-full h-full object-cover"
                                                    alt="Hero Background"
                                                    onError={(e) => {
                                                        e.target.src = "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=2000";
                                                    }}
                                                />
                                            ) : (
                                                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4 text-luxury-gray">
                                                    <ImageIcon size={48} strokeWidth={1} />
                                                    <span className="text-[10px] uppercase tracking-[0.3em]">No custom background set</span>
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                            <div className="absolute bottom-6 left-6">
                                                <span className="text-[9px] text-gold uppercase tracking-[0.4em] font-bold">Current Atmospheric Visual</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Home Story & About Page Images */}
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                        {/* Home Story Preview */}
                                        <div className="bg-luxury-soft border border-white/5 p-6 space-y-6">
                                            <div className="flex justify-between items-start">
                                                <h4 className="text-white text-[10px] uppercase tracking-[0.2em] font-bold">Home Story Preview</h4>
                                                <div className="flex items-center space-x-3">
                                                    {settings.home_story_img && (
                                                        <button onClick={() => handleRemoveSetting("home_story_img")} className="text-luxury-gray hover:text-red-500 transition-colors">
                                                            <Trash2 size={12} />
                                                        </button>
                                                    )}
                                                    <div className="relative group">
                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            onChange={(e) => handleSettingImageUpload(e, "home_story_img")}
                                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                        />
                                                        <Upload size={14} className="text-gold" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="aspect-square bg-black border border-white/5 overflow-hidden">
                                                <img
                                                    src={settings.home_story_img || "https://images.unsplash.com/photo-1590736919024-db08b8b3b7a5?auto=format&fit=crop&q=80&w=1000"}
                                                    className="w-full h-full object-cover opacity-60"
                                                    alt=""
                                                    onError={(e) => {
                                                        e.target.src = "https://images.unsplash.com/photo-1590736919024-db08b8b3b7a5?auto=format&fit=crop&q=80&w=1000";
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {/* About Vision */}
                                        <div className="bg-luxury-soft border border-white/5 p-6 space-y-6">
                                            <div className="flex justify-between items-start">
                                                <h4 className="text-white text-[10px] uppercase tracking-[0.2em] font-bold">About - Vision</h4>
                                                <div className="flex items-center space-x-3">
                                                    {settings.about_vision_img && (
                                                        <button onClick={() => handleRemoveSetting("about_vision_img")} className="text-luxury-gray hover:text-red-500 transition-colors">
                                                            <Trash2 size={12} />
                                                        </button>
                                                    )}
                                                    <div className="relative group">
                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            onChange={(e) => handleSettingImageUpload(e, "about_vision_img")}
                                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                        />
                                                        <Upload size={14} className="text-gold" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="aspect-[4/5] bg-black border border-white/5 overflow-hidden">
                                                <img
                                                    src={settings.about_vision_img || "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800"}
                                                    className="w-full h-full object-cover opacity-60"
                                                    alt=""
                                                    onError={(e) => {
                                                        e.target.src = "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800";
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {/* About Craft */}
                                        <div className="bg-luxury-soft border border-white/5 p-6 space-y-6">
                                            <div className="flex justify-between items-start">
                                                <h4 className="text-white text-[10px] uppercase tracking-[0.2em] font-bold">About - Craft</h4>
                                                <div className="flex items-center space-x-3">
                                                    {settings.about_craft_img && (
                                                        <button onClick={() => handleRemoveSetting("about_craft_img")} className="text-luxury-gray hover:text-red-500 transition-colors">
                                                            <Trash2 size={12} />
                                                        </button>
                                                    )}
                                                    <div className="relative group">
                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            onChange={(e) => handleSettingImageUpload(e, "about_craft_img")}
                                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                        />
                                                        <Upload size={14} className="text-gold" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="aspect-[4/5] bg-black border border-white/5 overflow-hidden">
                                                <img
                                                    src={settings.about_craft_img || "https://images.unsplash.com/photo-1590736919024-db08b8b3b7a5?auto=format&fit=crop&q=80&w=800"}
                                                    className="w-full h-full object-cover opacity-60"
                                                    alt=""
                                                    onError={(e) => {
                                                        e.target.src = "https://images.unsplash.com/photo-1590736919024-db08b8b3b7a5?auto=format&fit=crop&q=80&w=800";
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Branding & Registry (Future Extensions) */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="bg-luxury-soft border border-white/5 p-8 opacity-40 cursor-not-allowed">
                                            <h4 className="flex items-center space-x-3 text-white text-xs uppercase tracking-[0.2em] font-bold mb-4">
                                                <Settings size={16} />
                                                <span>Registry Branding</span>
                                            </h4>
                                            <p className="text-[10px] text-luxury-gray uppercase tracking-widest">Logo and Typography customization coming in next expansion.</p>
                                        </div>
                                        <div className="bg-luxury-soft border border-white/5 p-8 opacity-40 cursor-not-allowed">
                                            <h4 className="flex items-center space-x-3 text-white text-xs uppercase tracking-[0.2em] font-bold mb-4">
                                                <Settings size={16} />
                                                <span>Regional Logic</span>
                                            </h4>
                                            <p className="text-[10px] text-luxury-gray uppercase tracking-widest">Currency and tax configurations coming in next expansion.</p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>


            </section>

            {/* Modal Form */}
            <AnimatePresence>
                {isAdding && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-luxury-soft border border-gold/30 p-8 md:p-12 w-full max-w-2xl relative overflow-y-auto max-h-[90vh]"
                        >
                            <button
                                onClick={resetForm}
                                className="absolute top-6 right-6 text-luxury-gray hover:text-white"
                            >
                                <X size={24} />
                            </button>

                            <h3 className="text-2xl font-bold text-white mb-10 uppercase tracking-widest font-heading">
                                {editingId ? "Refine Masterpiece" : "New Collection Item"}
                            </h3>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Product Name</label>
                                        <div className="relative">
                                            <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" size={16} />
                                            <input
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full bg-black border border-white/10 pl-12 pr-4 py-4 text-white focus:border-gold outline-none"
                                                placeholder="Royal Chrono..."
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Price Label</label>
                                        <div className="relative">
                                            <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" size={16} />
                                            <input
                                                type="text"
                                                required
                                                value={formData.price}
                                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                                className="w-full bg-black border border-white/10 pl-12 pr-4 py-4 text-white focus:border-gold outline-none"
                                                placeholder="$12,500"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Category</label>
                                        <select
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            className="w-full bg-black border border-white/10 px-4 py-4 text-white focus:border-gold outline-none"
                                        >
                                            <option value="watches">Watches</option>
                                            <option value="jewelry">Jewelry</option>
                                            <option value="limited">Limited Edition</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Discount (%)</label>
                                        <div className="relative">
                                            <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" size={16} />
                                            <input
                                                type="number"
                                                value={formData.discount}
                                                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                                                className="w-full bg-black border border-white/10 pl-12 pr-4 py-4 text-white focus:border-gold outline-none"
                                                placeholder="e.g. 15"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Display Order</label>
                                        <div className="relative">
                                            <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" size={16} />
                                            <input
                                                type="number"
                                                value={formData.sort_order}
                                                onChange={(e) => setFormData({ ...formData, sort_order: e.target.value })}
                                                className="w-full bg-black border border-white/10 pl-12 pr-4 py-4 text-white focus:border-gold outline-none"
                                                placeholder="e.g. 1, 2, 3..."
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Scarcity Badge</label>
                                    <div className="relative">
                                        <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" size={16} />
                                        <input
                                            type="text"
                                            value={formData.badge}
                                            onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                                            className="w-full bg-black border border-white/10 pl-12 pr-4 py-4 text-white focus:border-gold outline-none"
                                            placeholder="Limited Edition / Only 5 Left"
                                        />
                                        <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-gold font-bold italic">Availability Status</label>
                                        <div 
                                            onClick={() => setFormData({ ...formData, is_out_of_stock: !formData.is_out_of_stock })}
                                            className={`p-4 border border-white/10 flex items-center space-x-3 cursor-pointer transition-all ${formData.is_out_of_stock ? "bg-red-500/10 border-red-500/30" : "bg-black hover:border-gold/30"}`}
                                        >
                                            <div className={`w-4 h-4 border flex items-center justify-center ${formData.is_out_of_stock ? "border-red-500 bg-red-500" : "border-white/30"}`}>
                                                {formData.is_out_of_stock && <X size={10} className="text-white" />}
                                            </div>
                                            <span className={`text-[10px] uppercase tracking-widest font-bold ${formData.is_out_of_stock ? "text-red-500" : "text-luxury-gray"}`}>
                                                {formData.is_out_of_stock ? "OUT OF STOCK" : "IN STOCK / AVAILABLE"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                </div>

                                {/* Dynamic Features/Options List */}
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Premium Features / Specifications</label>
                                        <button
                                            type="button"
                                            onClick={addFeature}
                                            className="text-[10px] text-gold hover:text-white transition-colors border border-gold/30 px-3 py-1 uppercase tracking-widest"
                                        >
                                            + Add Feature
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {formData.features.map((feature, idx) => (
                                            <div key={idx} className="relative flex items-center">
                                                <div className="absolute left-4 text-gold/40 font-bold text-[10px]">{idx + 1}</div>
                                                <input
                                                    type="text"
                                                    value={feature}
                                                    onChange={(e) => updateFeature(idx, e.target.value)}
                                                    className="w-full bg-black border border-white/10 pl-10 pr-12 py-3 text-white focus:border-gold outline-none text-xs"
                                                    placeholder="e.g. 18K Solid Gold..."
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeFeature(idx)}
                                                    className="absolute right-4 text-luxury-gray hover:text-red-500 transition-colors"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        ))}
                                        {formData.features.length === 0 && (
                                            <div className="col-span-full py-4 text-center border border-dashed border-white/5 text-[9px] text-luxury-gray uppercase tracking-widest">
                                                No features added yet.
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Product Gallery (Click to Upload Multiple)</label>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {/* File Upload Box */}
                                        <div className="relative group">
                                            <input
                                                type="file"
                                                multiple
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                            />
                                            <div className="bg-black border border-dashed border-white/20 p-8 flex flex-col items-center justify-center space-y-3 group-hover:border-gold/50 transition-all min-h-[160px]">
                                                <Upload className="text-luxury-gray group-hover:text-gold transition-colors" size={24} />
                                                <span className="text-[10px] text-luxury-gray uppercase tracking-widest text-center">Upload Images</span>
                                            </div>
                                        </div>

                                        {/* Previews */}
                                        <AnimatePresence>
                                            {formData.images.map((img, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className="relative aspect-square border border-white/10 overflow-hidden bg-black group"
                                                >
                                                    <img src={img} className="w-full h-full object-cover" alt="" />
                                                    <button
                                                        type="button"
                                                        onClick={() => setFormData(p => ({ ...p, images: p.images.filter((_, i) => i !== idx) }))}
                                                        className="absolute top-2 right-2 bg-black/80 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-500 transition-all"
                                                    >
                                                        <X size={12} />
                                                    </button>
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>

                                        {formData.images.length === 0 && (
                                            <div className="col-span-full py-10 border border-dashed border-white/5 flex flex-col items-center justify-center text-luxury-gray">
                                                <ImageIcon size={32} strokeWidth={1} />
                                                <span className="text-[9px] uppercase tracking-widest mt-2">No Images Uploaded</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Description</label>
                                    <textarea
                                        rows="4"
                                        required
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full bg-black border border-white/10 p-4 text-white focus:border-gold outline-none"
                                        placeholder="Describe the heritage of this piece..."
                                    ></textarea>
                                </div>

                                <button className="w-full bg-gold py-5 text-luxury-black font-bold uppercase tracking-widest hover:bg-gold-light transition-all flex items-center justify-center space-x-3">
                                    <Save size={20} />
                                    <span>{editingId ? "Update Item" : "Publish to Collection"}</span>
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </Layout >
    );
}
