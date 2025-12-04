// import React, { useState } from "react";
// import { Container, Row, Col, Offcanvas, Button } from "react-bootstrap";
// import { Link } from "react-router-dom";
// // Importing Icons
// import {
//   FaSearch,
//   FaHeart,
//   FaShoppingBag,
//   FaUser,
//   FaBars,
//   FaGem,
//   FaInfoCircle,
//   FaConciergeBell,
//   FaCalendarCheck,
// } from "react-icons/fa";
// import { IoLocationSharp } from "react-icons/io5"; // For Store location

// const Navbar = () => {
//   const [showMobileMenu, setShowMobileMenu] = useState(false);

//   const handleClose = () => setShowMobileMenu(false);
//   const handleShow = () => setShowMobileMenu(true);

//   return (
//     <>
//       <header className="site-header">
//         {/* ==============================
//           DESKTOP VERSION (Visible on Large Screens lg+)
//           ============================== */}
//         <div className="desktop-header d-none d-lg-block">
//           {/* ROW 1: Logo, Search, User Actions */}
//           <div className="top-bar py-3">
//             <Container>
//               <Row className="align-items-center">
//                 {/* 1. Brand / Logo Area */}
//                 <Col lg={3} className="d-flex align-items-center">
//                   <Link to="/" className="brand-logo">
//                     <h1>LuxeGems</h1>
//                   </Link>
//                 </Col>

//                 {/* 2. Search Bar (Middle) */}
//                 <Col lg={6}>
//                   <div className="search-container">
//                     <input
//                       type="text"
//                       placeholder="Search for Gold, Diamond, Polki..."
//                       className="search-input"
//                     />
//                     <button className="search-btn">
//                       <FaSearch />
//                     </button>
//                   </div>
//                 </Col>

//                 {/* 3. Icons (Right) */}
//                 <Col lg={3}>
//                   <div className="user-actions d-flex justify-content-end gap-4">
//                     <Link to="/wishlist" className="action-icon">
//                       <FaHeart />
//                       <span className="icon-label">Wishlist</span>
//                     </Link>
//                     <Link to="/cart" className="action-icon">
//                       <FaShoppingBag />
//                       <span className="icon-label">Cart</span>
//                     </Link>
//                     <Link to="/account" className="action-icon">
//                       <FaUser />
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
//                   <Link to="/jewelry">
//                     <FaGem className="me-2" /> All Jewelry
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/about">
//                     <FaInfoCircle className="me-2" /> About Us
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/services">
//                     <FaConciergeBell className="me-2" /> Services
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/appointment" className="highlight-link">
//                     <FaCalendarCheck className="me-2" /> Book Appointment
//                   </Link>
//                 </li>
//               </ul>
//             </Container>
//           </div>
//         </div>

//         {/* ==============================
//           MOBILE / TABLET VERSION (Visible on md and smaller)
//           ============================== */}
//         <div className="mobile-header d-lg-none py-3">
//           <Container>
//             <div className="d-flex justify-content-between align-items-center">
//               {/* Logo */}
//               <Link to="/" className="brand-logo-mobile">
//                 LuxeGems
//               </Link>

//               {/* Right Icons & Hamberger */}
//               <div className="d-flex align-items-center gap-3">
//                 <Link to="/wishlist" className="mobile-icon">
//                   <FaHeart />
//                 </Link>
//                 <Link to="/cart" className="mobile-icon">
//                   <FaShoppingBag />
//                 </Link>
//                 <Link to="/account" className="mobile-icon">
//                   <FaUser />
//                 </Link>

//                 <Button
//                   variant="link"
//                   className="hamburger-btn"
//                   onClick={handleShow}
//                 >
//                   <FaBars />
//                 </Button>
//               </div>
//             </div>
//           </Container>
//         </div>

//         {/* Mobile Drawer (Offcanvas) */}
//         <Offcanvas
//           show={showMobileMenu}
//           onHide={handleClose}
//           placement="end"
//           className="mobile-menu-drawer"
//         >
//           <Offcanvas.Header closeButton>
//             <Offcanvas.Title className="brand-logo-mobile">
//               LuxeGems
//             </Offcanvas.Title>
//           </Offcanvas.Header>
//           <Offcanvas.Body>
//             {/* Mobile Search */}
//             <div className="search-container mb-4">
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 className="search-input"
//               />
//               <button className="search-btn">
//                 <FaSearch />
//               </button>
//             </div>

//             {/* Mobile Links */}
//             <ul className="mobile-nav-links">
//               <li>
//                 <Link to="/jewelry" onClick={handleClose}>
//                   <FaGem className="me-3 icon-gold" /> All Jewelry
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/about" onClick={handleClose}>
//                   <FaInfoCircle className="me-3 icon-gold" /> About Us
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" onClick={handleClose}>
//                   <FaConciergeBell className="me-3 icon-gold" /> Services
//                 </Link>
//               </li>
//               <li className="mt-3">
//                 <Link
//                   to="/appointment"
//                   className="btn btn-primary w-100 text-white"
//                   onClick={handleClose}
//                 >
//                   <FaCalendarCheck className="me-2" /> Book Appointment
//                 </Link>
//               </li>
//             </ul>
//           </Offcanvas.Body>
//         </Offcanvas>
//       </header>
//       <style>
//         {`
//         .site-header {
//   background-color: #fff;
//   box-shadow: 0 2px 10px rgba(0,0,0,0.05);
//   position: sticky;
//   top: 0;
//   z-index: 1000;
// }

// /* --- Brand Logo --- */
// .brand-logo h1 {
//   margin: 0;
//   font-family: var(--font-heading);
//   font-size: 1rem;
//   color: var(--secondary-color);
//   letter-spacing: 1px;
// }

// .brand-logo-mobile {
//   font-family: var(--font-heading);
//   font-size: 1rem;
//   font-weight: 700;
//   color: var(--secondary-color);
//   text-decoration: none;
// }

// /* Store Locator Text */
// .store-locator {
//   font-size: 0.8rem;
//   color: #666;
//   display: flex;
//   align-items: center;
//   gap: 5px;
//   cursor: pointer;
// }

// .icon-gold {
//   color: var(--primary-color);
// }

// /* --- Search Bar (Used in Desktop & Mobile) --- */
// .search-container {
//   display: flex;
//   align-items: center;
//   background-color: #f5f5f5;
//   border-radius: 30px; /* Pill shape */
//   padding: 5px 10px;
//   border: 1px solid transparent;
//   transition: all 0.3s ease;
//   width: 100%;
// }

// .search-container:focus-within {
//   border-color: var(--primary-color);
//   background-color: #fff;
//   box-shadow: 0 0 5px rgba(212, 175, 55, 0.2);
// }

// .search-input {
//   border: none;
//   background: transparent;
//   flex-grow: 1;
//   padding: 8px;
//   outline: none;
//   font-family: var(--font-body);
//   font-size: 0.95rem;
// }

// .search-btn {
//   background: none;
//   border: none;
//   color: #888;
//   cursor: pointer;
//   font-size: 1.1rem;
//   transition: color 0.3s;
// }

// .search-btn:hover {
//   color: var(--primary-color);
// }

// /* --- Desktop User Actions (Top Right) --- */
// .action-icon {
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   color: var(--secondary-color);
//   font-size: 1.5rem;
//   text-decoration: none;
//   transition: color 0.3s;
// }

// .action-icon:hover {
//   color: var(--primary-color);
// }

// .icon-label {
//   font-size: 0.5rem;
//   margin-top: 4px;
//   // font-weight: 400;
//   text-transform: uppercase;
//   font-family:"nunito_sansregular" !important;
// }

// /* --- Bottom Bar (Navigation) --- */
// .bottom-bar {
//   border-top: 1px solid var(--border-color);
//   background-color: #fff;
//   padding: 12px 0;
// }

// .nav-links {
//   margin: 0;
//   padding: 0;
// }

// .nav-links li a {
//   color: var(--text-dark);
//   font-size: 0.72rem;
//   font-weight: 500;
//   text-transform: uppercase;
//   letter-spacing: 0.5px;
//   display: flex;
//   align-items: center;
//   transition: color 0.3s;
// }

// .nav-links li a:hover {
//   color: var(--primary-color);
// }

// /* Highlight "Book Appointment" */
// .highlight-link {
//   color: var(--primary-color) !important;
//   font-weight: 700 !important;
// }

// /* --- Mobile Header Styling --- */
// .mobile-icon {
//   color: var(--secondary-color);
//   font-size: 1.3rem;
//   margin-left: 5px;
// }

// .hamburger-btn {
//   color: var(--secondary-color);
//   font-size: 1.5rem;
//   padding: 0;
//   margin-left: 10px;
// }

// /* --- Mobile Drawer (Offcanvas) --- */
// .mobile-menu-drawer {
//   font-family: var(--font-body);
// }

// .mobile-nav-links {
//   list-style: none;
//   padding: 0;
// }

// .mobile-nav-links li {
//   border-bottom: 1px solid #f0f0f0;
// }

// .mobile-nav-links li a {
//   display: block;
//   padding: 15px 0;
//   color: var(--text-dark);
//   font-size: 1.1rem;
//   text-decoration: none;
//   display: flex;
//   align-items: center;
// }

// /* Book Appointment Button inside Mobile */
// .btn-primary {
//   background-color: var(--primary-color);
//   border-color: var(--primary-color);
//   color: #fff;
//   font-weight: 600;
// }

// .btn-primary:hover {
//   background-color: #b8962e; /* Darker gold */
//   border-color: #b8962e;
// }

//       `}
//       </style>
//     </>
//   );
// };

// export default Navbar;
