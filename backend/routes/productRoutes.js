// const express = require("express");
// const router = express.Router();
// const {
//   getProducts,
//   getProductById,
// } = require("../controllers/productController");

// // Route for "/" (which maps to /api/products)
// router.route("/").get(getProducts);

// // Route for "/:id" (which maps to /api/products/123)
// router.route("/:id").get(getProductById);

// module.exports = router;

const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductById,
  deleteProduct,
  updateProduct,
  createProduct,
  createProductReview,
} = require("../controllers/productController");
const { protect, admin } = require("../middleware/authMiddleware");

// /api/products
router.route("/").get(getProducts).post(protect, admin, createProduct); // <--- Admin only

// /api/products/:id
router
  .route("/:id")
  .get(getProductById)
  .delete(protect, admin, deleteProduct) // <--- Admin only
  .put(protect, admin, updateProduct); // <--- Admin only

router.route("/:id/reviews").post(protect, createProductReview);

module.exports = router;
