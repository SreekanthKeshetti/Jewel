// import React, { useState } from "react";
// import { Container, Row, Col, Offcanvas, Button } from "react-bootstrap";
// import { Link } from "react-router-dom";

// // FIXED IMPORTS: Replaced 'PiGem' with 'PiSketchLogo' (Diamond shape)
// import {
//   PiMagnifyingGlass, // Search
//   PiHeart, // Wishlist
//   PiShoppingBag, // Cart
//   PiUser, // Account
//   PiList, // Hamburger
//   PiSketchLogo, // REPLACEMENT for PiGem (Looks like a Diamond)
//   PiInfo, // About
//   PiBellSimple, // Services
//   PiCalendarCheck, // Appointment
// } from "react-icons/pi";

// const Navbar = () => {
//   const [showMobileMenu, setShowMobileMenu] = useState(false);

//   const handleClose = () => setShowMobileMenu(false);
//   const handleShow = () => setShowMobileMenu(true);

//   return (
//     <>
//       <header className="site-header">
//         {/* ==============================
//           DESKTOP VERSION
//           ============================== */}
//         <div className="desktop-header d-none d-lg-block">
//           {/* ROW 1: Logo, Search, User Actions */}
//           <div className="top-bar py-3">
//             <Container>
//               <Row className="align-items-center">
//                 {/* 1. Brand / Logo Area */}
//                 <Col lg={3} className="d-flex align-items-center">
//                   <Link to="/" className="brand-logo">
//                     <h1>TSJ</h1>
//                   </Link>
//                 </Col>

//                 {/* 2. Search Bar (Middle) */}
//                 <Col lg={5}>
//                   <div className="search-container">
//                     <input
//                       type="text"
//                       placeholder="Search for Gold, Diamond..."
//                       className="search-input"
//                     />
//                     <button className="search-btn">
//                       <PiMagnifyingGlass />
//                     </button>
//                   </div>
//                 </Col>

//                 {/* 3. Icons (Right) */}
//                 <Col lg={4}>
//                   <div className="user-actions d-flex justify-content-end gap-4">
//                     <Link to="/wishlist" className="action-icon">
//                       <PiHeart className="nav-icon-svg" />
//                       <span className="icon-label">Wishlist</span>
//                     </Link>
//                     <Link to="/cart" className="action-icon">
//                       <div className="position-relative">
//                         <PiShoppingBag className="nav-icon-svg" />
//                         <span className="cart-badge">2</span>
//                       </div>
//                       <span className="icon-label">Cart</span>
//                     </Link>
//                     <Link to="/account" className="action-icon">
//                       <PiUser className="nav-icon-svg" />
//                       <span className="icon-label">Account</span>
//                     </Link>
//                   </div>
//                 </Col>
//               </Row>
//             </Container>
//           </div>

//           {/* ROW 2: Navigation Menu */}
//           <div className="bottom-bar">
//             <Container>
//               <ul className="nav-links d-flex justify-content-center gap-5">
//                 <li>
//                   <Link to="/jewelry">ALL JEWELRY</Link>
//                 </li>
//                 <li>
//                   <Link to="/Aboutus">About US</Link>
//                 </li>
//                 <li>
//                   <Link to="/services">Serivces</Link>
//                 </li>
//                 <li>
//                   <Link to="/appointment" className="highlight-link">
//                     BOOK APPOINTMENT
//                   </Link>
//                 </li>
//               </ul>
//             </Container>
//           </div>
//         </div>

//         {/* ==============================
//           MOBILE VERSION
//           ============================== */}
//         <div className="mobile-header d-lg-none py-3">
//           <Container>
//             <div className="d-flex justify-content-between align-items-center">
//               <Link to="/" className="brand-logo-mobile">
//                TSJ
//               </Link>

//               <div className="d-flex align-items-center gap-3">
//                 <Link to="/wishlist" className="mobile-icon">
//                   <PiHeart />
//                 </Link>
//                 <Link to="/cart" className="mobile-icon">
//                   <PiShoppingBag />
//                 </Link>
//                 <Button
//                   variant="link"
//                   className="hamburger-btn"
//                   onClick={handleShow}
//                 >
//                   <PiList />
//                 </Button>
//               </div>
//             </div>
//           </Container>
//         </div>

//         {/* Mobile Drawer */}
//         <Offcanvas
//           show={showMobileMenu}
//           onHide={handleClose}
//           placement="end"
//           className="mobile-menu-drawer"
//         >
//           <Offcanvas.Header closeButton>
//             <Offcanvas.Title className="brand-logo-mobile">
//              TSJ
//             </Offcanvas.Title>
//           </Offcanvas.Header>
//           <Offcanvas.Body>
//             <div className="search-container mb-4">
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 className="search-input"
//               />
//               <button className="search-btn">
//                 <PiMagnifyingGlass />
//               </button>
//             </div>

//             <ul className="mobile-nav-links">
//               <li>
//                 <Link to="/jewelry" onClick={handleClose}>
//                   <PiSketchLogo className="me-3 icon-gold" /> All Jewelry
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/about" onClick={handleClose}>
//                   <PiInfo className="me-3 icon-gold" /> About Us
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" onClick={handleClose}>
//                   <PiBellSimple className="me-3 icon-gold" /> Services
//                 </Link>
//               </li>
//               <li className="mt-3">
//                 <Link
//                   to="/appointment"
//                   className="btn btn-primary w-100 text-white"
//                   onClick={handleClose}
//                 >
//                   <PiCalendarCheck className="me-2" /> Book Appointment
//                 </Link>
//               </li>
//             </ul>
//           </Offcanvas.Body>
//         </Offcanvas>
//       </header>

//       {/* CSS STYLES */}
//       <style>
//         {`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Nunito+Sans:wght@300;400;600&display=swap');

//         :root {
//           /* TANISHQ-INSPIRED PALETTE */
//           --primary-brand: #832729; /* Deep Maroon/Burgundy */
//           --secondary-gold: #cfaa56; /* Muted Gold */
//           --text-gray: #555555;
//           --bg-light: #fdfdfd;

//           /* FONTS */
//           --font-heading: 'Playfair Display', serif;
//           --font-body: 'Nunito Sans', sans-serif;
//         }

//         .site-header {
//           background-color: #fff;
//           box-shadow: 0 4px 20px rgba(0,0,0,0.04);
//           position: sticky;
//           top: 0;
//           z-index: 1000;
//         }

//         /* --- Brand Logo --- */
//         .brand-logo h1 {
//           margin: 0;
//           font-family: var(--font-heading);
//           font-size: 1.8rem;
//           font-weight: 700;
//           color: var(--primary-brand);
//           letter-spacing: 1px;
//         }

//         .brand-logo-mobile {
//           font-family: var(--font-heading);
//           font-size: 1.5rem;
//           color: var(--primary-brand);
//           text-decoration: none;
//           font-weight: 700;
//         }

//         /* --- Search Bar --- */
//         .search-container {
//           display: flex;
//           align-items: center;
//           background-color: #f8f8f8;
//           border-radius: 4px;
//           padding: 8px 15px;
//           border: 1px solid #e0e0e0;
//           border-radius:20px;
//           transition: all 0.3s ease;
//           width: 100%;
//         }

//         .search-container:focus-within {
//           border-color: var(--secondary-gold);
//           background-color: #fff;
//         }

//         .search-input {
//           border: none;
//           background: transparent;
//           flex-grow: 1;
//           padding: 0 10px;
//           outline: none;
//           font-family: var(--font-body);
//           font-size: 0.9rem;
//           color: var(--primary-brand);
//         }

//         .search-input::placeholder {
//           color: #999;
//           font-weight: 300;
//         }

//         .search-btn {
//           background: none;
//           border: none;
//           color: var(--primary-brand);
//           font-size: 1.2rem;
//           cursor: pointer;
//         }

//         /* --- User Actions (Icons) --- */
//         .action-icon {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-decoration: none;
//           color: var(--primary-brand);
//           transition: transform 0.2s;
//         }

//         .action-icon:hover {
//           color: var(--secondary-gold);
//         }

//         .nav-icon-svg {
//           font-size: 1.5rem;
//           margin-bottom: 2px;
//         }

//         .icon-label {
//           font-size: 0.7rem;
//           font-family: var(--font-body);
//           font-weight: 600;
//           text-transform: uppercase;
//           letter-spacing: 0.5px;
//         }

//         /* Cart Badge */
//         .cart-badge {
//           position: absolute;
//           top: -5px;
//           right: -8px;
//           background-color: var(--secondary-gold);
//           color: #fff;
//           font-size: 0.6rem;
//           width: 16px;
//           height: 16px;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         /* --- Bottom Bar (Navigation) --- */
//         .bottom-bar {
//           background-color: #fff;
//           border-top: 1px solid #f0f0f0;
//           padding: 15px 0;
//         }

//         .nav-links li a {
//           color: var(--text-gray);
//           font-family: var(--font-body);
//           font-size: 0.85rem;
//           font-weight: 600;
//           text-transform: uppercase;
//           letter-spacing: 1px;
//           text-decoration: none;
//           transition: color 0.3s;
//         }

//         .nav-links li a:hover {
//           color: var(--primary-brand);
//         }

//         .highlight-link {
//           color: var(--secondary-gold) !important;
//         }

//         /* --- Mobile --- */
//         .mobile-icon {
//           color: var(--primary-brand);
//           font-size: 1.5rem;
//           margin-left: 10px;
//         }

//         .hamburger-btn {
//           color: var(--primary-brand);
//           font-size: 1.8rem;
//           padding: 0;
//         }

//         .icon-gold { color: var(--secondary-gold); }

//         .btn-primary {
//           background-color: var(--primary-brand);
//           border: none;
//         }

//         .btn-primary:hover {
//           background-color: #5e1e2d;
//         }
//       `}
//       </style>
//     </>
//   );
// };

// export default Navbar;
// import React, { useState } from "react";
// import { Container, Row, Col, Offcanvas, Button } from "react-bootstrap";
// import { Link } from "react-router-dom";

// // Using Phosphor Icons
// import {
//   PiMagnifyingGlass,
//   PiHeart,
//   PiShoppingBag,
//   PiUser,
//   PiList,
//   PiSketchLogo,
//   PiInfo,
//   PiBellSimple,
//   PiCalendarCheck,
// } from "react-icons/pi";

// const Navbar = () => {
//   const [showMobileMenu, setShowMobileMenu] = useState(false);

//   // Set to 0 for now (badge hides automatically)
//   const [cartCount, setCartCount] = useState(0);

//   const handleClose = () => setShowMobileMenu(false);
//   const handleShow = () => setShowMobileMenu(true);

//   return (
//     <>
//       <header className="site-header">
//         {/* ==============================
//           DESKTOP VERSION
//           ============================== */}
//         <div className="desktop-header d-none d-lg-block">
//           <div className="top-bar py-3">
//             <Container>
//               <Row className="align-items-center">
//                 {/* 1. Brand Logo */}
//                 <Col lg={3} className="d-flex align-items-center">
//                   <Link to="/" className="brand-logo">
//                     <h1>TSJ</h1>
//                   </Link>
//                 </Col>

//                 {/* 2. Search Bar */}
//                 <Col lg={5}>
//                   <div className="search-container">
//                     <input
//                       type="text"
//                       placeholder="Search for Gold, Diamond..."
//                       className="search-input"
//                     />
//                     <button className="search-btn">
//                       <PiMagnifyingGlass />
//                     </button>
//                   </div>
//                 </Col>

//                 {/* 3. User Actions */}
//                 <Col lg={4}>
//                   <div className="user-actions d-flex justify-content-end gap-4">
//                     <Link to="/wishlist" className="action-icon">
//                       <PiHeart className="nav-icon-svg" />
//                       <span className="icon-label">Wishlist</span>
//                     </Link>

//                     <Link to="/cart" className="action-icon">
//                       <div className="position-relative">
//                         <PiShoppingBag className="nav-icon-svg" />
//                         {cartCount > 0 && (
//                           <span className="cart-badge">{cartCount}</span>
//                         )}
//                       </div>
//                       <span className="icon-label">Cart</span>
//                     </Link>

//                     <Link to="/account" className="action-icon">
//                       <PiUser className="nav-icon-svg" />
//                       <span className="icon-label">Account</span>
//                     </Link>
//                   </div>
//                 </Col>
//               </Row>
//             </Container>
//           </div>

//           {/* Navigation Menu */}
//           <div className="bottom-bar">
//             <Container>
//               <ul className="nav-links d-flex justify-content-center align-items-center gap-5">
//                 <li>
//                   <Link to="/jewelry">ALL JEWELRY</Link>
//                 </li>
//                 <li>
//                   <Link to="/gold">GOLD</Link>
//                 </li>
//                 <li>
//                   <Link to="/diamond">DIAMOND</Link>
//                 </li>
//                 <li>
//                   <Link to="/collections">COLLECTIONS</Link>
//                 </li>

//                 {/* PILL SHAPED BUTTON FOR APPOINTMENT */}
//                 <li>
//                   <Link to="/appointment" className="btn-pill">
//                     BOOK APPOINTMENT
//                   </Link>
//                 </li>
//               </ul>
//             </Container>
//           </div>
//         </div>

//         {/* ==============================
//           MOBILE VERSION
//           ============================== */}
//         <div className="mobile-header d-lg-none py-3">
//           <Container>
//             <div className="d-flex justify-content-between align-items-center">
//               <Link to="/" className="brand-logo-mobile">
//                TSJ
//               </Link>

//               <div className="d-flex align-items-center gap-3">
//                 <Link to="/wishlist" className="mobile-icon">
//                   <PiHeart />
//                 </Link>

//                 <Link to="/cart" className="mobile-icon position-relative">
//                   <PiShoppingBag />
//                   {cartCount > 0 && (
//                     <span className="cart-badge-mobile">{cartCount}</span>
//                   )}
//                 </Link>

//                 <Button
//                   variant="link"
//                   className="hamburger-btn"
//                   onClick={handleShow}
//                 >
//                   <PiList />
//                 </Button>
//               </div>
//             </div>
//           </Container>
//         </div>

//         {/* Mobile Drawer */}
//         <Offcanvas
//           show={showMobileMenu}
//           onHide={handleClose}
//           placement="end"
//           className="mobile-menu-drawer"
//         >
//           <Offcanvas.Header closeButton>
//             <Offcanvas.Title className="brand-logo-mobile">
//              TSJ
//             </Offcanvas.Title>
//           </Offcanvas.Header>
//           <Offcanvas.Body>
//             <div className="search-container mb-4">
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 className="search-input"
//               />
//               <button className="search-btn">
//                 <PiMagnifyingGlass />
//               </button>
//             </div>
//             <ul className="mobile-nav-links">
//               <li>
//                 <Link to="/jewelry" onClick={handleClose}>
//                   <PiSketchLogo className="me-3 icon-gold" /> All Jewelry
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/about" onClick={handleClose}>
//                   <PiInfo className="me-3 icon-gold" /> About Us
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" onClick={handleClose}>
//                   <PiBellSimple className="me-3 icon-gold" /> Services
//                 </Link>
//               </li>
//               <li className="mt-4">
//                 {/* Mobile Button also Pill Shaped */}
//                 <Link
//                   to="/appointment"
//                   className="btn-pill w-100 text-center d-block"
//                   onClick={handleClose}
//                 >
//                   <PiCalendarCheck className="me-2 mb-1" /> Book Appointment
//                 </Link>
//               </li>
//             </ul>
//           </Offcanvas.Body>
//         </Offcanvas>
//       </header>

//       {/* STYLES */}
//       <style>
//         {`
//         .site-header {
//           background-color: var(--background-light);
//           box-shadow: 0 4px 12px rgba(0,0,0,0.03);
//           position: relative;
//           top: 0;
//           z-index: 1000;
//         }

//         .brand-logo h1 {
//           margin: 0;
//           font-family: var(--font-heading);
//           font-size: 2rem;
//           font-weight: 700;
//           color: var(--secondary-color);
//           letter-spacing: 0.5px;
//         }

//         .brand-logo-mobile {
//           font-family: var(--font-heading);
//           font-size: 1.5rem;
//           font-weight: 700;
//           color: var(--secondary-color);
//           text-decoration: none;
//         }

//         /* --- Search Bar --- */
//         .search-container {
//           display: flex;
//           align-items: center;
//           background-color: #f7f7f7;
//           border-radius: 4px;
//           padding: 8px 15px;
//           border: 1px solid transparent;
//           transition: all 0.3s ease;
//           width: 100%;
//         }

//         .search-container:focus-within {
//           border-color: var(--primary-color);
//           background-color: #fff;
//         }

//         .search-input {
//           border: none;
//           background: transparent;
//           flex-grow: 1;
//           padding: 0 10px;
//           outline: none;
//           font-family: var(--font-body);
//           font-size: 0.95rem;
//           color: var(--text-dark);
//         }

//         .search-btn {
//           background: none;
//           border: none;
//           color: #888;
//           font-size: 1.2rem;
//           cursor: pointer;
//           transition: color 0.3s;
//         }

//         .search-btn:hover { color: var(--primary-color); }

//         /* --- Icons --- */
//         .action-icon {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           color: var(--secondary-color);
//           text-decoration: none;
//           transition: all 0.3s ease;
//         }

//         .action-icon:hover {
//           color: var(--primary-color);
//           transform: translateY(-2px);
//         }

//         .nav-icon-svg {
//           font-size: 1.6rem;
//           margin-bottom: 4px;
//         }

//         .icon-label {
//           font-size: 0.7rem;
//           font-family: var(--font-body);
//           font-weight: 600;
//           text-transform: uppercase;
//           letter-spacing: 0.5px;
//         }

//         .cart-badge, .cart-badge-mobile {
//           position: absolute;
//           background-color: var(--primary-color);
//           color: #fff;
//           font-weight: 700;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .cart-badge { top: -6px; right: -8px; width: 18px; height: 18px; font-size: 0.65rem; }
//         .cart-badge-mobile { top: -5px; right: -5px; width: 16px; height: 16px; font-size: 0.6rem; }

//         /* --- Navigation & Button --- */
//         .bottom-bar {
//           background-color: #fff;
//           border-top: 1px solid var(--border-color);
//           padding: 10px 0; /* Slightly reduced padding to fit the button nicely */
//         }

//         .nav-links { margin: 0; padding: 0; }

//         .nav-links li a:not(.btn-pill) {
//           color: var(--secondary-color);
//           font-family: var(--font-body);
//           font-size: 0.8rem;
//           font-weight: 700;
//           text-transform: uppercase;
//           letter-spacing: 1px;
//           text-decoration: none;
//           transition: color 0.3s;
//         }

//         .nav-links li a:not(.btn-pill):hover { color: var(--primary-color); }

//         /* --- NEW PILL BUTTON STYLE --- */
//         .btn-pill {
//           background-color: var(--primary-color); /* Gold Background */
//           color: #fff !important; /* White Text */
//           padding: 10px 24px;
//           border-radius: 50px; /* High radius makes it pill-shaped */
//           font-family: var(--font-body);
//           font-size: 0.75rem;
//           font-weight: 700;
//           text-transform: uppercase;
//           letter-spacing: 1px;
//           text-decoration: none;
//           border: 1px solid var(--primary-color);
//           transition: all 0.3s ease;
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           box-shadow: 0 2px 5px rgba(212, 175, 55, 0.3); /* Subtle Gold Shadow */
//         }

//         .btn-pill:hover {
//           background-color: transparent;
//           color: var(--primary-color) !important; /* Gold text on hover */
//           transform: translateY(-1px);
//         }

//         /* --- Mobile --- */
//         .mobile-icon { color: var(--secondary-color); font-size: 1.5rem; margin-left: 10px; }
//         .hamburger-btn { color: var(--secondary-color); font-size: 1.8rem; padding: 0; margin-left: 5px; }
//         .icon-gold { color: var(--primary-color); }
//         .mobile-menu-drawer { font-family: var(--font-body); }
//         .mobile-nav-links { padding: 0; list-style: none; }

//         .mobile-nav-links li a:not(.btn-pill) {
//           display: flex;
//           align-items: center;
//           padding: 12px 0;
//           color: var(--text-dark);
//           font-size: 1rem;
//           border-bottom: 1px solid #f0f0f0;
//           text-decoration: none;
//         }
//         `}
//       </style>
//     </>
//   );
// };

// export default Navbar;

// BEFORE ADMIN ADDED
// import React, { useState, useRef } from "react";
// import { Container, Row, Col, Offcanvas, Button } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { logout } from "../store/userSlice";
// import { NavDropdown } from "react-bootstrap";

// // Using Phosphor Icons
// import {
//   PiMagnifyingGlass,
//   PiHeart,
//   PiShoppingBag,
//   PiUser,
//   PiList,
//   PiCaretDown,
//   PiCaretRight, // Added for the menu active state
// } from "react-icons/pi";

// const Navbar = () => {
//   const [showMobileMenu, setShowMobileMenu] = useState(false);
//   const [cartCount, setCartCount] = useState(0);

//   // --- 1. NEW STATE: Tracks which category is active in the Mega Menu (Desktop)
//   const [activeCategory, setActiveCategory] = useState("Rings");

//   // Mobile Dropdown State
//   const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);

//   // --- 2. STRUCTURED DATA (The "Brain" of the Mega Menu) ---
//   const megaMenuData = {
//     Rings: {
//       styles: [
//         "Engagement Rings",
//         "Solitaire Rings",
//         "Cocktail Rings",
//         "Platinum Bands",
//         "Couple Rings",
//       ],
//       metals: ["Yellow Gold", "White Gold", "Rose Gold", "Platinum"],
//       price: ["Under 10k", "10k - 20k", "20k - 50k", "Above 50k"],
//       image:
//         "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=300",
//     },
//     Earrings: {
//       styles: ["Studs", "Jhumkas", "Drop Earrings", "Chandbalis", "Hoops"],
//       metals: ["Yellow Gold", "Rose Gold", "Oxidized Silver"],
//       price: ["Under 15k", "15k - 30k", "30k - 60k", "Above 60k"],
//       image:
//         "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=300",
//     },
//     Necklaces: {
//       styles: [
//         "Chokers",
//         "Long Chains",
//         "Diamond Pendants",
//         "Mangalsutras",
//         "Layered Chains",
//       ],
//       metals: ["Yellow Gold", "Temple Gold", "Antique Finish"],
//       price: ["Under 50k", "50k - 1L", "1L - 2L", "Above 2L"],
//       image:
//         "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=300",
//     },
//     Bangles: {
//       styles: [
//         "Traditional Kadas",
//         "Diamond Bracelets",
//         "Cuffs",
//         "Daily Wear Bangles",
//       ],
//       metals: ["Yellow Gold", "Rose Gold", "Platinum"],
//       price: ["Under 40k", "40k - 80k", "80k - 1.5L", "Above 1.5L"],
//       image:
//         "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=300",
//     },
//   };

//   // Corporate Services Data
//   const corporateServices = [
//     { path: "/services/corporate-gifting", label: "Corporate Gifting" },
//     { path: "/services/bulk-orders", label: "Bulk Orders" },
//     { path: "/services/consultation", label: "Jewellery Consultation" },
//   ];

//   // Handlers
//   const handleClose = () => {
//     setShowMobileMenu(false);
//     setMobileDropdownOpen(null);
//   };
//   const handleShow = () => setShowMobileMenu(true);

//   const toggleMobileDropdown = (e, name) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setMobileDropdownOpen(mobileDropdownOpen === name ? null : name);
//   };
//   const dispatch = useDispatch();
//   const userLogin = useSelector((state) => state.userLogin);
//   const { userInfo } = userLogin;

//   const logoutHandler = () => {
//     dispatch(logout());
//   };
//   const cart = useSelector((state) => state.cart);
//   const { cartItems } = cart;

//   return (
//     <>
//       <style>
//         {`
//         :root {
//           --primary-color: #D4AF37; /* Gold */
//           --secondary-color: #222;   /* Dark Grey/Black */
//           --bg-white: #ffffff;
//           --font-heading: 'Playfair Display', serif;
//           --font-body: 'Lato', sans-serif;
//         }

//         /* --- GLOBAL & HEADER --- */
//         .site-header {
//           background-color: var(--bg-white);
//           box-shadow: 0 4px 12px rgba(0,0,0,0.05);
//           position: relative;
//           width: 100%;
//           z-index: 1000;
//         }
//         .top-bar { border-bottom: 1px solid #eee; padding: 15px 0; }

//         .brand-logo h1 {
//           font-family: var(--font-heading);
//           font-size: 2.2rem;
//           font-weight: 700;
//           color: var(--secondary-color);
//           margin: 0;
//           text-decoration: none;
//         }
//         .brand-logo:hover { text-decoration: none; }

//         /* --- SEARCH --- */
//         .search-container {
//           display: flex; align-items: center;
//           background-color: #f9f9f9;
//           border-radius: 50px; padding: 8px 20px;
//           border: 1px solid #eee; width: 100%;
//         }
//         .search-input { border: none; background: transparent; flex-grow: 1; outline: none; }
//         .search-btn { background: none; border: none; color: #888; cursor: pointer; }

//         /* --- ICONS --- */
//         .action-icon {
//           display: flex; flex-direction: column; align-items: center;
//           color: var(--secondary-color); text-decoration: none;
//           position: relative; transition: 0.3s;
//         }
//         .action-icon:hover { color: var(--primary-color); transform: translateY(-2px); }
//         .nav-icon-svg { font-size: 1.5rem; }
//         .icon-label { font-size: 0.65rem; font-weight: 600; text-transform: uppercase; }
//         .cart-badge {
//           position: absolute; top: -5px; right: 0;
//           background-color: var(--primary-color); color: #fff;
//           border-radius: 50%; width: 18px; height: 18px; font-size: 0.65rem;
//           display: flex; align-items: center; justify-content: center;
//         }

//         /* --- DESKTOP NAV --- */
//         .bottom-bar { background: #fff; height: 50px; }
//         .nav-links {
//           display: flex; align-items: center; justify-content: center;
//           gap: 40px; list-style: none; margin: 0; padding: 0; height: 100%;
//         }
//         .nav-item-container { position: relative; height: 100%; display: flex; align-items: center; }

//         .nav-link-custom {
//           color: var(--secondary-color); font-weight: 700;
//           text-transform: uppercase; font-size: 0.85rem;
//           text-decoration: none; display: flex; align-items: center; gap: 5px;
//         }
//         .nav-link-custom:hover { color: var(--primary-color); }

//         /* --- DYNAMIC MEGA MENU (THE LOGIC PART) --- */
//         .mega-menu-card {
//           position: absolute;
//           top: 100%;
//           left: -100px; /* Offset to align better */
//           width: 950px; /* Wide card */
//           background: #fff;
//           border-top: 3px solid var(--primary-color);
//           box-shadow: 0 15px 40px rgba(0,0,0,0.15);
//           padding: 0; /* Padding handled inside */
//           opacity: 0; visibility: hidden;
//           transform: translateY(15px);
//           transition: all 0.3s ease;
//           z-index: 1100;
//           display: flex; /* Flex layout for master-detail */
//         }

//         .nav-item-container:hover .mega-menu-card {
//           opacity: 1; visibility: visible; transform: translateY(0);
//         }

//         /* Column 1: Master List (Categories) */
//         .mega-sidebar {
//           width: 25%;
//           background-color: #f8f9fa;
//           padding: 20px 0;
//           border-right: 1px solid #eee;
//         }

//         .category-item {
//           display: flex; justify-content: space-between; align-items: center;
//           padding: 12px 25px;
//           cursor: pointer;
//           font-weight: 600; color: #555;
//           transition: all 0.2s;
//         }

//         .category-item:hover { color: var(--primary-color); background: #f0f0f0; }

//         /* Active State for Category */
//         .category-item.active {
//           color: var(--primary-color);
//           background: #fff;
//           border-left: 4px solid var(--primary-color);
//           box-shadow: 0 2px 10px rgba(0,0,0,0.05);
//         }

//         /* Columns 2-4: Details Area */
//         .mega-content {
//           width: 75%;
//           padding: 30px;
//         }

//         .mega-detail-header {
//           font-family: var(--font-heading);
//           color: var(--primary-color);
//           border-bottom: 1px solid #eee;
//           padding-bottom: 5px; margin-bottom: 15px;
//           font-size: 1rem;
//         }

//         .mega-link {
//           display: block; color: #666; text-decoration: none;
//           margin-bottom: 8px; font-size: 0.9rem; transition: 0.2s;
//         }
//         .mega-link:hover { color: var(--primary-color); transform: translateX(5px); }

//         .mega-img {
//           width: 100%; height: 220px; object-fit: cover; border-radius: 4px;
//         }

//         /* --- SIMPLE DROPDOWN --- */
//         .simple-dropdown {
//           position: absolute; top: 100%; left: 0; width: 220px;
//           background: #fff; padding: 10px 0;
//           border-top: 3px solid var(--primary-color);
//           box-shadow: 0 10px 30px rgba(0,0,0,0.1);
//           opacity: 0; visibility: hidden; transform: translateY(15px);
//           transition: 0.3s;
//         }
//         .nav-item-container:hover .simple-dropdown { opacity: 1; visibility: visible; transform: translateY(0); }
//         .dropdown-item-link {
//           display: block; padding: 10px 20px; color: #333;
//           text-decoration: none; font-size: 0.9rem;
//         }
//         .dropdown-item-link:hover { background: #f9f9f9; color: var(--primary-color); }

//         /* --- PILL BUTTON --- */
//         .btn-pill {
//           background-color: var(--primary-color); color: #fff;
//           padding: 8px 24px; border-radius: 50px; font-size: 0.75rem;
//           font-weight: 700; text-transform: uppercase; text-decoration: none;
//         }
//         .btn-pill:hover { background: #333; color: #fff; }

//         /* --- MOBILE --- */
//         .mobile-split-container {
//           display: flex; align-items: center; border-bottom: 1px solid #f0f0f0;
//         }
//         .mobile-text-link { flex-grow: 1; text-align: center; padding: 15px 0; color: #333; text-decoration: none; font-weight: 600; }
//         .mobile-arrow-trigger { width: 50px; display: flex; align-items: center; justify-content: center; border-left: 1px solid #f9f9f9; }
//         .mobile-dropdown-content { background: #f9f9f9; border-bottom: 1px solid #eee; }
//         .mobile-sub-link { display: block; text-align: center; padding: 10px 0; color: #555; text-decoration: none; border-bottom: 1px solid #eee; }
//         .brand-logo-mobile { font-family: var(--font-heading); font-size: 1.6rem; font-weight: 700; color: var(--secondary-color); text-decoration: none; }
//         .hamburger-btn { font-size: 1.8rem; color: #333; }
//         `}
//       </style>

//       <header className="site-header">
//         {/* DESKTOP */}
//         <div className="desktop-header d-none d-lg-block">
//           {/* Top Bar */}
//           <div className="top-bar">
//             <Container>
//               <Row className="align-items-center">
//                 <Col lg={3}>
//                   <Link to="/" className="brand-logo">
//                     <h1>TSJ </h1>
//                   </Link>
//                 </Col>
//                 <Col lg={5}>
//                   <div className="search-container">
//                     <input
//                       type="text"
//                       placeholder="Search for Gold, Diamond..."
//                       className="search-input"
//                     />
//                     <button className="search-btn">
//                       <PiMagnifyingGlass />
//                     </button>
//                   </div>
//                 </Col>
//                 {/* <Col lg={4}>
//                   <div className="d-flex justify-content-end gap-4">
//                     <Link to="/wishlist" className="action-icon">
//                       <PiHeart className="nav-icon-svg" />
//                       <span className="icon-label">Wishlist</span>
//                     </Link>
//                     <Link to="/cart" className="action-icon">
//                       <div className="position-relative">
//                         <PiShoppingBag className="nav-icon-svg" />
//                         {cartCount > 0 && (
//                           <span className="cart-badge">{cartCount}</span>
//                         )}
//                       </div>
//                       <span className="icon-label">Cart</span>
//                     </Link>
//                     <Link to="/account" className="action-icon">
//                       <PiUser className="nav-icon-svg" />
//                       <span className="icon-label">Account</span>
//                     </Link>
//                   </div>
//                 </Col> */}
//                 <Col lg={3}>
//                   <div className="user-actions d-flex justify-content-end gap-4 align-items-center">
//                     <Link to="/wishlist" className="action-icon">
//                       <PiHeart />
//                       <span className="icon-label">Wishlist</span>
//                     </Link>
//                     {/* <Link to="/cart" className="action-icon">
//                       <PiShoppingBag />
//                       <span className="icon-label">Cart</span>
//                     </Link> */}
//                     <Link to="/cart" className="action-icon position-relative">
//                       <PiShoppingBag />
//                       <span className="icon-label">Cart</span>
//                       {cartItems.length > 0 && (
//                         <span
//                           className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
//                           style={{ fontSize: "0.6rem" }}
//                         >
//                           {cartItems.reduce((a, c) => a + c.qty, 0)}
//                         </span>
//                       )}
//                     </Link>

//                     {/* LOGIC: Show Name if logged in, else show Account Icon */}
//                     {userInfo ? (
//                       <NavDropdown
//                         title={userInfo.name}
//                         id="username"
//                         className="premium-dropdown"
//                       >
//                         <NavDropdown.Item as={Link} to="/profile">
//                           Profile
//                         </NavDropdown.Item>
//                         <NavDropdown.Item onClick={logoutHandler}>
//                           Logout
//                         </NavDropdown.Item>
//                       </NavDropdown>
//                     ) : (
//                       <Link to="/login" className="action-icon">
//                         <PiUser />
//                         <span className="icon-label">Account</span>
//                       </Link>
//                     )}
//                   </div>
//                 </Col>
//               </Row>
//             </Container>
//           </div>

//           {/* Bottom Bar (Navigation) */}
//           <div className="bottom-bar">
//             <Container style={{ height: "100%" }}>
//               <ul className="nav-links">
//                 {/* --- MEGA MENU: ALL JEWELRY (Master-Detail Logic) --- */}
//                 <li className="nav-item-container">
//                   <Link to="/jewelry" className="nav-link-custom">
//                     All Jewelry <PiCaretDown />
//                   </Link>
//                   <div className="mega-menu-card">
//                     {/* Column 1: The Master List (Categories) */}

//                     <div className="mega-sidebar">
//                       <h6 className="mega-detail-header">Shop By Category</h6>
//                       {Object.keys(megaMenuData).map((category) => (
//                         <div
//                           key={category}
//                           className={`category-item ${
//                             activeCategory === category ? "active" : ""
//                           }`}
//                           onMouseEnter={() => setActiveCategory(category)}
//                         >
//                           {category}
//                           {/* Show small arrow if active */}
//                           {activeCategory === category && <PiCaretRight />}
//                         </div>
//                       ))}
//                     </div>

//                     {/* Columns 2-4: The Details (Changes based on activeCategory) */}
//                     <div className="mega-content">
//                       <Row>
//                         {/* Styles Column */}
//                         <Col xs={4}>
//                           <h6 className="mega-detail-header">Shop By Style</h6>
//                           {megaMenuData[activeCategory].styles.map(
//                             (style, idx) => (
//                               <Link
//                                 key={idx}
//                                 to={`/shop/${style}`}
//                                 className="mega-link"
//                               >
//                                 {style}
//                               </Link>
//                             )
//                           )}
//                         </Col>

//                         {/* Metal & Price Column */}
//                         <Col xs={4}>
//                           <h6 className="mega-detail-header">Shop By Metal</h6>
//                           {megaMenuData[activeCategory].metals.map(
//                             (metal, idx) => (
//                               <Link
//                                 key={idx}
//                                 to={`/shop/${metal}`}
//                                 className="mega-link"
//                               >
//                                 {metal}
//                               </Link>
//                             )
//                           )}

//                           <h6 className="mega-detail-header mt-4">
//                             Shop By Price
//                           </h6>
//                           {megaMenuData[activeCategory].price.map(
//                             (price, idx) => (
//                               <Link
//                                 key={idx}
//                                 to={`/shop/price/${idx}`}
//                                 className="mega-link"
//                               >
//                                 {price}
//                               </Link>
//                             )
//                           )}
//                         </Col>

//                         {/* Image Column */}
//                         <Col xs={4}>
//                           <img
//                             src={megaMenuData[activeCategory].image}
//                             alt={activeCategory}
//                             className="mega-img"
//                           />
//                           <Button
//                             variant="dark"
//                             size="sm"
//                             className="w-100 mt-3"
//                             as={Link}
//                             to={`/category/${activeCategory}`}
//                           >
//                             View All {activeCategory}
//                           </Button>
//                         </Col>
//                       </Row>
//                     </div>
//                   </div>
//                 </li>

//                 <li>
//                   <Link to="/about" className="nav-link-custom">
//                     About Us
//                   </Link>
//                 </li>

//                 {/* Service Dropdown */}
//                 <li className="nav-item-container">
//                   <Link to="/services" className="nav-link-custom">
//                     Services <PiCaretDown />
//                   </Link>
//                   <div className="simple-dropdown">
//                     {corporateServices.map((s, i) => (
//                       <Link key={i} to={s.path} className="dropdown-item-link">
//                         {s.label}
//                       </Link>
//                     ))}
//                   </div>
//                 </li>

//                 <li>
//                   <Link to="/collections" className="nav-link-custom">
//                     Collections
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/appointment" className="btn-pill">
//                     Book Appointment
//                   </Link>
//                 </li>
//               </ul>
//             </Container>
//           </div>
//         </div>

//         {/* MOBILE HEADER */}
//         <div className="mobile-header d-lg-none py-3">
//           <Container>
//             <div className="d-flex justify-content-between align-items-center">
//               <Link to="/" className="brand-logo-mobile">
//                 TSJ
//               </Link>
//               <div className="d-flex align-items-center gap-3">
//                 <Link to="/wishlist" className="action-icon">
//                   <PiHeart size={24} />
//                 </Link>
//                 <Link to="/cart" className="action-icon">
//                   <div className="position-relative">
//                     <PiShoppingBag size={24} />
//                   </div>
//                 </Link>
//                 <Button
//                   variant="link"
//                   className="hamburger-btn"
//                   onClick={handleShow}
//                 >
//                   <PiList />
//                 </Button>
//               </div>
//             </div>
//           </Container>
//         </div>

//         {/* MOBILE DRAWER */}
//         <Offcanvas show={showMobileMenu} onHide={handleClose} placement="end">
//           <Offcanvas.Header closeButton>
//             <Offcanvas.Title className="brand-logo-mobile">TSJ</Offcanvas.Title>
//           </Offcanvas.Header>
//           <Offcanvas.Body className="p-0">
//             <div className="p-3">
//               <div className="search-container">
//                 <input
//                   type="text"
//                   placeholder="Search..."
//                   className="search-input"
//                 />
//                 <PiMagnifyingGlass size={20} color="#888" />
//               </div>
//             </div>
//             <ul className="list-unstyled">
//               <li className="mobile-split-container">
//                 <Link to="/" className="mobile-text-link" onClick={handleClose}>
//                   Home
//                 </Link>
//               </li>

//               {/* Mobile All Jewelry (Simple List) */}
//               <li>
//                 <div className="mobile-split-container">
//                   <div style={{ width: "50px" }}></div>
//                   <Link
//                     to="/jewelry"
//                     className="mobile-text-link"
//                     onClick={handleClose}
//                   >
//                     All Jewelry
//                   </Link>
//                   <div
//                     className="mobile-arrow-trigger"
//                     onClick={(e) => toggleMobileDropdown(e, "jewelry")}
//                   >
//                     <PiCaretDown />
//                   </div>
//                 </div>
//                 {mobileDropdownOpen === "jewelry" && (
//                   <div className="mobile-dropdown-content">
//                     {Object.keys(megaMenuData).map((cat, i) => (
//                       <Link
//                         key={i}
//                         to={`/category/${cat}`}
//                         className="mobile-sub-link"
//                         onClick={handleClose}
//                       >
//                         {cat}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </li>

//               <li className="mobile-split-container">
//                 <Link
//                   to="/about"
//                   className="mobile-text-link"
//                   onClick={handleClose}
//                 >
//                   About Us
//                 </Link>
//               </li>

//               {/* Mobile Services */}
//               <li>
//                 <div className="mobile-split-container">
//                   <div style={{ width: "50px" }}></div>
//                   <Link
//                     to="/services"
//                     className="mobile-text-link"
//                     onClick={handleClose}
//                   >
//                     Services
//                   </Link>
//                   <div
//                     className="mobile-arrow-trigger"
//                     onClick={(e) => toggleMobileDropdown(e, "services")}
//                   >
//                     <PiCaretDown />
//                   </div>
//                 </div>
//                 {mobileDropdownOpen === "services" && (
//                   <div className="mobile-dropdown-content">
//                     {corporateServices.map((s, i) => (
//                       <Link
//                         key={i}
//                         to={s.path}
//                         className="mobile-sub-link"
//                         onClick={handleClose}
//                       >
//                         {s.label}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </li>

//               <li className="p-4">
//                 <Link
//                   to="/appointment"
//                   className="btn-pill w-100 text-center d-block"
//                   onClick={handleClose}
//                 >
//                   Book Appointment
//                 </Link>
//               </li>
//             </ul>
//           </Offcanvas.Body>
//         </Offcanvas>
//       </header>
//     </>
//   );
// };

// export default Navbar;
import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Offcanvas,
  Button,
  NavDropdown,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/userSlice";

// Using Phosphor Icons
import {
  PiMagnifyingGlass,
  PiHeart,
  PiShoppingBag,
  PiUser,
  PiList,
  PiCaretDown,
  PiCaretRight,
} from "react-icons/pi";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // --- 1. NEW STATE: Tracks which category is active in the Mega Menu (Desktop)
  const [activeCategory, setActiveCategory] = useState("Rings");

  // Mobile Dropdown State
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);

  // Redux Hooks
  const dispatch = useDispatch();
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const navigate = useNavigate(); // <--- Initialize Hook
  const [keyword, setKeyword] = useState(""); // <--- State for search text

  // --- SEARCH HANDLER ---
  const searchHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/search/${keyword}`);
      // Close mobile menu if open
      setShowMobileMenu(false);
    } else {
      navigate("/jewelry"); // If empty, go to all jewelry
    }
  };

  // --- 2. STRUCTURED DATA (The "Brain" of the Mega Menu) ---
  const megaMenuData = {
    Rings: {
      styles: [
        "Engagement Rings",
        "Solitaire Rings",
        "Cocktail Rings",
        "Platinum Bands",
        "Couple Rings",
      ],
      metals: ["Yellow Gold", "White Gold", "Rose Gold", "Platinum"],
      price: ["Under 10k", "10k - 20k", "20k - 50k", "Above 50k"],
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=300",
    },
    Earrings: {
      styles: ["Studs", "Jhumkas", "Drop Earrings", "Chandbalis", "Hoops"],
      metals: ["Yellow Gold", "Rose Gold", "Oxidized Silver"],
      price: ["Under 15k", "15k - 30k", "30k - 60k", "Above 60k"],
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=300",
    },
    Necklaces: {
      styles: [
        "Chokers",
        "Long Chains",
        "Diamond Pendants",
        "Mangalsutras",
        "Layered Chains",
      ],
      metals: ["Yellow Gold", "Temple Gold", "Antique Finish"],
      price: ["Under 50k", "50k - 1L", "1L - 2L", "Above 2L"],
      image:
        "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=300",
    },
    Bangles: {
      styles: [
        "Traditional Kadas",
        "Diamond Bracelets",
        "Cuffs",
        "Daily Wear Bangles",
      ],
      metals: ["Yellow Gold", "Rose Gold", "Platinum"],
      price: ["Under 40k", "40k - 80k", "80k - 1.5L", "Above 1.5L"],
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=300",
    },
  };

  const corporateServices = [
    { path: "/services/corporate-gifting", label: "Corporate Gifting" },
    { path: "/services/bulk-orders", label: "Bulk Orders" },
    { path: "/services/consultation", label: "Jewellery Consultation" },
  ];

  // Handlers
  const handleClose = () => {
    setShowMobileMenu(false);
    setMobileDropdownOpen(null);
  };
  const handleShow = () => setShowMobileMenu(true);

  const toggleMobileDropdown = (e, name) => {
    e.preventDefault();
    e.stopPropagation();
    setMobileDropdownOpen(mobileDropdownOpen === name ? null : name);
  };

  const logoutHandler = () => {
    dispatch(logout());
  };

  return (
    <>
      <style>
        {`
        :root {
          --primary-color: #D4AF37; /* Gold */
          --secondary-color: #222;   /* Dark Grey/Black */
          --bg-white: #ffffff;
          --font-heading: 'Playfair Display', serif;
          --font-body: 'Lato', sans-serif;
        }

        /* --- GLOBAL & HEADER --- */
        .site-header {
          background-color: var(--bg-white);
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          position: relative;
          width: 100%;
          z-index: 1000;
        }
        .top-bar { border-bottom: 1px solid #eee; padding: 15px 0; }
        
        .brand-logo h1 {
          font-family: var(--font-heading);
          font-size: 2.2rem;
          font-weight: 700;
          color: var(--secondary-color);
          margin: 0;
          text-decoration: none;
        }
        .brand-logo:hover { text-decoration: none; }

        /* --- SEARCH --- */
        .search-container {
          display: flex; align-items: center;
          background-color: #f9f9f9;
          border-radius: 50px; padding: 8px 20px;
          border: 1px solid #eee; width: 100%;
        }
        .search-input { border: none; background: transparent; flex-grow: 1; outline: none; }
        .search-btn { background: none; border: none; color: #888; cursor: pointer; }
        
        /* --- ICONS --- */
        .action-icon {
          display: flex; flex-direction: column; align-items: center;
          color: var(--secondary-color); text-decoration: none;
          position: relative; transition: 0.3s;
        }
        .action-icon:hover { color: var(--primary-color); transform: translateY(-2px); }
        .nav-icon-svg { font-size: 1.5rem; }
        .icon-label { font-size: 0.65rem; font-weight: 600; text-transform: uppercase; }
        
        /* --- DESKTOP NAV --- */
        .bottom-bar { background: #fff; height: 50px; }
        .nav-links {
          display: flex; align-items: center; justify-content: center;
          gap: 40px; list-style: none; margin: 0; padding: 0; height: 100%;
        }
        .nav-item-container { position: relative; height: 100%; display: flex; align-items: center; }
        
        .nav-link-custom {
          color: var(--secondary-color); font-weight: 700;
          text-transform: uppercase; font-size: 0.85rem;
          text-decoration: none; display: flex; align-items: center; gap: 5px;
        }
        .nav-link-custom:hover { color: var(--primary-color); }

        /* --- DYNAMIC MEGA MENU --- */
        .mega-menu-card {
          position: absolute;
          top: 100%;
          left: -100px;
          width: 950px;
          background: #fff;
          border-top: 3px solid var(--primary-color);
          box-shadow: 0 15px 40px rgba(0,0,0,0.15);
          padding: 0;
          opacity: 0; visibility: hidden;
          transform: translateY(15px);
          transition: all 0.3s ease;
          z-index: 1100;
          display: flex;
        }

        .nav-item-container:hover .mega-menu-card {
          opacity: 1; visibility: visible; transform: translateY(0);
        }

        .mega-sidebar {
          width: 25%;
          background-color: #f8f9fa;
          padding: 20px 0;
          border-right: 1px solid #eee;
        }
        
        .category-item {
          display: flex; justify-content: space-between; align-items: center;
          padding: 12px 25px;
          cursor: pointer;
          font-weight: 600; color: #555;
          transition: all 0.2s;
        }
        
        .category-item:hover { color: var(--primary-color); background: #f0f0f0; }
        
        .category-item.active {
          color: var(--primary-color);
          background: #fff;
          border-left: 4px solid var(--primary-color);
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }

        .mega-content {
          width: 75%;
          padding: 30px;
        }

        .mega-detail-header {
          font-family: var(--font-heading);
          color: var(--primary-color);
          border-bottom: 1px solid #eee;
          padding-bottom: 5px; margin-bottom: 15px;
          font-size: 1rem;
        }

        .mega-link {
          display: block; color: #666; text-decoration: none;
          margin-bottom: 8px; font-size: 0.9rem; transition: 0.2s;
        }
        .mega-link:hover { color: var(--primary-color); transform: translateX(5px); }

        .mega-img {
          width: 100%; height: 220px; object-fit: cover; border-radius: 4px;
        }

        /* --- SIMPLE DROPDOWN --- */
        .simple-dropdown {
          position: absolute; top: 100%; left: 0; width: 220px;
          background: #fff; padding: 10px 0;
          border-top: 3px solid var(--primary-color);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          opacity: 0; visibility: hidden; transform: translateY(15px);
          transition: 0.3s;
        }
        .nav-item-container:hover .simple-dropdown { opacity: 1; visibility: visible; transform: translateY(0); }
        .dropdown-item-link {
          display: block; padding: 10px 20px; color: #333;
          text-decoration: none; font-size: 0.9rem;
        }
        .dropdown-item-link:hover { background: #f9f9f9; color: var(--primary-color); }

        /* --- PILL BUTTON --- */
        .btn-pill {
          background-color: var(--primary-color); color: #fff;
          padding: 8px 24px; border-radius: 50px; font-size: 0.75rem;
          font-weight: 700; text-transform: uppercase; text-decoration: none;
        }
        .btn-pill:hover { background: #333; color: #fff; }

        /* --- PREMIUM USER DROPDOWN --- */
        .premium-dropdown .dropdown-toggle {
          color: var(--secondary-color) !important;
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.8rem;
        }
        .premium-dropdown .dropdown-menu {
          border-radius: 0;
          border: none;
          border-top: 3px solid var(--primary-color);
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          margin-top: 10px;
        }
        .premium-dropdown .dropdown-item:hover {
          background-color: #f9f9f9;
          color: var(--primary-color);
        }
        .premium-dropdown .dropdown-header {
          color: var(--primary-color);
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.75rem;
        }

        /* --- MOBILE --- */
        .mobile-split-container {
          display: flex; align-items: center; border-bottom: 1px solid #f0f0f0;
        }
        .mobile-text-link { flex-grow: 1; text-align: center; padding: 15px 0; color: #333; text-decoration: none; font-weight: 600; }
        .mobile-arrow-trigger { width: 50px; display: flex; align-items: center; justify-content: center; border-left: 1px solid #f9f9f9; }
        .mobile-dropdown-content { background: #f9f9f9; border-bottom: 1px solid #eee; }
        .mobile-sub-link { display: block; text-align: center; padding: 10px 0; color: #555; text-decoration: none; border-bottom: 1px solid #eee; }
        .brand-logo-mobile { font-family: var(--font-heading); font-size: 1.6rem; font-weight: 700; color: var(--secondary-color); text-decoration: none; }
        .hamburger-btn { font-size: 1.8rem; color: #333; }
        `}
      </style>

      <header className="site-header">
        {/* DESKTOP */}
        <div className="desktop-header d-none d-lg-block">
          {/* Top Bar */}
          <div className="top-bar">
            <Container>
              <Row className="align-items-center">
                <Col lg={3}>
                  <Link to="/" className="brand-logo">
                    <h1>TSJ</h1>
                  </Link>
                </Col>
                <Col lg={5}>
                  <div className="search-container">
                    <input
                      type="text"
                      placeholder="Search for Gold, Diamond..."
                      className="search-input"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && searchHandler(e)}
                    />
                    <button className="search-btn" onClick={searchHandler}>
                      <PiMagnifyingGlass />
                    </button>
                  </div>
                </Col>

                <Col lg={4}>
                  <div className="user-actions d-flex justify-content-end gap-4 align-items-center">
                    <Link to="/wishlist" className="action-icon">
                      <PiHeart className="nav-icon-svg" />
                      <span className="icon-label">Wishlist</span>
                    </Link>
                    <Link to="/cart" className="action-icon position-relative">
                      <PiShoppingBag className="nav-icon-svg" />
                      <span className="icon-label">Cart</span>
                      {cartItems.length > 0 && (
                        <span
                          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                          style={{ fontSize: "0.6rem" }}
                        >
                          {cartItems.reduce((a, c) => a + c.qty, 0)}
                        </span>
                      )}
                    </Link>

                    {/* --- USER / ADMIN DROPDOWN --- */}
                    {userInfo ? (
                      <NavDropdown
                        title={userInfo.name}
                        id="username"
                        className="premium-dropdown"
                      >
                        <NavDropdown.Item as={Link} to="/profile">
                          Profile
                        </NavDropdown.Item>

                        {/* ADMIN LINKS (Only visible if isAdmin is true) */}
                        {userInfo.isAdmin && (
                          <>
                            <NavDropdown.Divider />
                            <NavDropdown.Header>Admin Panel</NavDropdown.Header>
                            <NavDropdown.Item as={Link} to="/admin/productlist">
                              Manage Products
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/admin/userlist">
                              Manage Users
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/admin/orderlist">
                              Manage Orders
                            </NavDropdown.Item>
                            <NavDropdown.Item
                              as={Link}
                              to="/admin/appointmentlist"
                            >
                              Appointments
                            </NavDropdown.Item>
                            <NavDropdown.Divider />
                          </>
                        )}

                        <NavDropdown.Item onClick={logoutHandler}>
                          Logout
                        </NavDropdown.Item>
                      </NavDropdown>
                    ) : (
                      <Link to="/login" className="action-icon">
                        <PiUser className="nav-icon-svg" />
                        <span className="icon-label">Account</span>
                      </Link>
                    )}
                  </div>
                </Col>
              </Row>
            </Container>
          </div>

          {/* Bottom Bar (Navigation) */}
          <div className="bottom-bar">
            <Container style={{ height: "100%" }}>
              <ul className="nav-links">
                {/* --- MEGA MENU: ALL JEWELRY --- */}
                <li className="nav-item-container">
                  <Link to="/jewelry" className="nav-link-custom">
                    All Jewelry <PiCaretDown />
                  </Link>
                  <div className="mega-menu-card">
                    {/* Column 1: Categories */}
                    <div className="mega-sidebar">
                      <h6 className="mega-detail-header">Shop By Category</h6>
                      {Object.keys(megaMenuData).map((category) => (
                        <div
                          key={category}
                          className={`category-item ${
                            activeCategory === category ? "active" : ""
                          }`}
                          onMouseEnter={() => setActiveCategory(category)}
                        >
                          {category}
                          {activeCategory === category && <PiCaretRight />}
                        </div>
                      ))}
                    </div>

                    {/* Columns 2-4: Details */}
                    <div className="mega-content">
                      <Row>
                        <Col xs={4}>
                          <h6 className="mega-detail-header">Shop By Style</h6>
                          {megaMenuData[activeCategory].styles.map(
                            (style, idx) => (
                              <Link
                                key={idx}
                                to={`/shop/${style}`}
                                className="mega-link"
                              >
                                {style}
                              </Link>
                            )
                          )}
                        </Col>

                        <Col xs={4}>
                          <h6 className="mega-detail-header">Shop By Metal</h6>
                          {megaMenuData[activeCategory].metals.map(
                            (metal, idx) => (
                              <Link
                                key={idx}
                                to={`/shop/${metal}`}
                                className="mega-link"
                              >
                                {metal}
                              </Link>
                            )
                          )}

                          <h6 className="mega-detail-header mt-4">
                            Shop By Price
                          </h6>
                          {megaMenuData[activeCategory].price.map(
                            (price, idx) => (
                              <Link
                                key={idx}
                                to={`/shop/price/${idx}`}
                                className="mega-link"
                              >
                                {price}
                              </Link>
                            )
                          )}
                        </Col>

                        <Col xs={4}>
                          <img
                            src={megaMenuData[activeCategory].image}
                            alt={activeCategory}
                            className="mega-img"
                          />
                          <Button
                            variant="dark"
                            size="sm"
                            className="w-100 mt-3"
                            as={Link}
                            to={`/category/${activeCategory}`}
                          >
                            View All {activeCategory}
                          </Button>
                        </Col>
                      </Row>
                    </div>
                  </div>
                </li>

                <li>
                  <Link to="/about" className="nav-link-custom">
                    About Us
                  </Link>
                </li>

                {/* Service Dropdown */}
                <li className="nav-item-container">
                  <Link to="/services" className="nav-link-custom">
                    Services <PiCaretDown />
                  </Link>
                  <div className="simple-dropdown">
                    {corporateServices.map((s, i) => (
                      <Link key={i} to={s.path} className="dropdown-item-link">
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </li>

                <li>
                  <Link to="/collections" className="nav-link-custom">
                    Collections
                  </Link>
                </li>
                <li>
                  <Link to="/appointment" className="btn-pill">
                    Book Appointment
                  </Link>
                </li>
              </ul>
            </Container>
          </div>
        </div>

        {/* MOBILE HEADER */}
        <div className="mobile-header d-lg-none py-3">
          <Container>
            <div className="d-flex justify-content-between align-items-center">
              <Link to="/" className="brand-logo-mobile">
                TSJ
              </Link>
              <div className="d-flex align-items-center gap-3">
                <Link to="/wishlist" className="action-icon">
                  <PiHeart size={24} />
                </Link>
                <Link to="/cart" className="action-icon">
                  <div className="position-relative">
                    <PiShoppingBag size={24} />
                    {cartItems.length > 0 && (
                      <span className="cart-badge" style={{ top: "-8px" }}>
                        {cartItems.reduce((a, c) => a + c.qty, 0)}
                      </span>
                    )}
                  </div>
                </Link>
                <Button
                  variant="link"
                  className="hamburger-btn"
                  onClick={handleShow}
                >
                  <PiList />
                </Button>
              </div>
            </div>
          </Container>
        </div>

        {/* MOBILE DRAWER */}
        <Offcanvas show={showMobileMenu} onHide={handleClose} placement="end">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title className="brand-logo-mobile">TSJ</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className="p-0">
            <div className="p-3">
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search..."
                  className="search-input"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && searchHandler(e)}
                />
                <PiMagnifyingGlass
                  size={20}
                  color="#888"
                  onClick={searchHandler}
                />
              </div>
            </div>

            {/* Mobile Menu Links */}
            <ul className="list-unstyled">
              <li className="mobile-split-container">
                <Link to="/" className="mobile-text-link" onClick={handleClose}>
                  Home
                </Link>
              </li>

              <li>
                <div className="mobile-split-container">
                  <div style={{ width: "50px" }}></div>
                  <Link
                    to="/jewelry"
                    className="mobile-text-link"
                    onClick={handleClose}
                  >
                    All Jewelry
                  </Link>
                  <div
                    className="mobile-arrow-trigger"
                    onClick={(e) => toggleMobileDropdown(e, "jewelry")}
                  >
                    <PiCaretDown />
                  </div>
                </div>
                {mobileDropdownOpen === "jewelry" && (
                  <div className="mobile-dropdown-content">
                    {Object.keys(megaMenuData).map((cat, i) => (
                      <Link
                        key={i}
                        to={`/category/${cat}`}
                        className="mobile-sub-link"
                        onClick={handleClose}
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                )}
              </li>

              {/* ADMIN LINKS FOR MOBILE */}
              {userInfo && userInfo.isAdmin && (
                <li>
                  <div className="mobile-split-container">
                    <div style={{ width: "50px" }}></div>
                    <span
                      className="mobile-text-link"
                      style={{ color: "var(--primary-color)" }}
                    >
                      Admin Panel
                    </span>
                    <div
                      className="mobile-arrow-trigger"
                      onClick={(e) => toggleMobileDropdown(e, "admin")}
                    >
                      <PiCaretDown />
                    </div>
                  </div>
                  {mobileDropdownOpen === "admin" && (
                    <div className="mobile-dropdown-content">
                      <Link
                        to="/admin/productlist"
                        className="mobile-sub-link"
                        onClick={handleClose}
                      >
                        Manage Products
                      </Link>
                      <Link
                        to="/admin/userlist"
                        className="mobile-sub-link"
                        onClick={handleClose}
                      >
                        Manage Users
                      </Link>
                      <Link
                        to="/admin/orderlist"
                        className="mobile-sub-link"
                        onClick={handleClose}
                      >
                        Manage Orders
                      </Link>
                    </div>
                  )}
                </li>
              )}

              {userInfo ? (
                <li className="mobile-split-container">
                  <Link
                    to="/profile"
                    className="mobile-text-link"
                    onClick={handleClose}
                  >
                    My Profile
                  </Link>
                </li>
              ) : (
                <li className="mobile-split-container">
                  <Link
                    to="/login"
                    className="mobile-text-link"
                    onClick={handleClose}
                  >
                    Login / Sign Up
                  </Link>
                </li>
              )}

              {userInfo && (
                <li className="mobile-split-container">
                  <span
                    className="mobile-text-link"
                    onClick={() => {
                      logoutHandler();
                      handleClose();
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    Logout
                  </span>
                </li>
              )}

              <li className="p-4">
                <Link
                  to="/appointment"
                  className="btn-pill w-100 text-center d-block"
                  onClick={handleClose}
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </Offcanvas.Body>
        </Offcanvas>
      </header>
    </>
  );
};

export default Navbar;
