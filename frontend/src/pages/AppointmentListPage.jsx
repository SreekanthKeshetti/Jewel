// import React, { useEffect } from "react";
// import { Table, Container, Spinner, Alert } from "react-bootstrap";
// import { useDispatch, useSelector } from "react-redux";
// import { listAppointments } from "../store/appointmentSlice";
// import { useNavigate } from "react-router-dom";

// const AppointmentListPage = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const userLogin = useSelector((state) => state.userLogin);
//   const { userInfo } = userLogin;

//   const appointmentState = useSelector((state) => state.appointment);
//   const { loading, error, appointments } = appointmentState;

//   useEffect(() => {
//     if (userInfo && userInfo.isAdmin) {
//       dispatch(listAppointments());
//     } else {
//       navigate("/login");
//     }
//   }, [dispatch, userInfo, navigate]);

//   return (
//     <Container className="py-5">
//       <h2 className="mb-4" style={{ fontFamily: "var(--font-heading)" }}>
//         Appointments
//       </h2>

//       {loading ? (
//         <Spinner animation="border" />
//       ) : error ? (
//         <Alert variant="danger">{error}</Alert>
//       ) : (
//         <Table striped bordered hover responsive className="table-sm">
//           <thead style={{ backgroundColor: "#f8f9fa" }}>
//             <tr>
//               <th>DATE</th>
//               <th>TIME</th>
//               <th>CUSTOMER</th>
//               <th>CONTACT</th>
//               <th>TYPE</th>
//               <th>STATUS</th>
//             </tr>
//           </thead>
//           <tbody>
//             {appointments.map((appt) => (
//               <tr key={appt._id}>
//                 <td>{appt.date}</td>
//                 <td>{appt.time}</td>
//                 <td>{appt.name}</td>
//                 <td>
//                   {appt.phone}
//                   <br />
//                   <small>{appt.email}</small>
//                 </td>
//                 <td>{appt.type}</td>
//                 <td>
//                   <span className="badge bg-warning text-dark">
//                     {appt.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </Table>
//       )}
//     </Container>
//   );
// };

// export default AppointmentListPage;
import React, { useEffect } from "react";
import { Table, Container, Spinner, Alert, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { listAppointments, updateAppointment } from "../store/appointmentSlice"; // Import update action
import { useNavigate } from "react-router-dom";

const AppointmentListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const appointmentState = useSelector((state) => state.appointment);
  const { loading, error, appointments } = appointmentState;

  useEffect(() => {
    if (userInfo && userInfo.isAdmin) {
      dispatch(listAppointments());
    } else {
      navigate("/login");
    }
  }, [dispatch, userInfo, navigate]);

  // Handler for changing status
  const statusHandler = (id, newStatus) => {
    if (window.confirm(`Mark this appointment as ${newStatus}?`)) {
      dispatch(updateAppointment({ id, status: newStatus }));
    }
  };

  const getStatusColor = (status) => {
    if (status === "Confirmed") return "success"; // Green
    if (status === "Completed") return "secondary"; // Grey
    return "warning"; // Yellow (Pending)
  };

  return (
    <Container className="py-5">
      <h2 className="mb-4" style={{ fontFamily: "var(--font-heading)" }}>
        Manage Appointments
      </h2>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : (
        <Table
          striped
          bordered
          hover
          responsive
          className="table-sm align-middle"
        >
          <thead style={{ backgroundColor: "#f8f9fa" }}>
            <tr>
              <th>DATE</th>
              <th>CUSTOMER</th>
              <th>TYPE</th>
              <th>MESSAGE</th>
              <th>STATUS</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt._id}>
                <td>
                  <strong>{appt.date}</strong>
                  <br />
                  <small>{appt.time}</small>
                </td>
                <td>
                  {appt.name}
                  <br />
                  <small className="text-muted">{appt.phone}</small>
                </td>
                <td>{appt.type}</td>
                <td style={{ maxWidth: "200px", fontSize: "0.9rem" }}>
                  {appt.message || "-"}
                </td>

                {/* Status Badge */}
                <td>
                  <span className={`badge bg-${getStatusColor(appt.status)}`}>
                    {appt.status}
                  </span>
                </td>

                {/* Status Action Dropdown */}
                <td>
                  <Form.Select
                    size="sm"
                    value={appt.status}
                    onChange={(e) => statusHandler(appt._id, e.target.value)}
                    disabled={appt.status === "Completed"} // Disable if already done
                    style={{ width: "130px" }}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirm</option>
                    <option value="Completed">Complete</option>
                  </Form.Select>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default AppointmentListPage;
