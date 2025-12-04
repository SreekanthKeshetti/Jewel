import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Table,
  Nav,
  Card,
  Spinner,
  Alert,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { updateUserProfile } from "../store/userSlice";
import { listMyOrders } from "../store/orderSlice";
import { FaUser, FaBoxOpen, FaTimes, FaCheckCircle } from "react-icons/fa";

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("details"); // 'details' or 'orders'

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(null);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux State
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const orderListMy = useSelector(
    (state) =>
      state.orderCreate.orderListMy || {
        orders: [],
        loading: false,
        error: null,
      }
  );
  const { loading: loadingOrders, error: errorOrders, orders } = orderListMy;

  useEffect(() => {
    if (!userInfo) {
      navigate("/login");
    } else {
      setName(userInfo.name);
      setEmail(userInfo.email);
      dispatch(listMyOrders());
    }
  }, [dispatch, navigate, userInfo]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
    } else {
      dispatch(updateUserProfile({ id: userInfo._id, name, email, password }));
      setUpdateSuccess(true);
      setTimeout(() => setUpdateSuccess(false), 3000);
    }
  };

  return (
    <div
      className="profile-page"
      style={{
        backgroundColor: "#FDF4F2",
        minHeight: "90vh",
        padding: "50px 0",
      }}
    >
      <Container>
        {/* --- Header Section --- */}
        <div className="mb-5">
          <h1 style={{ fontFamily: "var(--font-heading)", color: "#832729" }}>
            My Account
          </h1>
          <p className="text-muted">
            Manage your profile and view your orders.
          </p>
        </div>

        <Row>
          {/* --- LEFT SIDEBAR (Navigation) --- */}
          <Col md={3} className="mb-4">
            <Card className="border-0 shadow-sm">
              <Card.Body
                className="text-center py-4"
                style={{ backgroundColor: "#fff" }}
              >
                <div className="profile-avatar mb-3">
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      background: "#FFFBF7",
                      borderRadius: "50%",
                      margin: "0 auto",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid #D4AF37",
                    }}
                  >
                    <span style={{ fontSize: "2rem", color: "#D4AF37" }}>
                      {userInfo?.name?.charAt(0)}
                    </span>
                  </div>
                </div>
                <h5
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: "bold",
                  }}
                >
                  {userInfo?.name}
                </h5>
                <p className="text-muted small">{userInfo?.email}</p>
              </Card.Body>
              <div className="list-group list-group-flush">
                <button
                  className={`list-group-item list-group-item-action ${
                    activeTab === "details" ? "active-tab" : ""
                  }`}
                  onClick={() => setActiveTab("details")}
                  style={{
                    borderLeft:
                      activeTab === "details" ? "4px solid #D4AF37" : "none",
                    fontWeight: "500",
                  }}
                >
                  <FaUser className="me-2" /> Profile Details
                </button>
                <button
                  className={`list-group-item list-group-item-action ${
                    activeTab === "orders" ? "active-tab" : ""
                  }`}
                  onClick={() => setActiveTab("orders")}
                  style={{
                    borderLeft:
                      activeTab === "orders" ? "4px solid #D4AF37" : "none",
                    fontWeight: "500",
                  }}
                >
                  <FaBoxOpen className="me-2" /> My Orders
                </button>
              </div>
            </Card>
          </Col>

          {/* --- RIGHT CONTENT AREA --- */}
          <Col md={9}>
            <Card className="border-0 shadow-sm" style={{ minHeight: "400px" }}>
              <Card.Body className="p-4">
                {/* 1. PROFILE FORM */}
                {activeTab === "details" && (
                  <div className="fade-in">
                    <h4
                      className="mb-4"
                      style={{
                        fontFamily: "var(--font-heading)",
                        color: "#832729",
                      }}
                    >
                      Edit Profile
                    </h4>

                    {message && <Alert variant="danger">{message}</Alert>}
                    {updateSuccess && (
                      <Alert variant="success">
                        <FaCheckCircle /> Profile Updated Successfully
                      </Alert>
                    )}

                    <Form onSubmit={submitHandler}>
                      <Form.Group className="mb-3" controlId="name">
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="email">
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="password">
                        <Form.Label>
                          New Password (leave blank to keep current)
                        </Form.Label>
                        <Form.Control
                          type="password"
                          placeholder="New Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </Form.Group>

                      <Form.Group className="mb-4" controlId="confirmPassword">
                        <Form.Label>Confirm New Password</Form.Label>
                        <Form.Control
                          type="password"
                          placeholder="Confirm Password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                      </Form.Group>

                      <Button
                        type="submit"
                        style={{
                          backgroundColor: "#832729",
                          border: "none",
                          padding: "10px 30px",
                        }}
                      >
                        Update Profile
                      </Button>
                    </Form>
                  </div>
                )}

                {/* 2. ORDER HISTORY */}
                {activeTab === "orders" && (
                  <div className="fade-in">
                    <h4
                      className="mb-4"
                      style={{
                        fontFamily: "var(--font-heading)",
                        color: "#832729",
                      }}
                    >
                      Order History
                    </h4>

                    {loadingOrders ? (
                      <div className="text-center">
                        <Spinner animation="border" />
                      </div>
                    ) : errorOrders ? (
                      <Alert variant="danger">{errorOrders}</Alert>
                    ) : orders && orders.length === 0 ? (
                      <Alert variant="info">
                        You haven't placed any orders yet.
                      </Alert>
                    ) : (
                      <Table responsive hover className="align-middle">
                        <thead style={{ backgroundColor: "#FFFBF7" }}>
                          <tr>
                            <th>ORDER ID</th>
                            <th>DATE</th>
                            <th>TOTAL</th>
                            <th>PAID</th>
                            <th>DETAILS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.map((order) => (
                            <tr key={order._id}>
                              <td style={{ fontWeight: "bold" }}>
                                #{order._id.substring(0, 8)}...
                              </td>
                              <td>{order.createdAt.substring(0, 10)}</td>
                              <td>
                                ₹{order.totalPrice.toLocaleString("en-IN")}
                              </td>
                              <td>
                                {order.isPaid ? (
                                  <span className="badge bg-success">Paid</span>
                                ) : (
                                  <span className="badge bg-danger">
                                    Unpaid
                                  </span>
                                )}
                              </td>
                              <td>
                                <Link to={`/order/${order._id}`}>
                                  <Button variant="outline-dark" size="sm">
                                    View
                                  </Button>
                                </Link>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    )}
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Internal Styles for this page */}
      <style>{`
        .active-tab {
          background-color: #FFFBF7 !important;
          color: #D4AF37 !important;
        }
        .list-group-item {
          border: none;
          padding: 15px 20px;
          cursor: pointer;
          transition: 0.3s;
        }
        .list-group-item:hover {
          background-color: #f9f9f9;
        }
        .fade-in {
          animation: fadeIn 0.5s ease-in;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default ProfilePage;
