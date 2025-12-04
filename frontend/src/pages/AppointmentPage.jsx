import React, { useState, useEffect } from "react";
import {
  Container,
  Form,
  Button,
  Row,
  Col,
  Alert,
  Spinner,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { createAppointment, resetAppointment } from "../store/appointmentSlice";
import { FaCheckCircle, FaCalendarCheck } from "react-icons/fa";

const AppointmentPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("In-Store Visit");
  const [message, setMessage] = useState("");

  const dispatch = useDispatch();
  const appointmentState = useSelector((state) => state.appointment);
  const { loading, error, success } = appointmentState;

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        dispatch(resetAppointment());
        // Optionally redirect home: navigate('/')
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [success, dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(
      createAppointment({ name, email, phone, date, time, type, message })
    );
  };

  if (success) {
    return (
      <Container
        className="py-5 text-center"
        style={{
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <FaCheckCircle size={80} color="#D4AF37" className="mb-4 mx-auto" />
        <h2 style={{ fontFamily: "var(--font-heading)" }}>
          Appointment Confirmed!
        </h2>
        <p className="lead text-muted">
          We have received your request. Our team will contact you shortly.
        </p>
        <Button
          variant="outline-dark"
          onClick={() => dispatch(resetAppointment())}
        >
          Book Another
        </Button>
      </Container>
    );
  }

  return (
    <div
      style={{
        backgroundColor: "#FFFBF7",
        minHeight: "90vh",
        padding: "60px 0",
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="bg-white p-5 shadow-sm rounded">
              <div className="text-center mb-4">
                <FaCalendarCheck size={40} color="#D4AF37" className="mb-3" />
                <h2
                  style={{ fontFamily: "var(--font-heading)", color: "#222" }}
                >
                  Book an Appointment
                </h2>
                <p className="text-muted">
                  Experience our exclusive collection with personalized
                  attention.
                </p>
              </div>

              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={submitHandler}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        type="text"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Preferred Date</Form.Label>
                      <Form.Control
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Preferred Time</Form.Label>
                      <Form.Control
                        type="time"
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Appointment Type</Form.Label>
                  <div className="d-flex gap-3">
                    <Form.Check
                      type="radio"
                      label="In-Store Visit"
                      name="type"
                      checked={type === "In-Store Visit"}
                      onChange={() => setType("In-Store Visit")}
                    />
                    <Form.Check
                      type="radio"
                      label="Video Consultation"
                      name="type"
                      checked={type === "Video Consultation"}
                      onChange={() => setType("Video Consultation")}
                    />
                  </div>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Message (Optional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Looking for anything specific?"
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100 p-3"
                  style={{
                    backgroundColor: "#D4AF37",
                    border: "none",
                    fontWeight: "bold",
                  }}
                  disabled={loading}
                >
                  {loading ? (
                    <Spinner animation="border" size="sm" />
                  ) : (
                    "Confirm Booking"
                  )}
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AppointmentPage;
