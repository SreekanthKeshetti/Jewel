// import React, { useState, useEffect } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import {
//   Form,
//   Button,
//   Row,
//   Col,
//   Container,
//   Spinner,
//   Alert,
// } from "react-bootstrap";
// import { useDispatch, useSelector } from "react-redux";
// import { register } from "../store/userSlice";

// const RegisterPage = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [message, setMessage] = useState(null); // For password mismatch error

//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const redirect = location.search ? location.search.split("=")[1] : "/";

//   const userLogin = useSelector((state) => state.userLogin);
//   const { loading, error, userInfo } = userLogin;

//   useEffect(() => {
//     // If already logged in, go to home or redirect
//     if (userInfo) {
//       navigate(redirect);
//     }
//   }, [navigate, userInfo, redirect]);

//   const submitHandler = (e) => {
//     e.preventDefault();
//     // 1. Check if passwords match
//     if (password !== confirmPassword) {
//       setMessage("Passwords do not match");
//     } else {
//       // 2. Dispatch Register Action
//       dispatch(register({ name, email, password }));
//     }
//   };

//   return (
//     <div
//       className="register-page-wrapper"
//       style={{
//         minHeight: "80vh",
//         display: "flex",
//         alignItems: "center",
//         backgroundColor: "#FFFBF7",
//         padding: "50px 0",
//       }}
//     >
//       <Container>
//         <Row className="justify-content-md-center">
//           <Col xs={12} md={6} lg={5}>
//             <div className="login-card p-5 shadow-sm bg-white rounded">
//               <div className="text-center mb-4">
//                 <h2
//                   style={{
//                     fontFamily: "var(--font-heading)",
//                     color: "var(--secondary-color)",
//                   }}
//                 >
//                   Join LuxeGems
//                 </h2>
//                 <p className="text-muted">
//                   Create an account to track orders & wishlist
//                 </p>
//               </div>

//               {message && <Alert variant="danger">{message}</Alert>}
//               {error && <Alert variant="danger">{error}</Alert>}
//               {loading && (
//                 <div className="text-center mb-3">
//                   <Spinner animation="border" variant="warning" />
//                 </div>
//               )}

//               <Form onSubmit={submitHandler}>
//                 {/* Name Field */}
//                 <Form.Group className="mb-3" controlId="name">
//                   <Form.Label>Full Name</Form.Label>
//                   <Form.Control
//                     type="text"
//                     placeholder="Enter full name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     required
//                     style={{ borderRadius: "0", padding: "12px" }}
//                   />
//                 </Form.Group>

//                 {/* Email Field */}
//                 <Form.Group className="mb-3" controlId="email">
//                   <Form.Label>Email Address</Form.Label>
//                   <Form.Control
//                     type="email"
//                     placeholder="Enter email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                     style={{ borderRadius: "0", padding: "12px" }}
//                   />
//                 </Form.Group>

//                 {/* Password Field */}
//                 <Form.Group className="mb-3" controlId="password">
//                   <Form.Label>Password</Form.Label>
//                   <Form.Control
//                     type="password"
//                     placeholder="Enter password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                     style={{ borderRadius: "0", padding: "12px" }}
//                   />
//                 </Form.Group>

//                 {/* Confirm Password Field */}
//                 <Form.Group className="mb-4" controlId="confirmPassword">
//                   <Form.Label>Confirm Password</Form.Label>
//                   <Form.Control
//                     type="password"
//                     placeholder="Confirm password"
//                     value={confirmPassword}
//                     onChange={(e) => setConfirmPassword(e.target.value)}
//                     required
//                     style={{ borderRadius: "0", padding: "12px" }}
//                   />
//                 </Form.Group>

//                 <Button
//                   type="submit"
//                   variant="primary"
//                   className="w-100 mb-3"
//                   style={{
//                     backgroundColor: "var(--primary-color)",
//                     border: "none",
//                     padding: "12px",
//                     borderRadius: "0",
//                     fontWeight: "bold",
//                     textTransform: "uppercase",
//                   }}
//                 >
//                   Register
//                 </Button>
//               </Form>

//               <Row className="py-3">
//                 <Col className="text-center">
//                   Have an Account?{" "}
//                   <Link
//                     to={redirect ? `/login?redirect=${redirect}` : "/login"}
//                     style={{
//                       color: "var(--primary-color)",
//                       fontWeight: "bold",
//                     }}
//                   >
//                     Login Here
//                   </Link>
//                 </Col>
//               </Row>
//             </div>
//           </Col>
//         </Row>
//       </Container>
//     </div>
//   );
// };

// export default RegisterPage;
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
import { register } from "../store/userSlice";
// 1. Import Eye Icons
import { FaEye, FaEyeSlash } from "react-icons/fa";

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(null);

  // 2. Add State for Visibility Toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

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
    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
    } else {
      dispatch(register({ name, email, password }));
    }
  };

  return (
    <div
      className="register-page-wrapper"
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        backgroundColor: "#FFFBF7",
        padding: "50px 0",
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
                  Join LuxeGems
                </h2>
                <p className="text-muted">
                  Create an account to track orders & wishlist
                </p>
              </div>

              {message && <Alert variant="danger">{message}</Alert>}
              {error && <Alert variant="danger">{error}</Alert>}
              {loading && (
                <div className="text-center mb-3">
                  <Spinner animation="border" variant="warning" />
                </div>
              )}

              <Form onSubmit={submitHandler}>
                {/* Name Field */}
                <Form.Group className="mb-3" controlId="name">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{ borderRadius: "0", padding: "12px" }}
                  />
                </Form.Group>

                {/* Email Field */}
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

                {/* Password Field with Eye Icon */}
                <Form.Group className="mb-3" controlId="password">
                  <Form.Label>Password</Form.Label>
                  <div style={{ position: "relative" }}>
                    <Form.Control
                      // 3. Toggle type between text and password
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      style={{
                        borderRadius: "0",
                        padding: "12px",
                        paddingRight: "40px",
                      }} // Add paddingRight so text doesn't hit icon
                    />
                    {/* 4. The Clickable Eye Icon */}
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute",
                        right: "15px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        cursor: "pointer",
                        color: "#888",
                        zIndex: 10,
                      }}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>
                </Form.Group>

                {/* Confirm Password Field with Eye Icon */}
                <Form.Group className="mb-4" controlId="confirmPassword">
                  <Form.Label>Confirm Password</Form.Label>
                  <div style={{ position: "relative" }}>
                    <Form.Control
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      style={{
                        borderRadius: "0",
                        padding: "12px",
                        paddingRight: "40px",
                      }}
                    />
                    <span
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      style={{
                        position: "absolute",
                        right: "15px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        cursor: "pointer",
                        color: "#888",
                        zIndex: 10,
                      }}
                    >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>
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
                  Register
                </Button>
              </Form>

              <Row className="py-3">
                <Col className="text-center">
                  Have an Account?{" "}
                  <Link
                    to={redirect ? `/login?redirect=${redirect}` : "/login"}
                    style={{
                      color: "var(--primary-color)",
                      fontWeight: "bold",
                    }}
                  >
                    Login Here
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

export default RegisterPage;
