// import React, { useEffect } from "react";
// import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
// import { useDispatch, useSelector } from "react-redux";
// import { listProducts } from "../store/productSlice";
// import ProductCard from "../components/ProductCard"; // Adjust path if needed

// const ShopPage = () => {
//   const dispatch = useDispatch();

//   // 1. Get Data from Redux
//   const productList = useSelector((state) => state.productList);
//   const { loading, error, products } = productList;

//   // 2. Fetch All Products when page loads
//   useEffect(() => {
//     dispatch(listProducts());
//   }, [dispatch]);

//   return (
//     <Container className="py-5" style={{ minHeight: "80vh" }}>
//       {/* Page Header */}
//       <div className="text-center mb-5">
//         <h5
//           style={{
//             color: "var(--primary-color)",
//             letterSpacing: "2px",
//             textTransform: "uppercase",
//           }}
//         >
//           Our Collection
//         </h5>
//         <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "2.5rem" }}>
//           All Jewelry
//         </h1>
//         <div
//           style={{
//             width: "60px",
//             height: "3px",
//             background: "var(--primary-color)",
//             margin: "15px auto",
//           }}
//         ></div>
//       </div>

//       {/* Content */}
//       {loading ? (
//         <div className="text-center py-5">
//           <Spinner
//             animation="border"
//             style={{ width: "3rem", height: "3rem" }}
//           />
//         </div>
//       ) : error ? (
//         <Alert variant="danger">{error}</Alert>
//       ) : (
//         <Row>
//           {/* 3. Map through ALL products (No .slice here!) */}
//           {products.map((product) => (
//             <Col
//               key={product._id}
//               lg={3}
//               md={4}
//               sm={6}
//               xs={12}
//               className="mb-4"
//             >
//               <ProductCard product={product} />
//             </Col>
//           ))}
//         </Row>
//       )}
//     </Container>
//   );
// };

// export default ShopPage;
import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { listProducts } from "../store/productSlice";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar"; // Import the new sidebar
import { useParams } from "react-router-dom"; // <--- Import useParams

const ShopPage = () => {
  const dispatch = useDispatch();
  const { keyword } = useParams(); // <--- Get keyword from URL

  // State for Filters (Start with empty)
  const [filters, setFilters] = useState({
    category: "", // Empty means "All Categories"
    gender: "",
    minPrice: "",
    maxPrice: "",
    keyword: "", // <--- Add keyword to local filter state
  });

  const productList = useSelector((state) => state.productList);
  const { loading, error, products } = productList;

  // 1. Update filters when URL Keyword changes
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      keyword: keyword || "", // If keyword exists in URL, set it. Else empty.
    }));
  }, [keyword]);
  // 2.Fetch products whenever filters change
  useEffect(() => {
    dispatch(listProducts(filters));
  }, [dispatch, filters]);

  return (
    <div
      className="shop-page"
      style={{ minHeight: "80vh", backgroundColor: "#fff" }}
    >
      {/* Header */}
      <div className="text-center py-5 bg-light mb-5">
        <h5
          style={{
            color: "var(--primary-color)",
            letterSpacing: "2px",
            textTransform: "uppercase",
            fontSize: "0.9rem",
          }}
        >
          {keyword ? "Search Results" : "Our Complete Collection"}
        </h5>
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "2.5rem",
            color: "var(--secondary-color)",
          }}
        >
          {keyword ? `"${keyword}"` : "All Jewelry"}
        </h1>
        <p className="text-muted mt-2">
          {products ? products.length : 0} Designs found
        </p>
      </div>

      <Container>
        <Row>
          {/* Sidebar */}
          <Col lg={3} className="mb-5">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </Col>

          {/* Product Grid */}
          <Col lg={9}>
            {loading ? (
              <div className="text-center py-5">
                <Spinner
                  animation="border"
                  style={{ width: "3rem", height: "3rem" }}
                />
              </div>
            ) : error ? (
              <Alert variant="danger">{error}</Alert>
            ) : products.length === 0 ? (
              <div className="text-center py-5">
                <h4>No products found for "{keyword}".</h4>
                <p className="text-muted">
                  Try checking your spelling or clear filters.
                </p>
              </div>
            ) : (
              <Row>
                {products.map((product) => (
                  <Col
                    key={product._id}
                    lg={4}
                    md={6}
                    sm={6}
                    xs={12}
                    className="mb-4"
                  >
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ShopPage;
