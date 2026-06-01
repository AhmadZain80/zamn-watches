const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '..', '.env.local') });

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const defaultProducts = [
    {
        name: "Royal Chrono Gold",
        category: "watches",
        price: "PKR 120,000",
        description: "A masterpiece of gold and precision. Features a 42mm 18K solid gold case and a handcrafted leather strap. The definitive statement of royal legacy.",
        images: ["https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800"],
        badge: "Limited",
        sort_order: 1,
        features: ["18K Solid Gold Case", "Hand-stitched Leather Strap", "Self-winding Movement", "50m Water Resistance"]
    },
    {
        name: "Diamond Eternity Bracelet",
        category: "jewelry",
        price: "PKR 85,000",
        description: "Diamonds set in timeless elegance. 5 carats of VVS1 clarity diamonds set in 18K white gold. Crafted for the modern queen.",
        images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800"],
        badge: "Bestseller",
        sort_order: 2,
        features: ["5.0ct Total Weight Diamonds", "VVS1 Clarity / D Color", "18K White Gold", "Hand-set Diamonds"]
    },
    {
        name: "Silver Nautilus",
        category: "watches",
        price: "PKR 145,000",
        description: "Engineering meets elegance. A sleek titanium finish with an integrated bracelet and a sunburst blue dial.",
        images: ["https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800"],
        badge: "",
        sort_order: 3,
        features: ["Polished Titanium Case", "Integrated H-link Bracelet", "Sunburst Blue Dial", "Ultra-thin Profile"]
    },
    {
        name: "Imperial Emerald Ring",
        category: "jewelry",
        price: "PKR 62,000",
        description: "A rare 3-carat Zambian emerald surrounded by brilliant-cut diamonds. Set in a classic platinum band.",
        images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800"],
        badge: "",
        sort_order: 4,
        features: ["3.0ct Natural Emerald", "Zambian Origin", "Brilliant-cut Halo", "950 Platinum Band"]
    },
    {
        name: "Noir Stealth Edition",
        category: "watches",
        price: "PKR 95,000",
        description: "Understated power. Matte black ceramic case with a matching tourbillon. For those who lead in silence.",
        images: ["https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800"],
        badge: "Limited",
        sort_order: 5,
        features: ["Black Ceramic Case", "Skeletonized Dial", "72-hour Power Reserve", "Carbon Fiber Strap"]
    },
    {
        name: "Rose Gold Masterpiece",
        category: "watches",
        price: "PKR 108,000",
        description: "The warmth of rose gold meets the precision of a perpetual calendar. A sophisticated timepiece.",
        images: ["https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800"],
        badge: "",
        sort_order: 6,
        features: ["18K Rose Gold", "Perpetual Calendar", "Moon Phase Complication", "Antiscratch Sapphire Crystal"]
    }
];

async function seed() {
    console.log('Seeding default products to Supabase...');

    // Clear existing products first
    const { error: delErr } = await supabase.from('products').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    if (delErr) {
        console.log('Warning clearing table:', delErr.message);
    }

    const { data, error } = await supabase.from('products').insert(defaultProducts).select();
    if (error) {
        console.error('Error seeding:', error.message);
    } else {
        console.log(`✅ Successfully seeded ${data.length} products!`);
        data.forEach(p => console.log(`  - ${p.name} (${p.id})`));
    }
}

seed();
