import React, { useEffect } from "react";
import {
  Button,
  Row,
  Col,
  ListGroup,
  Image,
  Card,
  Container,
  Alert,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import CheckoutSteps from "../components/CheckoutSteps";
import { createOrder } from "../store/orderSlice";
import { clearCart } from "../store/cartSlice";

const PlaceOrderPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
  const orderCreate = useSelector((state) => state.orderCreate);
  const { order, success, error } = orderCreate;

  // --- Calculations ---
  // Helper to add decimals
  const addDecimals = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2);
  };

  const itemsPrice = addDecimals(
    cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  );

  // Shipping: Free if over ₹5000, else ₹500
  const shippingPrice = addDecimals(itemsPrice > 5000 ? 0 : 500);

  // Tax: 3% GST for Jewelry
  const taxPrice = addDecimals(Number((0.03 * itemsPrice).toFixed(2)));

  // Total
  const totalPrice = (
    Number(itemsPrice) +
    Number(shippingPrice) +
    Number(taxPrice)
  ).toFixed(2);

  // useEffect(() => {
  //   if (success) {
  //     // If order created successfully:
  //     // 1. Clear local cart
  //     dispatch(clearCart());
  //     // 2. Redirect to Payment (or Success page) - We will build this next
  //     // For now, let's just alert
  //     alert("Order Placed Successfully! (Redirecting to payment...)");
  //     // navigate(`/order/${order._id}`);
  //   }
  // }, [success, navigate, dispatch, order]);
  useEffect(() => {
    if (success) {
      // 1. Clear cart
      dispatch(clearCart());
      // 2. Redirect to the new Order Page
      navigate(`/order/${order._id}`); // <--- UNCOMMENT THIS LINE NOW
    }
  }, [success, navigate, dispatch, order]);

  // const placeOrderHandler = () => {
  //   dispatch(
  //     createOrder({
  //       orderItems: cart.cartItems,
  //       product_id: item._id,
  //       shippingAddress: cart.shippingAddress,
  //       paymentMethod: cart.paymentMethod,
  //       itemsPrice: itemsPrice,
  //       shippingPrice: shippingPrice,
  //       taxPrice: taxPrice,
  //       totalPrice: totalPrice,
  //     })
  //   );
  // };
  const placeOrderHandler = () => {
    dispatch(
      createOrder({
        // 1. We loop through cart items to format them
        orderItems: cart.cartItems.map((item) => ({
          product_id: item._id, // We use 'item' here because it is defined in the line above
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
        })),
        // 2. Add the rest of the order info
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: itemsPrice,
        shippingPrice: shippingPrice,
        taxPrice: taxPrice,
        totalPrice: totalPrice,
      })
    );
  };

  return (
    <Container className="py-5">
      <CheckoutSteps step1 step2 step3 step4 />

      <Row>
        <Col md={8}>
          <ListGroup variant="flush">
            {/* Shipping Info */}
            <ListGroup.Item>
              <h2>Shipping</h2>
              <p>
                <strong>Address: </strong>
                {cart.shippingAddress.address}, {cart.shippingAddress.city},{" "}
                {cart.shippingAddress.postalCode},{" "}
                {cart.shippingAddress.country}
              </p>
            </ListGroup.Item>

            {/* Payment Info */}
            <ListGroup.Item>
              <h2>Payment Method</h2>
              <strong>Method: </strong>
              {cart.paymentMethod}
            </ListGroup.Item>

            {/* Order Items */}
            <ListGroup.Item>
              <h2>Order Items</h2>
              {cart.cartItems.length === 0 ? (
                <Alert>Your cart is empty</Alert>
              ) : (
                <ListGroup variant="flush">
                  {cart.cartItems.map((item, index) => (
                    <ListGroup.Item key={index}>
                      <Row className="align-items-center">
                        <Col md={2}>
                          <Image
                            src={item.image}
                            alt={item.name}
                            fluid
                            rounded
                          />
                        </Col>
                        <Col>
                          <Link
                            to={`/product/${item._id}`}
                            style={{ textDecoration: "none", color: "#333" }}
                          >
                            {item.name}
                          </Link>
                        </Col>
                        <Col md={4}>
                          {item.qty} x ₹{item.price.toLocaleString("en-IN")} = ₹
                          {(item.qty * item.price).toLocaleString("en-IN")}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </ListGroup.Item>
          </ListGroup>
        </Col>

        {/* --- Order Summary Card --- */}
        <Col md={4}>
          <Card>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <h2>Order Summary</h2>
              </ListGroup.Item>

              <ListGroup.Item>
                <Row>
                  <Col>Items</Col>
                  <Col>₹{Number(itemsPrice).toLocaleString("en-IN")}</Col>
                </Row>
              </ListGroup.Item>

              <ListGroup.Item>
                <Row>
                  <Col>Shipping</Col>
                  <Col>₹{shippingPrice}</Col>
                </Row>
              </ListGroup.Item>

              <ListGroup.Item>
                <Row>
                  <Col>Tax (3% GST)</Col>
                  <Col>₹{taxPrice}</Col>
                </Row>
              </ListGroup.Item>

              <ListGroup.Item>
                <Row>
                  <Col>
                    <strong>Total</strong>
                  </Col>
                  <Col>
                    <strong>
                      ₹{Number(totalPrice).toLocaleString("en-IN")}
                    </strong>
                  </Col>
                </Row>
              </ListGroup.Item>

              {error && (
                <ListGroup.Item>
                  <Alert variant="danger">{error}</Alert>
                </ListGroup.Item>
              )}

              <ListGroup.Item>
                <Button
                  type="button"
                  className="w-100 btn-block"
                  disabled={cart.cartItems.length === 0}
                  onClick={placeOrderHandler}
                  style={{
                    backgroundColor: "var(--primary-color)",
                    border: "none",
                    padding: "15px",
                  }}
                >
                  Place Order
                </Button>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default PlaceOrderPage;
