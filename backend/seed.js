const mongoose = require("mongoose");
require("dotenv").config();

const ConnectDB = require("./config/db");
const Product = require("./models/product");

const products = [
    {
        name: "Sony WH-1000XM5 Wireless Headphones",
        description: "Premium noise-canceling over-ear headphones with clear calls and up to 30 hours of battery life.",
        price: 349.99,
        stock: 24,
        category: "Electronics",
        imagesUrl: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        numReview: 186
    },
    {
        name: "Apple Watch Series 9",
        description: "A versatile smartwatch with fitness tracking, heart-rate monitoring, and a bright always-on display.",
        price: 399,
        stock: 18,
        category: "Electronics",
        imagesUrl: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        numReview: 142
    },
    {
        name: "JBL Flip 6 Portable Speaker",
        description: "Compact waterproof Bluetooth speaker with punchy stereo sound for home and outdoor listening.",
        price: 129.95,
        stock: 37,
        category: "Electronics",
        imagesUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        numReview: 98
    },
    {
        name: "Logitech MX Master 3S Mouse",
        description: "Comfortable wireless mouse with precise tracking, quiet clicks, and customizable controls.",
        price: 99.99,
        stock: 42,
        category: "Electronics",
        imagesUrl: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        numReview: 213
    },
    {
        name: "Kindle Paperwhite 16GB",
        description: "Waterproof e-reader with a glare-free display and adjustable warm light for comfortable reading.",
        price: 149.99,
        stock: 29,
        category: "Electronics",
        imagesUrl: "https://images.unsplash.com/photo-1592496001020-d31bd830651f?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        numReview: 167
    },
    {
        name: "Classic Leather Crossbody Bag",
        description: "Everyday crossbody bag made from supple leather, with an adjustable strap and organized interior pockets.",
        price: 89,
        stock: 16,
        category: "Fashion",
        imagesUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        numReview: 74
    },
    {
        name: "Men's Everyday Cotton Hoodie",
        description: "Soft midweight cotton-blend hoodie with a relaxed fit, drawstring hood, and front pocket.",
        price: 54.5,
        stock: 33,
        category: "Fashion",
        imagesUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
        rating: 4.4,
        numReview: 51
    },
    {
        name: "Women's Lightweight Running Shoes",
        description: "Breathable running shoes with cushioned support and a flexible sole for daily training.",
        price: 94.99,
        stock: 26,
        category: "Fashion",
        imagesUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        numReview: 119
    },
    {
        name: "Polarized Aviator Sunglasses",
        description: "Lightweight metal-frame sunglasses with polarized lenses and full UVA/UVB protection.",
        price: 68,
        stock: 21,
        category: "Fashion",
        imagesUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
        rating: 4.3,
        numReview: 43
    },
    {
        name: "Minimalist Stainless Steel Watch",
        description: "A refined everyday wristwatch with a clean dial, stainless steel case, and comfortable strap.",
        price: 119,
        stock: 14,
        category: "Fashion",
        imagesUrl: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        numReview: 62
    },
    {
        name: "Ceramic Pour-Over Coffee Set",
        description: "Hand-finished ceramic dripper and matching mug set for making smooth, balanced pour-over coffee.",
        price: 42,
        stock: 31,
        category: "Home",
        imagesUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        numReview: 88
    },
    {
        name: "Textured Cotton Throw Blanket",
        description: "Soft woven cotton throw that adds a cozy layer to sofas and beds throughout the year.",
        price: 59.99,
        stock: 19,
        category: "Home",
        imagesUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        numReview: 57
    },
    {
        name: "Set of Stoneware Dinner Plates",
        description: "Durable four-piece stoneware dinner plate set with a modern glaze, suitable for everyday meals.",
        price: 48,
        stock: 27,
        category: "Home",
        imagesUrl: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=800&q=80",
        rating: 4.4,
        numReview: 35
    },
    {
        name: "Adjustable LED Desk Lamp",
        description: "Space-saving desk lamp with a flexible neck, dimmable brightness, and warm-to-cool light settings.",
        price: 36.99,
        stock: 40,
        category: "Home",
        imagesUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        numReview: 69
    },
    {
        name: "Indoor Ceramic Planter",
        description: "Simple glazed ceramic planter with a drainage hole and saucer, ideal for small indoor plants.",
        price: 27.5,
        stock: 23,
        category: "Home",
        imagesUrl: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        numReview: 48
    },
    {
        name: "Daily Hydration Skincare Set",
        description: "A gentle cleanser, hydrating serum, and lightweight moisturizer for a simple daily skincare routine.",
        price: 52,
        stock: 32,
        category: "Beauty",
        imagesUrl: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        numReview: 93
    },
    {
        name: "Botanical Eau de Parfum",
        description: "Fresh floral fragrance with notes of citrus, jasmine, and soft woods in a travel-friendly bottle.",
        price: 78,
        stock: 17,
        category: "Beauty",
        imagesUrl: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
        rating: 4.4,
        numReview: 46
    },
    {
        name: "Professional Makeup Brush Set",
        description: "A versatile set of soft synthetic brushes for applying and blending face and eye makeup.",
        price: 34.99,
        stock: 28,
        category: "Beauty",
        imagesUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        numReview: 81
    },
    {
        name: "Insulated Stainless Steel Bottle",
        description: "Reusable double-wall insulated bottle that keeps drinks cold or hot during work, travel, and workouts.",
        price: 29.95,
        stock: 45,
        category: "Sports",
        imagesUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        numReview: 132
    },
    {
        name: "Non-Slip Yoga Mat",
        description: "Cushioned exercise mat with a textured surface for stability during yoga, stretching, and floor workouts.",
        price: 39.99,
        stock: 22,
        category: "Sports",
        imagesUrl: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        numReview: 76
    }
];

async function seedProducts() {
    try {
        await ConnectDB();

        if (mongoose.connection.readyState !== 1) {
            throw new Error("MongoDB connection was not established. Check MONGO_URL in your .env file.");
        }

        const insertedProducts = await Product.insertMany(products);
        console.log(`Successfully seeded ${insertedProducts.length} products.`);
    } catch (error) {
        console.error("Error seeding products:", error.message);
        process.exitCode = 1;
    } finally {
        try {
            await mongoose.connection.close();
            console.log("MongoDB connection closed.");
        } catch (error) {
            console.error("Error closing MongoDB connection:", error.message);
            process.exitCode = 1;
        }
    }
}

seedProducts();