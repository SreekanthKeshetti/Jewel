// backend/data/products.js
const products = [
  {
    name: "Diamond Solitaire Ring",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop",
    description:
      "A classic solitaire diamond ring set in 18k white gold. Perfect for engagements.",
    brand: "LuxeGems",
    category: "Rings",
    gender: "Women",
    price: 45000,
    countInStock: 5,
    rating: 4.5,
    numReviews: 4,
  },
  {
    name: "Gold Temple Necklace",
    image:
      "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=600&auto=format&fit=crop",
    description:
      "Traditional temple jewelry necklace crafted with 22k yellow gold.",
    brand: "LuxeGems",
    category: "Necklaces",
    gender: "Women",
    price: 125000,
    countInStock: 3,
    rating: 5.0,
    numReviews: 8,
  },
  {
    name: "Ruby Drop Earrings",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",
    description:
      "Elegant ruby gemstones surrounded by diamonds in a drop design.",
    brand: "LuxeGems",
    category: "Earrings",
    gender: "Women",
    price: 32000,
    countInStock: 10,
    rating: 4.0,
    numReviews: 2,
  },
  {
    name: "Platinum Couple Bands",
    image:
      "https://images.unsplash.com/photo-1603561596112-0613ebf75153?q=80&w=600&auto=format&fit=crop",
    description: "Matching platinum bands for him and her. Pure and rare.",
    brand: "LuxeGems",
    category: "Rings",
    gender: "Unisex",
    price: 55000,
    countInStock: 7,
    rating: 4.8,
    numReviews: 12,
  },
  {
    name: "Antique Gold Bangles",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop",
    description: "Set of 2 antique finish gold bangles with intricate carving.",
    brand: "LuxeGems",
    category: "Bangles",
    gender: "Women",
    price: 85000,
    countInStock: 0, // Out of Stock test
    rating: 4.2,
    numReviews: 5,
  },
  {
    name: "Diamond Pendant",
    image:
      "https://images.unsplash.com/photo-1602751584552-8ba42d523f87?q=80&w=600&auto=format&fit=crop",
    description: "Minimalist diamond pendant with a 18k gold chain.",
    brand: "LuxeGems",
    category: "Pendants",
    price: 25000,
    gender: "Women",
    countInStock: 15,
    rating: 4.6,
    numReviews: 6,
  },
];

module.exports = products;
