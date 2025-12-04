// // backend/routes/orderRoutes.js
// const express = require("express");
// const router = express.Router();
// const {
//   addOrderItems,
//   getOrderById,
// } = require("../controllers/orderController");
// const { protect } = require("../middleware/authMiddleware"); // Important! Only logged in users can order

// router.route("/").post(protect, addOrderItems);
// router.route("/:id").get(protect, getOrderById);

// module.exports = router;
const express = require("express");
const router = express.Router();
const {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getOrders, // <--- Import
  getMyOrders,
} = require("../controllers/orderController");
const { protect, admin } = require("../middleware/authMiddleware");

// The Root Route (/) needs both POST (Create) and GET (List)
router.route("/").post(protect, addOrderItems).get(protect, admin, getOrders); // <--- THIS LINE IS REQUIRED FOR THE LIST
// NEW ROUTE: /api/orders/myorders
router.route("/myorders").get(protect, getMyOrders);

router.route("/:id").get(protect, getOrderById);
router.route("/:id/pay").put(protect, updateOrderToPaid);
router.route("/:id/deliver").put(protect, admin, updateOrderToDelivered);

module.exports = router;
