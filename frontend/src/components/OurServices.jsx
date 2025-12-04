// import React from "react";
// import { Container, Row, Col } from "react-bootstrap";
// // Importing icons relevant to jewelry services
// import {
//   FaHammer,
//   FaRecycle,
//   FaGem,
//   FaSearchDollar,
//   FaSprayCan,
//   FaBalanceScale,
// } from "react-icons/fa";

// const OurServices = () => {
//   const services = [
//     {
//       id: 1,
//       icon: <FaSprayCan />,
//       title: "Polishing & Steaming",
//       description:
//         "Restore the lost shine of your precious jewelry with our professional cleaning services.",
//     },
//     {
//       id: 2,
//       icon: <FaGem />, // Represents Design/Creation
//       title: "Jewellery Redesigning",
//       description:
//         "Transform your old heritage pieces into modern masterpieces with our designers.",
//     },
//     {
//       id: 3,
//       icon: <FaHammer />, // Represents Repair
//       title: "Jewellery Repair",
//       description:
//         "Expert repair services to fix broken clasps, loose stones, or bent frames.",
//     },
//     {
//       id: 4,
//       icon: <FaRecycle />,
//       title: "Old Gold Exchange",
//       description:
//         "Exchange your old gold for new designs at the best market rates with 0% deduction.",
//     },
//     {
//       id: 5,
//       icon: <FaSearchDollar />, // Valuation
//       title: "Jewellery Valuation",
//       description:
//         "Get certified valuation of your ornaments for insurance or personal knowledge.",
//     },
//     {
//       id: 6,
//       icon: <FaBalanceScale />, // Purity
//       title: "Purity Checking",
//       description:
//         "Verify the purity of your gold with our advanced Karatmeter technology.",
//     },
//   ];

//   return (
//     <>
//       <section className="services-section">
//         <Container>
//           {/* Header - PMJ Style is clean and centered */}
//           <div className="text-center mb-5">
//             <h5 className="service-subtitle">TSJ Care</h5>
//             <h2 className="service-title">Our Exclusive Services</h2>
//             <div className="title-divider-gold"></div>
//           </div>

//           {/* 3 Columns x 2 Rows Grid */}
//           <Row className="g-4 justify-content-center">
//             {services.map((service) => (
//               <Col lg={4} md={6} sm={12} key={service.id}>
//                 <div className="service-card">
//                   <div className="icon-box">{service.icon}</div>
//                   <div className="service-content">
//                     <h4 className="service-name">{service.title}</h4>
//                     <p className="service-desc">{service.description}</p>
//                   </div>
//                 </div>
//               </Col>
//             ))}
//           </Row>
//         </Container>
//       </section>
//       <style>
//         {`
//       .services-section {
//   padding: 90px 0;
//   background-color: #fff;
// }

// /* --- Typography --- */
// .service-subtitle {
//   color: var(--primary-color); /* Gold */
//   font-family: var(--font-body);
//   font-size: 0.85rem;
//   letter-spacing: 2.5px;
//   text-transform: uppercase;
//   margin-bottom: 12px;
//   font-weight: 700;
// }

// .service-title {
//   font-family: var(--font-heading);
//   font-size: 2.8rem;
//   color: var(--secondary-color);
//   margin-bottom: 20px;
// }

// .title-divider-gold {
//   width: 50px;
//   height: 2px;
//   background-color: var(--primary-color);
//   margin: 0 auto 50px;
// }

// /* --- Service Card (PMJ Style) --- */
// .service-card {
//   background-color: #fff;
//   border: 1px solid #e5e5e5; /* Very subtle grey border */
//   padding: 40px 30px;
//   text-align: center;
//   transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
//   height: 100%;
//   border-radius: 4px; /* Minimal rounded corners */
//   position: relative;
//   z-index: 1;
// }

// /* Hover Effect: PMJ often uses a slight lift or color change */
// .service-card:hover {
//   border-color: var(--primary-color); /* Gold Border */
//   background-color: #FFFBF2; /* Very light Cream/Gold tint */
//   transform: translateY(-5px);
//   box-shadow: 0 10px 25px rgba(0,0,0,0.08);
// }

// /* --- Icons --- */
// .icon-box {
//   font-size: 2.5rem;
//   color: var(--primary-color);
//   margin-bottom: 25px;
//   transition: transform 0.4s ease;
// }

// /* Icon bounces slightly on hover */
// .service-card:hover .icon-box {
//   transform: scale(1.1);
// }

// /* --- Text Content --- */
// .service-name {
//   font-family: var(--font-heading);
//   font-size: 1.35rem;
//   font-weight: 600;
//   color: var(--secondary-color);
//   margin-bottom: 15px;
//   transition: color 0.3s ease;
// }

// .service-card:hover .service-name {
//   color: #000; /* Darker black on hover */
// }

// .service-desc {
//   font-family: var(--font-body);
//   font-size: 0.95rem;
//   color: #666; /* Muted text */
//   line-height: 1.6;
//   margin-bottom: 0;
// }

// /* --- Responsive Adjustments --- */
// @media (max-width: 992px) {
//   .service-card { padding: 30px 20px; }
//   .service-title { font-size: 2.2rem; }
// }

// @media (max-width: 768px) {
//   .services-section { padding: 60px 0; }
//   .service-title { font-size: 1.8rem; }
// }
//       `}
//       </style>
//     </>
//   );
// };

// export default OurServices;
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaHammer,
  FaRecycle,
  FaGem,
  FaSearchDollar,
  FaSprayCan,
  FaBalanceScale,
} from "react-icons/fa";

const OurServices = () => {
  const services = [
    { id: 1, icon: <FaSprayCan />, title: "Polishing" },
    { id: 2, icon: <FaGem />, title: "Redesigning" },
    { id: 3, icon: <FaHammer />, title: "Repairing" },
    { id: 4, icon: <FaRecycle />, title: "Exchange" },
    { id: 5, icon: <FaSearchDollar />, title: "Valuation" },
    { id: 6, icon: <FaBalanceScale />, title: "Purity Check" },
  ];

  return (
    <>
      <section className="services-strip">
        <Container fluid>
          {/* --- Section Heading --- */}
          <div className="section-header text-center mb-5">
            <h5 className="service-subtitle">TSJ Care</h5>
            <h2 className="service-title">Our Exclusive Services</h2>
            <div className="title-divider-gold"></div>
          </div>

          {/* --- Icons Row --- */}
          <Row className="justify-content-center align-items-center text-center">
            {services.map((service) => (
              <Col
                lg={2}
                md={4}
                xs={4}
                key={service.id}
                className="service-col"
              >
                <div className="service-item">
                  <div className="service-icon">{service.icon}</div>
                  <h6 className="service-item-title">{service.title}</h6>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <style>
        {`
      .services-strip {
  padding: 80px 0; /* Increased padding slightly to accommodate title */
  background-color: #fff;
}

/* --- Heading Styles --- */
.service-subtitle {
  color: var(--primary-color);
  font-family: var(--font-body);
  font-size: 0.85rem;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  margin-bottom: 10px;
  font-weight: 700;
}

.service-title {
  font-family: var(--font-heading);
  font-size: 2.5rem;
  color: var(--secondary-color);
  margin-bottom: 15px;
}

.title-divider-gold {
  width: 60px;
  height: 3px;
  background-color: var(--primary-color);
  margin: 0 auto; /* Centers the divider */
}

/* --- The Item Container --- */
.service-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 10px;
  transition: transform 0.3s ease;
}

.service-item:hover {
  transform: translateY(-5px);
}

/* --- Icon Styling --- */
.service-icon {
  font-size: 2.5rem;
  color: var(--primary-color);
  margin-bottom: 20px;
  transition: color 0.3s ease;
}

.service-item:hover .service-icon {
  color: #bfa030;
}

/* --- Item Title (The text below icon) --- */
.service-item-title {
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--secondary-color);
  margin: 0;
}

/* --- Mobile Adjustments --- */
@media (max-width: 768px) {
  .services-strip {
    padding: 50px 0;
  }
  
  .service-title {
    font-size: 1.8rem;
  }

  .service-col {
    margin-bottom: 30px; /* Space between rows on mobile */
  }

  .service-icon {
    font-size: 2rem;
    margin-bottom: 10px;
  }

  .service-item-title {
    font-size: 0.75rem;
  }
}
      `}
      </style>
    </>
  );
};

export default OurServices;
