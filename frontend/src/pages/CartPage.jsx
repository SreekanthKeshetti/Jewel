import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Row,
  Col,
  ListGroup,
  Image,
  Form,
  Button,
  Card,
  Container,
  Alert,
} from "react-bootstrap";
import { FaTrash } from "react-icons/fa";
import { addToCart, removeFromCart } from "../store/cartSlice";

const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const checkoutHandler = () => {
    // If logged in -> go to shipping, else -> go to login
    navigate("/login?redirect=/shipping");
  };

  return (
    <div
      style={{
        padding: "50px 0",
        minHeight: "80vh",
        backgroundColor: "#f9f9f9",
      }}
    >
      <Container>
        <h1 className="mb-4" style={{ fontFamily: "var(--font-heading)" }}>
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <Alert variant="info">
            Your cart is empty <Link to="/">Go Back</Link>
          </Alert>
        ) : (
          <Row>
            {/* --- Cart Items List --- */}
            <Col md={8}>
              <ListGroup variant="flush">
                {cartItems.map((item) => (
                  <ListGroup.Item
                    key={item._id}
                    style={{
                      padding: "20px",
                      border: "1px solid #eee",
                      marginBottom: "10px",
                    }}
                  >
                    <Row className="align-items-center">
                      {/* Image */}
                      <Col md={2}>
                        <Image src={item.image} alt={item.name} fluid rounded />
                      </Col>

                      {/* Name */}
                      <Col md={3}>
                        <Link
                          to={`/product/${item._id}`}
                          style={{
                            textDecoration: "none",
                            color: "#333",
                            fontWeight: "bold",
                          }}
                        >
                          {item.name}
                        </Link>
                      </Col>

                      {/* Price */}
                      <Col md={2}>₹{item.price.toLocaleString("en-IN")}</Col>

                      {/* Quantity Selector */}
                      <Col md={2}>
                        <Form.Select
                          value={item.qty}
                          onChange={(e) =>
                            dispatch(
                              addToCart({
                                ...item,
                                qty: Number(e.target.value),
                              })
                            )
                          }
                        >
                          {[...Array(item.countInStock).keys()].map((x) => (
                            <option key={x + 1} value={x + 1}>
                              {x + 1}
                            </option>
                          ))}
                        </Form.Select>
                      </Col>

                      {/* Delete Button */}
                      <Col md={2}>
                        <Button
                          type="button"
                          variant="light"
                          onClick={() => dispatch(removeFromCart(item._id))}
                        >
                          <FaTrash color="red" />
                        </Button>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Col>

            {/* --- Checkout Summary --- */}
            <Col md={4}>
              <Card className="shadow-sm border-0">
                <Card.Body>
                  <ListGroup variant="flush">
                    <ListGroup.Item>
                      <h3>
                        Subtotal (
                        {cartItems.reduce((acc, item) => acc + item.qty, 0)})
                        items
                      </h3>
                      <h4
                        style={{
                          color: "var(--primary-color)",
                          fontWeight: "bold",
                        }}
                      >
                        ₹
                        {cartItems
                          .reduce((acc, item) => acc + item.qty * item.price, 0)
                          .toLocaleString("en-IN")}
                      </h4>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <Button
                        type="button"
                        className="w-100 btn-dark"
                        disabled={cartItems.length === 0}
                        onClick={checkoutHandler}
                        style={{
                          padding: "15px",
                          textTransform: "uppercase",
                          borderRadius: "0",
                        }}
                      >
                        Proceed To Checkout
                      </Button>
                    </ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
};

export default CartPage;
