import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Form,
  Button,
  Container,
  Spinner,
  Alert,
  Row,
  Col,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  listProductDetails,
  updateProduct,
  resetProductState,
} from "../store/productSlice";
import { FaCheckCircle } from "react-icons/fa";

const ProductEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // State
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [gender, setGender] = useState("Women"); // <--- NEW STATE
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState("");

  const productList = useSelector((state) => state.productList);
  const { loading, error, product, successUpdate } = productList;

  // Handle Success Redirect
  useEffect(() => {
    if (successUpdate) {
      const timer = setTimeout(() => {
        dispatch(resetProductState());
        navigate("/admin/productlist");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [successUpdate, navigate, dispatch]);

  // Load Data
  useEffect(() => {
    if (successUpdate) return;

    if (!product || product._id !== id) {
      dispatch(listProductDetails(id));
    } else {
      setName(product.name || "");
      setPrice(product.price || 0);
      setImage(product.image || "");
      setBrand(product.brand || "");
      setCategory(product.category || "");
      setGender(product.gender || "Women"); // <--- LOAD GENDER
      setCountInStock(product.countInStock || 0);
      setDescription(product.description || "");
    }
  }, [dispatch, id, product, successUpdate]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(
      updateProduct({
        _id: id,
        name,
        price,
        image,
        brand,
        category,
        gender, // <--- SEND GENDER
        description,
        countInStock,
      })
    );
  };

  if (successUpdate) {
    return (
      <Container className="py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 text-center py-5 bg-white rounded shadow-sm">
            <FaCheckCircle size={80} color="#28a745" className="mb-4" />
            <h2 className="text-success mb-3">Product Updated!</h2>
            <p className="lead text-muted">Redirecting you to the list...</p>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Link to="/admin/productlist" className="btn btn-light my-3">
        &larr; Go Back
      </Link>

      <Row className="justify-content-center">
        <Col md={6}>
          <h2 className="mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Edit Product
          </h2>

          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" />
            </div>
          ) : error ? (
            <Alert variant="danger">{error}</Alert>
          ) : (
            <Form onSubmit={submitHandler}>
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="price">
                <Form.Label>Price (₹)</Form.Label>
                <Form.Control
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="image">
                <Form.Label>Image URL</Form.Label>
                <Form.Control
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="brand">
                <Form.Label>Brand</Form.Label>
                <Form.Control
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="countInStock">
                    <Form.Label>Stock</Form.Label>
                    <Form.Control
                      type="number"
                      value={countInStock}
                      onChange={(e) => setCountInStock(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="category">
                    <Form.Label>Category</Form.Label>
                    <Form.Control
                      type="text"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* --- NEW GENDER DROPDOWN --- */}
              <Form.Group className="mb-3" controlId="gender">
                <Form.Label>Gender</Form.Label>
                <Form.Select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="Women">Women</option>
                  <option value="Men">Men</option>
                  <option value="Unisex">Unisex</option>
                  <option value="Kids">Kids</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-4" controlId="description">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Form.Group>

              <Button
                type="submit"
                variant="primary"
                style={{
                  backgroundColor: "var(--primary-color)",
                  border: "none",
                  width: "100%",
                }}
              >
                Save Changes
              </Button>
            </Form>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default ProductEditPage;
