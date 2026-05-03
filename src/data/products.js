// src/data/products.js

// 🔥 MASTER PRODUCT LIST (Single Source of Truth)
export const allProducts = [
  {
    id: 1,
    name: "Men's Running Shoes",
    price: 1999,
    oldPrice: 2999,
    discount: "33% OFF",
    reviews: 1200,
    description:
      "High quality running shoes designed for comfort, durability and performance. Perfect for daily workouts and casual wear.",
    category: "fashion",
    image: "https://pngimg.com/uploads/running_shoes/running_shoes_PNG5783.png",
    images: [
      "https://pngimg.com/uploads/running_shoes/running_shoes_PNG5783.png",
      "https://pngimg.com/uploads/running_shoes/running_shoes_PNG5783.png",
      "https://pngimg.com/uploads/running_shoes/running_shoes_PNG5783.png",
    ],
  },

  {
    id: 2,
    name: "Smart Watch Pro",
    price: 2499,
    oldPrice: 4999,
    discount: "50% OFF",
    reviews: 892,
    description:
      "Track fitness, heart rate, notifications and more with this premium smartwatch.",
    category: "electronics",
    image: "https://pngimg.com/uploads/watches/watches_PNG9876.png",
    images: [
      "https://pngimg.com/uploads/watches/watches_PNG9876.png",
      "https://pngimg.com/uploads/watches/watches_PNG9876.png",
      "https://pngimg.com/uploads/watches/watches_PNG9876.png",
    ],
  },

  {
    id: 3,
    name: "Wireless Headphones",
    price: 1499,
    oldPrice: 2499,
    discount: "40% OFF",
    reviews: 1500,
    description:
      "Experience deep bass and crystal clear sound with long battery backup.",
    category: "electronics",
    image: "https://pngimg.com/uploads/headphones/headphones_PNG101968.png",
    images: [
      "https://pngimg.com/uploads/headphones/headphones_PNG101968.png",
      "https://pngimg.com/uploads/headphones/headphones_PNG101968.png",
    ],
  },

  {
    id: 4,
    name: "Luxury Perfume",
    price: 599,
    oldPrice: 999,
    discount: "40% OFF",
    reviews: 752,
    description:
      "Premium long-lasting fragrance designed for elegance and style.",
    category: "beauty",
    image: "https://pngimg.com/uploads/perfume/perfume_PNG10223.png",
    images: [
      "https://pngimg.com/uploads/perfume/perfume_PNG10223.png",
      "https://pngimg.com/uploads/perfume/perfume_PNG10223.png",
    ],
  },

  {
    id: 5,
    name: "Casual T-Shirt",
    price: 799,
    oldPrice: 1299,
    discount: "38% OFF",
    reviews: 1100,
    description: "Comfortable cotton t-shirt for everyday casual wear.",
    category: "fashion",
    image: "https://pngimg.com/uploads/tshirt/tshirt_PNG5433.png",
    images: [
      "https://pngimg.com/uploads/tshirt/tshirt_PNG5433.png",
      "https://pngimg.com/uploads/tshirt/tshirt_PNG5433.png",
    ],
  },

  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 1499,
    oldPrice: 2499,
    discount: "40% OFF",
    reviews: 2900,
    description: "Portable speaker with powerful sound and long battery life.",
    category: "electronics",
    image: "https://pngimg.com/uploads/speaker/speaker_PNG101985.png",
    images: [
      "https://pngimg.com/uploads/speaker/speaker_PNG101985.png",
      "https://pngimg.com/uploads/speaker/speaker_PNG101985.png",
    ],
  },

  {
    id: 7,
    name: "Stylish Sunglasses",
    price: 899,
    oldPrice: 1499,
    discount: "40% OFF",
    reviews: 2500,
    description: "UV protection sunglasses with premium stylish design.",
    category: "accessories",
    image: "https://pngimg.com/uploads/sunglasses/sunglasses_PNG101992.png",
    images: [
      "https://pngimg.com/uploads/sunglasses/sunglasses_PNG101992.png",
      "https://pngimg.com/uploads/sunglasses/sunglasses_PNG101992.png",
    ],
  },

  {
    id: 8,
    name: "Travel Backpack",
    price: 1599,
    oldPrice: 2999,
    discount: "47% OFF",
    reviews: 3900,
    description: "Durable backpack suitable for travel, office and daily use.",
    category: "lifestyle",
    image: "https://pngimg.com/uploads/backpack/backpack_PNG101988.png",
    images: [
      "https://pngimg.com/uploads/backpack/backpack_PNG101988.png",
      "https://pngimg.com/uploads/backpack/backpack_PNG101988.png",
    ],
  },
];

// ==============================
// 🎯 DERIVED SECTIONS (NO DUPLICATION)
// ==============================

export const featuredProducts = allProducts.slice(0, 5);

export const trendingProducts = allProducts.slice(2, 7);

export const bestsellerProducts = allProducts.slice(1, 6);

export const newArrivals = allProducts.slice(3, 8);

// ==============================
// 🧠 HELPERS (ADVANCED USE)
// ==============================

// Get product by ID
export const getProductById = (id) =>
  allProducts.find((p) => p.id === Number(id));

// Get related products (same category)
export const getRelatedProducts = (category, currentId) =>
  allProducts.filter((p) => p.category === category && p.id !== currentId);
