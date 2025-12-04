import React, { useEffect } from "react";
import { Table, Button, Container, Spinner, Alert } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { listOrders } from "../store/orderSlice";
import { FaTimes, FaCheck } from "react-icons/fa";

const OrderListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const orderCreate = useSelector((state) => state.orderCreate);
  // Ensure we are accessing the right part of the state
  const { orderList } = orderCreate || {};
  const { loading, error, orders } = orderList || {};

  useEffect(() => {
    if (userInfo && userInfo.isAdmin) {
      dispatch(listOrders());
    } else {
      navigate("/login");
    }
  }, [dispatch, navigate, userInfo]);

  return (
    <Container className="py-5">
      <h2 className="mb-4" style={{ fontFamily: "var(--font-heading)" }}>
        Manage Orders
      </h2>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : (
        <Table striped bordered hover responsive className="table-sm">
          <thead style={{ backgroundColor: "#f8f9fa" }}>
            <tr>
              <th>ID</th>
              <th>USER</th>
              <th>DATE</th>
              <th>TOTAL</th>
              <th>PAID</th>
              <th>DELIVERED</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {orders &&
              orders.map((order) => (
                <tr key={order._id}>
                  <td>{order._id}</td>
                  <td>{order.user && order.user.name}</td>
                  <td>{order.createdAt.substring(0, 10)}</td>
                  <td>₹{order.totalPrice.toLocaleString("en-IN")}</td>
                  <td className="text-center">
                    {order.isPaid ? (
                      <span className="text-success">
                        {/* {order.paidAt.substring(0, 10)} */}
                        {/* the above is the line beofre the ispaid edit in the mongoDB */}
                        {order.paidAt ? order.paidAt.substring(0, 10) : "Paid"}
                      </span>
                    ) : (
                      <FaTimes style={{ color: "red" }} />
                    )}
                  </td>
                  <td className="text-center">
                    {order.isDelivered ? (
                      <span className="text-success">
                        {/* {order.deliveredAt.substring(0, 10)} */}
                        {/* the above is the line beofre the ispaid edit in the mongoDB */}
                        {order.deliveredAt
                          ? order.deliveredAt.substring(0, 10)
                          : "Delivered"}
                      </span>
                    ) : (
                      <FaTimes style={{ color: "red" }} />
                    )}
                  </td>
                  <td>
                    <Link to={`/order/${order._id}`}>
                      <Button variant="dark" className="btn-sm">
                        Details
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default OrderListPage;
