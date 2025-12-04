const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes"); // <--- IMPORT THIS
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

// Mount the Routes
app.use("/api/products", productRoutes); // <--- ADD THIS LINE
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/appointments", appointmentRoutes); // <--- 2. Add This

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
