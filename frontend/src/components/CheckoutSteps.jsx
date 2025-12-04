import React from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  return (
    <Nav className="justify-content-center mb-4 checkout-steps">
      <Nav.Item>
        {step1 ? (
          <Link to="/login" className="nav-link active-step">
            Sign In
          </Link>
        ) : (
          <Nav.Link disabled>Sign In</Nav.Link>
        )}
      </Nav.Item>

      <Nav.Item>
        {step2 ? (
          <Link to="/shipping" className="nav-link active-step">
            Shipping
          </Link>
        ) : (
          <Nav.Link disabled>Shipping</Nav.Link>
        )}
      </Nav.Item>

      <Nav.Item>
        {step3 ? (
          <Link to="/payment" className="nav-link active-step">
            Payment
          </Link>
        ) : (
          <Nav.Link disabled>Payment</Nav.Link>
        )}
      </Nav.Item>

      <Nav.Item>
        {step4 ? (
          <Link to="/placeorder" className="nav-link active-step">
            Place Order
          </Link>
        ) : (
          <Nav.Link disabled>Place Order</Nav.Link>
        )}
      </Nav.Item>

      <style>{`
        .checkout-steps .nav-link {
          color: #ccc;
          font-weight: 600;
        }
        .checkout-steps .active-step {
          color: var(--primary-color) !important;
          border-bottom: 2px solid var(--primary-color);
        }
      `}</style>
    </Nav>
  );
};

export default CheckoutSteps;
