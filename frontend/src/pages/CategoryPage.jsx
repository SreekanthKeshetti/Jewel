import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { listProducts } from "../store/productSlice";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar"; // <--- Import

const CategoryPage = () => {
  const { categoryName } = useParams();
  const dispatch = useDispatch();

  // State to hold active filters
  const [filters, setFilters] = useState({
    category: categoryName,
    gender: "",
    minPrice: "",
    maxPrice: "",
  });

  const productList = useSelector((state) => state.productList);
  const { loading, error, products } = productList;

  // Whenever categoryName changes (URL), reset/update filters
  useEffect(() => {
    setFilters((prev) => ({ ...prev, category: categoryName }));
  }, [categoryName]);

  // Whenever filters change, fetch data
  useEffect(() => {
    dispatch(listProducts(filters));
  }, [dispatch, filters]);

  return (
    <div
      className="category-page"
      style={{ minHeight: "80vh", backgroundColor: "#fff" }}
    >
      {/* Header */}
      <div
        className="category-header py-4 mb-4"
        style={{ backgroundColor: "#FDF4F2" }}
      >
        <Container>
          <div className="text-muted mb-2" style={{ fontSize: "0.85rem" }}>
            <Link to="/" style={{ textDecoration: "none", color: "#888" }}>
              Home
            </Link>
            <span className="mx-2">/</span>
            <span style={{ color: "#D4AF37", fontWeight: "bold" }}>
              {categoryName}
            </span>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              color: "#832729",
              marginBottom: "5px",
            }}
          >
            {categoryName}
          </h1>
          <p className="text-muted mb-0">
            {products ? products.length : 0} Designs Found
          </p>
        </Container>
      </div>

      <Container>
        <Row>
          {/* --- LEFT SIDEBAR --- */}
          <Col lg={3} className="mb-4">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </Col>

          {/* --- RIGHT PRODUCT GRID --- */}
          <Col lg={9}>
            {loading ? (
              <div className="text-center py-5">
                <Spinner animation="border" />
              </div>
            ) : error ? (
              <Alert variant="danger">{error}</Alert>
            ) : products.length === 0 ? (
              <Alert variant="info">No products match your filters.</Alert>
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

export default CategoryPage;
