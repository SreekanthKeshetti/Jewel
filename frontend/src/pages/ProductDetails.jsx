// import React, { useEffect, useState } from "react";
// import {
//   Container,
//   Row,
//   Col,
//   Button,
//   Image,
//   ListGroup,
//   Form,
//   Spinner,
//   Alert,
// } from "react-bootstrap";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { listProductDetails } from "../store/productSlice";
// import { addToCart } from "../store/cartSlice";
// import { FaTruck, FaShieldAlt, FaUndo, FaStar } from "react-icons/fa";

// const ProductDetails = () => {
//   const { id } = useParams(); // Get ID from URL
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [qty, setQty] = useState(1); // Local state for quantity

//   // Get data from Redux
//   const productData = useSelector((state) => state.productList);
//   const { loading, error, product } = productData;

//   useEffect(() => {
//     dispatch(listProductDetails(id));
//   }, [dispatch, id]);
//   // --- THE NEW HANDLER ---
//   const addToCartHandler = () => {
//     // Dispatch action to Redux Store
//     dispatch(addToCart({ ...product, qty }));
//     // Redirect user to Cart Page
//     navigate("/cart");
//   };
//   // const addToCartHandler = () => {
//   //   // We will implement Cart logic next
//   //   alert(`Added ${qty} item(s) to cart!`);
//   // };

//   return (
//     <div
//       className="product-details-page"
//       style={{
//         paddingTop: "50px",
//         paddingBottom: "100px",
//         backgroundColor: "#fff",
//       }}
//     >
//       <Container>
//         <Link to="/" className="btn btn-outline-dark mb-4 rounded-0">
//           &larr; Back to Collections
//         </Link>

//         {loading ? (
//           <div className="text-center py-5">
//             <Spinner animation="border" />
//           </div>
//         ) : error ? (
//           <Alert variant="danger">{error}</Alert>
//         ) : (
//           <Row>
//             {/* --- Left Column: Images --- */}
//             <Col md={6}>
//               <div style={{ border: "1px solid #eee", padding: "10px" }}>
//                 <Image
//                   src={product.image}
//                   alt={product.name}
//                   fluid
//                   style={{ width: "100%" }}
//                 />
//               </div>
//             </Col>

//             {/* --- Right Column: Info --- */}
//             <Col md={6} className="ps-md-5 mt-4 mt-md-0">
//               <div className="product-info">
//                 <h5
//                   style={{
//                     color: "#888",
//                     textTransform: "uppercase",
//                     letterSpacing: "2px",
//                     fontSize: "0.9rem",
//                   }}
//                 >
//                   {product.category}
//                 </h5>
//                 <h1
//                   style={{
//                     fontFamily: "var(--font-heading)",
//                     fontSize: "2.5rem",
//                     marginBottom: "15px",
//                   }}
//                 >
//                   {product.name}
//                 </h1>

//                 {/* Rating */}
//                 <div className="mb-3 text-warning">
//                   {[...Array(5)].map((_, i) => (
//                     <FaStar
//                       key={i}
//                       color={i < product.rating ? "#D4AF37" : "#e4e5e9"}
//                     />
//                   ))}
//                   <span
//                     className="text-muted ms-2"
//                     style={{ fontSize: "0.9rem" }}
//                   >
//                     ({product.numReviews} reviews)
//                   </span>
//                 </div>

//                 <h3
//                   className="mb-4"
//                   style={{ fontWeight: "700", color: "#000" }}
//                 >
//                   ₹{product.price?.toLocaleString("en-IN")}
//                 </h3>

//                 <p
//                   style={{
//                     lineHeight: "1.8",
//                     color: "#555",
//                     marginBottom: "30px",
//                   }}
//                 >
//                   {product.description}
//                 </p>

//                 {/* Stock & Quantity */}
//                 {product.countInStock > 0 ? (
//                   <div className="d-flex align-items-center mb-4">
//                     <span className="me-3 fw-bold">Quantity:</span>
//                     <Form.Select
//                       value={qty}
//                       onChange={(e) => setQty(Number(e.target.value))}
//                       style={{ width: "100px", cursor: "pointer" }}
//                     >
//                       {[...Array(product.countInStock).keys()].map((x) => (
//                         <option key={x + 1} value={x + 1}>
//                           {x + 1}
//                         </option>
//                       ))}
//                     </Form.Select>
//                   </div>
//                 ) : (
//                   <Alert variant="danger">Out of Stock</Alert>
//                 )}

//                 {/* Buttons */}
//                 <div className="d-grid gap-2">
//                   <Button
//                     onClick={addToCartHandler}
//                     disabled={product.countInStock === 0}
//                     style={{
//                       backgroundColor: "var(--primary-color)",
//                       border: "none",
//                       padding: "15px",
//                       textTransform: "uppercase",
//                       fontWeight: "bold",
//                       letterSpacing: "1px",
//                     }}
//                   >
//                     Add to Cart
//                   </Button>
//                 </div>

//                 {/* Trust Badges */}
//                 <Row
//                   className="mt-5 text-center text-muted"
//                   style={{ fontSize: "0.85rem" }}
//                 >
//                   <Col xs={4}>
//                     <FaTruck size={24} className="mb-2" />
//                     <p>Free Insured Shipping</p>
//                   </Col>
//                   <Col xs={4}>
//                     <FaShieldAlt size={24} className="mb-2" />
//                     <p>100% Certified</p>
//                   </Col>
//                   <Col xs={4}>
//                     <FaUndo size={24} className="mb-2" />
//                     <p>15 Day Returns</p>
//                   </Col>
//                 </Row>
//               </div>
//             </Col>
//           </Row>
//         )}
//       </Container>
//     </div>
//   );
// };

// export default ProductDetails;
import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Image,
  ListGroup,
  Form,
  Spinner,
  Alert,
} from "react-bootstrap";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

// Icons
import { FaTruck, FaShieldAlt, FaUndo, FaStar } from "react-icons/fa";

// Redux Actions
import {
  listProductDetails,
  createReview,
  resetProductState,
} from "../store/productSlice";
import { addToCart } from "../store/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // --- Local State ---
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  // --- Redux State ---
  const productList = useSelector((state) => state.productList);
  const { loading, error, product, successReview, errorReview } = productList;

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  // --- useEffect: Fetch Data & Handle Review Success ---
  useEffect(() => {
    if (successReview) {
      alert("Review Submitted Successfully!");
      setRating(5);
      setComment("");
      dispatch(resetProductState()); // Reset success flag
    }

    // Always fetch latest product details (to see new reviews or updated stock)
    dispatch(listProductDetails(id));
  }, [dispatch, id, successReview]);

  // --- Handlers ---

  const addToCartHandler = () => {
    // Add product to cart with selected quantity
    dispatch(addToCart({ ...product, qty }));
    navigate("/cart");
  };

  const submitReviewHandler = (e) => {
    e.preventDefault();
    dispatch(
      createReview({
        productId: id,
        review: { rating, comment },
      })
    );
  };

  return (
    <div
      className="product-details-page"
      style={{
        paddingTop: "50px",
        paddingBottom: "100px",
        backgroundColor: "#fff",
      }}
    >
      <Container>
        {/* Back Button */}
        <Link to="/jewelry" className="btn btn-outline-dark mb-4 rounded-0">
          &larr; Back to Collections
        </Link>

        {loading ? (
          <div className="text-center py-5">
            <Spinner
              animation="border"
              style={{ width: "3rem", height: "3rem" }}
            />
          </div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : (
          <>
            {/* =========================================
                TOP SECTION: PRODUCT INFO
               ========================================= */}
            <Row>
              {/* --- Left Column: Image --- */}
              <Col md={6}>
                <div
                  style={{
                    border: "1px solid #eee",
                    padding: "10px",
                    borderRadius: "4px",
                  }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fluid
                    style={{ width: "100%", objectFit: "cover" }}
                  />
                </div>
              </Col>

              {/* --- Right Column: Details --- */}
              <Col md={6} className="ps-md-5 mt-4 mt-md-0">
                <div className="product-info">
                  {/* Category & Name */}
                  <h5
                    style={{
                      color: "#888",
                      textTransform: "uppercase",
                      letterSpacing: "2px",
                      fontSize: "0.9rem",
                    }}
                  >
                    {product.category}
                  </h5>
                  <h1
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "2.5rem",
                      marginBottom: "15px",
                    }}
                  >
                    {product.name}
                  </h1>

                  {/* Rating Stars */}
                  <div className="mb-3 text-warning d-flex align-items-center">
                    <span
                      style={{
                        fontWeight: "bold",
                        color: "#333",
                        marginRight: "10px",
                      }}
                    >
                      {product.rating}
                    </span>
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        color={i < product.rating ? "#D4AF37" : "#e4e5e9"}
                      />
                    ))}
                    <span
                      className="text-muted ms-2"
                      style={{ fontSize: "0.9rem" }}
                    >
                      ({product.numReviews} reviews)
                    </span>
                  </div>

                  {/* Price */}
                  <h3
                    className="mb-4"
                    style={{ fontWeight: "700", color: "#000" }}
                  >
                    ₹{product.price?.toLocaleString("en-IN")}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      lineHeight: "1.8",
                      color: "#555",
                      marginBottom: "30px",
                    }}
                  >
                    {product.description}
                  </p>

                  {/* Stock & Quantity Selector */}
                  {product.countInStock > 0 ? (
                    <div className="d-flex align-items-center mb-4">
                      <span className="me-3 fw-bold">Quantity:</span>
                      <Form.Select
                        value={qty}
                        onChange={(e) => setQty(Number(e.target.value))}
                        style={{ width: "100px", cursor: "pointer" }}
                      >
                        {[...Array(product.countInStock).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>
                            {x + 1}
                          </option>
                        ))}
                      </Form.Select>
                    </div>
                  ) : (
                    <Alert variant="danger">Out of Stock</Alert>
                  )}

                  {/* Add to Cart Button */}
                  <div className="d-grid gap-2">
                    <Button
                      onClick={addToCartHandler}
                      disabled={product.countInStock === 0}
                      style={{
                        backgroundColor: "var(--primary-color)",
                        border: "none",
                        padding: "15px",
                        textTransform: "uppercase",
                        fontWeight: "bold",
                        letterSpacing: "1px",
                        borderRadius: "0",
                      }}
                    >
                      {product.countInStock === 0
                        ? "Out of Stock"
                        : "Add to Cart"}
                    </Button>
                  </div>

                  {/* Trust Badges */}
                  <Row
                    className="mt-5 text-center text-muted"
                    style={{ fontSize: "0.85rem" }}
                  >
                    <Col xs={4}>
                      <FaTruck
                        size={24}
                        className="mb-2"
                        style={{ color: "#D4AF37" }}
                      />
                      <p>Free Insured Shipping</p>
                    </Col>
                    <Col xs={4}>
                      <FaShieldAlt
                        size={24}
                        className="mb-2"
                        style={{ color: "#D4AF37" }}
                      />
                      <p>100% Certified</p>
                    </Col>
                    <Col xs={4}>
                      <FaUndo
                        size={24}
                        className="mb-2"
                        style={{ color: "#D4AF37" }}
                      />
                      <p>15 Day Returns</p>
                    </Col>
                  </Row>
                </div>
              </Col>
            </Row>

            {/* =========================================
                BOTTOM SECTION: REVIEWS
               ========================================= */}
            <Row className="mt-5 pt-5 border-top">
              {/* Reviews List */}
              <Col md={6}>
                <h3
                  className="mb-4"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Reviews
                </h3>

                {product.reviews.length === 0 && (
                  <Alert variant="info">No Reviews Yet</Alert>
                )}

                <ListGroup variant="flush">
                  {product.reviews.map((review) => (
                    <ListGroup.Item
                      key={review._id}
                      className="bg-light mb-3 rounded border-0 p-3"
                    >
                      <div className="d-flex justify-content-between">
                        <strong>{review.name}</strong>
                        <div className="text-warning">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              color={i < review.rating ? "#D4AF37" : "#e4e5e9"}
                              size={14}
                            />
                          ))}
                        </div>
                      </div>
                      <small className="text-muted">
                        {review.createdAt.substring(0, 10)}
                      </small>
                      <p className="mt-2 mb-0">{review.comment}</p>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Col>

              {/* Write Review Form */}
              <Col md={6}>
                <h3
                  className="mb-4"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Write a Review
                </h3>

                {errorReview && <Alert variant="danger">{errorReview}</Alert>}

                {userInfo ? (
                  <Form onSubmit={submitReviewHandler}>
                    <Form.Group className="mb-3" controlId="rating">
                      <Form.Label>Rating</Form.Label>
                      <Form.Select
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                      >
                        <option value="1">1 - Poor</option>
                        <option value="2">2 - Fair</option>
                        <option value="3">3 - Good</option>
                        <option value="4">4 - Very Good</option>
                        <option value="5">5 - Excellent</option>
                      </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="comment">
                      <Form.Label>Comment</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows="3"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your thoughts on this product..."
                        required
                      ></Form.Control>
                    </Form.Group>

                    <Button
                      type="submit"
                      variant="dark"
                      className="rounded-0 px-4 py-2"
                    >
                      Submit Review
                    </Button>
                  </Form>
                ) : (
                  <Alert variant="warning">
                    Please{" "}
                    <Link to="/login" style={{ fontWeight: "bold" }}>
                      sign in
                    </Link>{" "}
                    to write a review.
                  </Alert>
                )}
              </Col>
            </Row>
          </>
        )}
      </Container>
    </div>
  );
};

export default ProductDetails;
