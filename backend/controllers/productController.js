const asyncHandler = require("express-async-handler"); // Handles errors automatically
const Product = require("../models/productModel");

// // @desc    Fetch all products
// // @route   GET /api/products
// // @access  Public
// const getProducts = asyncHandler(async (req, res) => {
//   const products = await Product.find({});
//   res.json(products);
// });

// updating the getProducts for getting category wise.
// @desc    Fetch all products (with optional category filter)
// @route   GET /api/products?category=Rings
// @access  Public
// @desc    Fetch products with filters
// @route   GET /api/products?keyword=...&gender=...&minPrice=...
// @desc    Fetch products with filters & search
// @route   GET /api/products
// @desc    Fetch products with filters & search
// @route   GET /api/products
const getProducts = asyncHandler(async (req, res) => {
  // 1. Start with an empty object
  let query = {};

  // 2. LOGIC: Add Search Keyword (if it exists)
  if (req.query.keyword) {
    // We use the RegExp constructor to ensure it handles special characters and case correctly
    query.name = {
      $regex: new RegExp(req.query.keyword, "i"), // 'i' = case insensitive
    };
  }

  // 3. LOGIC: Add Category
  if (req.query.category) {
    query.category = req.query.category;
  }

  // 4. LOGIC: Add Gender
  if (req.query.gender) {
    query.gender = req.query.gender;
  }

  // 5. LOGIC: Add Price Range
  if (req.query.minPrice || req.query.maxPrice) {
    // If 'price' key doesn't exist yet, create it
    if (!query.price) query.price = {};

    if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
  }

  // Debugging: Print the final query to your terminal to see what's happening
  console.log("MongoDB Query:", query);

  const products = await Product.find(query);
  res.json(products);
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error("Product not found");
  }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    // Use deleteOne because remove() is deprecated in newer Mongoose
    await Product.deleteOne({ _id: product._id });
    res.json({ message: "Product removed" });
  } else {
    res.status(404);
    throw new Error("Product not found");
  }
});

// @desc    Create a product
const createProduct = asyncHandler(async (req, res) => {
  const product = new Product({
    name: "Sample Name",
    price: 0,
    user: req.user._id,
    image: "https://via.placeholder.com/150",
    brand: "LuxeGems",
    category: "Sample category",
    gender: "Women", // <--- ADD DEFAULT GENDER HERE
    countInStock: 0,
    numReviews: 0,
    description: "Sample description",
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// @desc    Update a product
const updateProduct = asyncHandler(async (req, res) => {
  const {
    name,
    price,
    description,
    image,
    brand,
    category,
    gender, // <--- EXTRACT GENDER
    countInStock,
  } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = name;
    product.price = price;
    product.description = description;
    product.image = image;
    product.brand = brand;
    product.category = category;
    product.gender = gender; // <--- SAVE GENDER
    product.countInStock = countInStock;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error("Product not found");
  }
});

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    // 1. Check if already reviewed
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      res.status(400);
      throw new Error("Product already reviewed");
    }

    // 2. Add new review
    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
    };

    product.reviews.push(review);

    // 3. Update stats
    product.numReviews = product.reviews.length;

    // Calculate Average (Sum of all ratings / count)
    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length;

    await product.save();
    res.status(201).json({ message: "Review added" });
  } else {
    res.status(404);
    throw new Error("Product not found");
  }
});

// Make sure to export ALL functions
module.exports = {
  getProducts,
  getProductById,
  deleteProduct,
  createProduct,
  updateProduct,
  createProductReview,
};
