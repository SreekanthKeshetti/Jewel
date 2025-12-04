import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Form,
  Button,
  Row,
  Col,
  Container,
  Spinner,
  Alert,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/userSlice";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect to home (or where they were going) if logged in
  const redirect = location.search ? location.search.split("=")[1] : "/";

  const userLogin = useSelector((state) => state.userLogin);
  const { loading, error, userInfo } = userLogin;

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, userInfo, redirect]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <div
      className="login-page-wrapper"
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        backgroundColor: "#FFFBF7",
      }}
    >
      <Container>
        <Row className="justify-content-md-center">
          <Col xs={12} md={6} lg={5}>
            <div className="login-card p-5 shadow-sm bg-white rounded">
              <div className="text-center mb-4">
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--secondary-color)",
                  }}
                >
                  Welcome Back
                </h2>
                <p className="text-muted">Sign in to your LuxeGems account</p>
              </div>

              {error && <Alert variant="danger">{error}</Alert>}
              {loading && (
                <div className="text-center mb-3">
                  <Spinner animation="border" variant="warning" />
                </div>
              )}

              <Form onSubmit={submitHandler}>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ borderRadius: "0", padding: "12px" }}
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="password">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ borderRadius: "0", padding: "12px" }}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-100 mb-3"
                  style={{
                    backgroundColor: "var(--primary-color)",
                    border: "none",
                    padding: "12px",
                    borderRadius: "0",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                  }}
                >
                  Sign In
                </Button>
              </Form>

              <Row className="py-3">
                <Col className="text-center">
                  New Customer?{" "}
                  <Link
                    to={
                      redirect ? `/register?redirect=${redirect}` : "/register"
                    }
                    style={{
                      color: "var(--primary-color)",
                      fontWeight: "bold",
                    }}
                  >
                    Register Here
                  </Link>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginPage;
