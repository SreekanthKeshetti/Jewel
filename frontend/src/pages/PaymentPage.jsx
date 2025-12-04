import React, { useState } from "react";
import { Form, Button, Col, Container, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { savePaymentMethod } from "../store/cartSlice";
import CheckoutSteps from "../components/CheckoutSteps";

const PaymentPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  if (!shippingAddress.address) {
    navigate("/shipping");
  }

  const [paymentMethod, setPaymentMethod] = useState("Razorpay");

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate("/placeorder");
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-md-center">
        <Col xs={12} md={6}>
          <CheckoutSteps step1 step2 step3 />

          <h2 className="mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Payment Method
          </h2>

          <Form onSubmit={submitHandler}>
            <Form.Group className="mb-4">
              <Form.Label as="legend" className="mb-3">
                Select Method
              </Form.Label>
              <Col>
                <Form.Check
                  type="radio"
                  label="Razorpay / UPI / Netbanking"
                  id="Razorpay"
                  name="paymentMethod"
                  value="Razorpay"
                  checked
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mb-2"
                />
                {/* Add more methods later if needed like PayPal */}
              </Col>
            </Form.Group>

            <Button
              type="submit"
              variant="primary"
              style={{
                backgroundColor: "var(--primary-color)",
                border: "none",
              }}
            >
              Continue
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default PaymentPage;
