// // backend/models/productModel.js
// const mongoose = require("mongoose");

// const productSchema = mongoose.Schema(
//   {
//     // Who created the product (Admin user)
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       required: true,
//       ref: "User",
//     },
//     name: {
//       type: String,
//       required: true,
//     },
//     image: {
//       type: String,
//       required: true,
//     },
//     // Optional: Extra images for detailed view
//     images: [String],
//     description: {
//       type: String,
//       required: true,
//     },
//     brand: {
//       type: String,
//       required: true,
//       default: "LuxeGems",
//     },
//     category: {
//       type: String, // e.g., 'Rings', 'Necklaces'
//       required: true,
//     },
//     gender: {
//       type: String,
//       required: true,
//       enum: ["Women", "Men", "Kids", "Unisex"], // Restrict values
//       default: "Women",
//     },
//     price: { type: Number, required: true, default: 0 },

//     countInStock: {
//       type: Number,
//       required: true,
//       default: 0,
//     },
//     rating: {
//       type: Number,
//       required: true,
//       default: 0,
//     },
//     numReviews: {
//       type: Number,
//       required: true,
//       default: 0,
//     },
//   },
//   {
//     timestamps: true, // Automatically adds createdAt and updatedAt dates
//   }
// );

// const Product = mongoose.model("Product", productSchema);

// module.exports = Product;
const mongoose = require("mongoose");

// 1. Define what a single review looks like
const reviewSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    rating: { type: Number, required: true }, // 1 to 5
    comment: { type: String, required: true },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User", // Link to the user who wrote it
    },
  },
  {
    timestamps: true,
  }
);

// 2. The Main Product Schema
const productSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    name: { type: String, required: true },
    image: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },

    // New: Reviews Array
    reviews: [reviewSchema],

    // Average Rating (Calculated automatically)
    rating: { type: Number, required: true, default: 0 },

    // Total number of reviews
    numReviews: { type: Number, required: true, default: 0 },

    price: { type: Number, required: true, default: 0 },
    countInStock: { type: Number, required: true, default: 0 },
    gender: {
      type: String,
      required: true,
      enum: ["Women", "Men", "Kids", "Unisex"],
      default: "Women",
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
