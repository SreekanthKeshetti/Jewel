// import React from "react";
// import { Container, Row, Col, Button } from "react-bootstrap";
// import ProductCard from "./ProductCard";
// import { Link } from "react-router-dom";

// const FeaturedProducts = () => {
//   // Mock Data (In real app, this comes from an API)
//   const products = [
//     {
//       id: 1,
//       name: "Diamond Solitaire Ring",
//       category: "Rings",
//       price: 45000,
//       image:
//         "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop",
//       hoverImage:
//         "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop", // Usually a different angle
//     },
//     {
//       id: 2,
//       name: "Gold Temple Necklace",
//       category: "Necklaces",
//       price: 125000,
//       image:
//         "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT5cuAEIP8MYt-CTrYbJi6woSOrJE4vb0iWM0KH3VD1MVLd1tJrPbn0ncuc206e6l9xNiTg3JUS4S7KU1dKU7BJHKr_TCwTpXxZKCq2TU0",
//     },
//     {
//       id: 3,
//       name: "Ruby Drop Earrings",
//       category: "Earrings",
//       price: 32000,
//       image:
//         "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",
//     },
//     {
//       id: 4,
//       name: "Platinum Couple Bands",
//       category: "Rings",
//       price: 55000,
//       image:
//         "data:image/jpeg;base64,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",
//     },
//   ];

//   return (
//     <section className="featured-section py-5">
//       <Container>
//         {/* Header */}
//         <div className="d-flex justify-content-between align-items-end mb-5">
//           <div>
//             <h5
//               style={{
//                 color: "var(--primary-color)",
//                 letterSpacing: "2px",
//                 textTransform: "uppercase",
//                 fontSize: "0.9rem",
//               }}
//             >
//               New Arrivals
//             </h5>
//             <h2
//               style={{
//                 fontFamily: "var(--font-heading)",
//                 fontSize: "2.5rem",
//                 margin: 0,
//               }}
//             >
//               Trending Now
//             </h2>
//           </div>
//           <Link to="/jewelry">
//             <Button variant="outline-dark" className="rounded-0 px-4">
//               View All
//             </Button>
//           </Link>
//         </div>

//         {/* Product Grid */}
//         <Row>
//           {products.map((product) => (
//             <Col key={product.id} lg={3} md={6} sm={6} xs={12} className="mb-4">
//               <ProductCard product={product} />
//             </Col>
//           ))}
//         </Row>
//       </Container>
//     </section>
//   );
// };

// export default FeaturedProducts;
import React, { useEffect } from "react";
import { Container, Row, Col, Button, Spinner, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

// Redux Imports
import { useDispatch, useSelector } from "react-redux";
import { listProducts } from "../store/productSlice";

const FeaturedProducts = () => {
  const dispatch = useDispatch();

  // 1. Select data from store
  const productList = useSelector((state) => state.productList);
  const { loading, error, products } = productList;

  // 2. Fetch data when component loads
  useEffect(() => {
    dispatch(listProducts());
  }, [dispatch]);

  return (
    <section className="featured-section py-5">
      <Container>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-end mb-5">
          <div>
            <h5
              style={{
                color: "var(--primary-color)",
                letterSpacing: "2px",
                textTransform: "uppercase",
                fontSize: "0.9rem",
              }}
            >
              New Arrivals
            </h5>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "2.5rem",
                margin: 0,
              }}
            >
              Trending Now
            </h2>
          </div>
          {/* <Link to="/jewelry">
            <Button variant="outline-dark" className="rounded-0 px-4">
              View All
            </Button>
          </Link> */}
          <Link to="/jewelry">
            {" "}
            {/* <--- Points to the new page */}
            <Button variant="outline-dark" className="rounded-0 px-4">
              View All
            </Button>
          </Link>
        </div>

        {/* 3. Conditional Rendering based on API State */}
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" role="status" variant="warning" />
          </div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : (
          <Row>
            {/* Show only first 4 items for the Home Page */}
            {products.slice(0, 4).map((product) => (
              <Col
                key={product._id}
                lg={3}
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
      </Container>
    </section>
  );
};

export default FeaturedProducts;
