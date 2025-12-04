// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Homepage from "./pages/HomePage";
// // We will create these placeholders next

// function App() {
//   return (
//     <Router>
//       <div className="app-container">
//         {/* Navbar will go here */}
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Homepage />} />
//         </Routes>
//         {/* Footer will go here */}
//       </div>
//     </Router>
//   );
// }

// export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductDetails from "./pages/ProductDetails";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import CartPage from "./pages/CartPage";
import ShippingPage from "./pages/ShippingPage";
import PaymentPage from "./pages/PaymentPage";
import PlaceOrderPage from "./pages/PlaceOrderPage";
import OrderPage from "./pages/OrderPage";
import RegisterPage from "./pages/RegisterPage";
import ProductListPage from "./pages/ProductListPage";
import ProductEditPage from "./pages/ProductEditPage";
import UserListPage from "./pages/UserListPage";
import OrderListPage from "./pages/OrderListPage";
import ShopPage from "./pages/ShopPage";
import CategoryPage from "./pages/CategoryPage";
import ProfilePage from "./pages/ProfilePage";
import AppointmentPage from "./pages/AppointmentPage";
import AppointmentListPage from "./pages/AppointmentListPage";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetails />} />{" "}
          {/* <--- Add this Route */}
          <Route path="/login" element={<LoginPage />} /> {/* <--- Add Route */}
          <Route path="/cart" element={<CartPage />} />
          <Route path="/shipping" element={<ShippingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/placeorder" element={<PlaceOrderPage />} />
          <Route path="/order/:id" element={<OrderPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/admin/productlist" element={<ProductListPage />} />
          <Route path="/admin/product/:id/edit" element={<ProductEditPage />} />
          <Route path="/admin/userlist" element={<UserListPage />} />
          <Route path="/admin/orderlist" element={<OrderListPage />} />
          <Route path="/search/:keyword" element={<ShopPage />} />
          <Route path="/jewelry" element={<ShopPage />} />
          <Route
            path="/category/:categoryName"
            element={<CategoryPage />}
          />{" "}
          {/* <--- Add Route */}
          <Route path="/profile" element={<ProfilePage />} />
          {/* Public Route */}
          <Route path="/appointment" element={<AppointmentPage />} />
          {/* Admin Route */}
          <Route
            path="/admin/appointmentlist"
            element={<AppointmentListPage />}
          />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
