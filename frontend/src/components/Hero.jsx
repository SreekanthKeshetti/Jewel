import React from "react";
import { Carousel, Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa"; // Icon for the button

const Hero = () => {
  const heroSlides = [
    {
      id: 1,
      // High-res Jewellery Image
      // image:
      //   "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop",
      image:
        "https://www.kalyanjewellers.net/blog/wp-content/uploads/2024/08/Blog-Banner_The-timeless-grace-of-temple-jewellery.jpg",
      title: "Royal Heritage",
      subtitle: "Experience the timeless elegance of Polki & Diamond.",
      btnText: "Explore Collection",
      link: "/jewelry/heritage",
    },
    {
      id: 2,
      // Gold Texture Image
      // image:
      //   "https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?q=80&w=2070&auto=format&fit=crop",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUrhQHPMfMx7YU0LXjgNK-MPwJMA82xZmKfg&s",
      title: "The Golden Era",
      subtitle: "Crafted with precision, worn with pride.",
      btnText: "Shop Gold",
      link: "/jewelry/gold",
    },
    {
      id: 3,
      // Diamond Ring Image
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop",
      title: "Forever Yours",
      subtitle: "Solitaires that speak a language of love.",
      btnText: "View Solitaires",
      link: "/jewelry/solitaires",
    },
  ];

  return (
    <>
      <section className="hero-section">
        <Carousel
          fade
          interval={2500}
          controls={false}
          indicators={true}
          pause={false}
        >
          {heroSlides.map((slide) => (
            <Carousel.Item key={slide.id} className="hero-slide">
              {/* Background Image */}
              <div className="hero-image-wrapper">
                <img className="hero-img" src={slide.image} alt={slide.title} />
                {/* Gradient Overlay: Darker on left, lighter on right */}
                <div className="hero-overlay"></div>
              </div>

              {/* Custom Content Positioning */}
              <div className="hero-content-layer">
                <Container className="h-100">
                  <Row className="h-100 align-items-center">
                    <Col lg={7} md={9} className="text-content">
                      {/* Subtitle (Gold) */}
                      <h5 className="animate-fade-down">{slide.subtitle}</h5>

                      {/* Main Title (Big & White) */}
                      <h1 className="animate-fade-up">{slide.title}</h1>

                      {/* Button with Arrow */}
                      <div className="animate-fade-up delay-200">
                        <Link to={slide.link}>
                          <Button className="hero-btn">
                            {slide.btnText} <FaArrowRight className="ms-2" />
                          </Button>
                        </Link>
                      </div>
                    </Col>
                  </Row>
                </Container>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </section>
      <style>
        {`
      .hero-section {
  width: 100%;
  padding: 0;
  overflow: hidden;
}

.hero-image-wrapper {
  position: relative;
  width: 100%;
  height: 92vh; /* Significantly taller for the Premium feel */
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* --- Gradient Overlay (Left to Right) --- */
/* This mimics the PMJ style where text sits on a dark fade, image sits in light */
.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%);
  z-index: 1;
}

/* --- Content Layer --- */
/* We overlay this on top of the image to hold our Bootstrap Grid */
.hero-content-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2; /* Sit on top of overlay */
}

.text-content {
  color: #fff;
  padding-left: 15px; /* Matches Bootstrap container padding logic */
}

/* --- Typography --- */

/* Subtitle */
.text-content h5 {
  font-family: var(--font-body);
  font-size: 0.90rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--primary-color); /* Gold color */
  margin-bottom: 1.5rem;
  font-weight: 400;
}

/* Main Title */
.text-content h1 {
  font-family: var(--font-heading);
  font-size: 1.5rem; /* Massive, luxury size */
  font-weight: 500;
  color: #fff;
  line-height: 1.1;
  margin-bottom: 2.5rem;
  text-shadow: 2px 2px 20px rgba(0,0,0,0.5);
}

/* --- Button Styling (PMJ Style) --- */
.hero-btn {
  background-color: transparent;
  border: 1px solid #fff;
  color: #fff;
  padding: 10px 20px;
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-radius: 0;
  display: inline-flex;
  align-items: center;
  transition: all 0.4s ease;
}

.hero-btn:hover {
  background-color: #fff;
  color: #000;
  border-color: #fff;
  transform: translateX(5px); /* Slight movement on hover */
}

/* --- Animations --- */
.animate-fade-up {
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.animate-fade-down {
  opacity: 0;
  animation: fadeDown 1s ease-out forwards;
}

.delay-200 {
  animation-delay: 0.3s;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeDown {
  from { opacity: 0; transform: translateY(-40px); }
  to { opacity: 1; transform: translateY(0); }
}

/* --- Responsive Adjustments --- */

@media (max-width: 992px) {
  .hero-image-wrapper { height: 80vh; }
  .text-content h1 { font-size: 3.5rem; }
}

@media (max-width: 768px) {
  .hero-image-wrapper { height: 75vh; }

  .hero-overlay {
    /* On mobile, darken the whole thing slightly more as text might overlap image details */
    background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%);
  }

  .text-content {
    text-align: left; /* Keep left alignment even on mobile for consistency */
    padding-right: 20px;
  }

  .text-content h1 { font-size: 2.8rem; margin-bottom: 1.5rem; }
  .text-content h5 { font-size: 0.9rem; margin-bottom: 1rem; }

  .hero-btn {
    padding: 12px 30px;
    font-size: 0.9rem;
  }
}
      `}
      </style>
    </>
  );
};

export default Hero;

// Tanishq
// import React from "react";
// import { Carousel, Container, Row, Col, Button } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// const Hero = () => {
//   const heroSlides = [
//     {
//       id: 1,
//       image:
//         "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop",
//       title: "Royal Heritage",
//       subtitle: "Experience the timeless elegance of Polki & Diamond.",
//       btnText: "Explore Collection",
//       link: "/jewelry/heritage",
//     },
//     {
//       id: 2,
//       image:
//         "https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?q=80&w=2070&auto=format&fit=crop",
//       title: "The Golden Era",
//       subtitle: "Crafted with precision, worn with pride.",
//       btnText: "Shop Gold",
//       link: "/jewelry/gold",
//     },
//     {
//       id: 3,
//       image:
//         "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop",
//       title: "Forever Yours",
//       subtitle: "Solitaires that speak a language of love.",
//       btnText: "View Solitaires",
//       link: "/jewelry/solitaires",
//     },
//   ];

//   return (
//     <>
//       <section className="hero-section">
//         {/* Container adds the side gaps automatically */}
//         <Container fluid="lg">
//           <div className="hero-rounded-frame">
//             <Carousel
//               fade
//               interval={5000}
//               controls={true}
//               indicators={true}
//               prevIcon={
//                 <div className="custom-nav-btn prev-btn">
//                   <FaChevronLeft />
//                 </div>
//               }
//               nextIcon={
//                 <div className="custom-nav-btn next-btn">
//                   <FaChevronRight />
//                 </div>
//               }
//             >
//               {heroSlides.map((slide) => (
//                 <Carousel.Item key={slide.id} className="hero-slide">
//                   <div className="hero-image-wrapper">
//                     <img
//                       className="hero-img"
//                       src={slide.image}
//                       alt={slide.title}
//                     />
//                     <div className="hero-overlay"></div>
//                   </div>

//                   <div className="hero-content-layer">
//                     <div className="content-inner">
//                       <Row className="h-100 align-items-center">
//                         <Col lg={7} md={9} className="text-content">
//                           <h5 className="animate-fade-down">
//                             {slide.subtitle}
//                           </h5>
//                           <h1 className="animate-fade-up">{slide.title}</h1>
//                           <div className="animate-fade-up delay-200">
//                             <Link to={slide.link}>
//                               <Button className="hero-btn">
//                                 {slide.btnText}{" "}
//                                 <FaArrowRight className="ms-2" />
//                               </Button>
//                             </Link>
//                           </div>
//                         </Col>
//                       </Row>
//                     </div>
//                   </div>
//                 </Carousel.Item>
//               ))}
//             </Carousel>
//           </div>
//         </Container>
//       </section>
//       <style>
//         {`
//         .hero-section {
//   width: 100%;
//   /* Add top/bottom padding to create the gap from navbar and next section */
//   padding: 30px 0;
//   background-color: var(--background-light); /* Off-white background */
// }

// /* --- The Frame (Rounded & Floating) --- */
// .hero-rounded-frame {
//   border-radius: 24px; /* The Tanishq-style rounded corners */
//   overflow: hidden;    /* Ensures image doesn't bleed out of corners */
//   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1); /* Soft premium shadow */
//   position: relative;
//   background-color: #000; /* Fallback color */
// }

// /* --- Image & Height --- */
// .hero-image-wrapper {
//   position: relative;
//   width: 100%;
//   height: 80vh; /* Slightly reduced height to look nice floating */
// }

// .hero-img {
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   object-position: center;
//   transition: transform 6s ease; /* Subtle zoom effect */
// }

// /* Optional: Subtle Zoom on slide active (needs JS logic or just hover)
//    For now, we keep it simple or add a slow scale animation */
// .active .hero-img {
//   transform: scale(1.05);
// }

// /* --- Gradient Overlay --- */
// .hero-overlay {
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   /* Stronger gradient on left for text readability */
//   background: linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0) 100%);
//   z-index: 1;
// }

// /* --- Content Layer --- */
// .hero-content-layer {
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   z-index: 2;
//   padding-left: 60px; /* Extra padding from the rounded edge */
// }

// .content-inner {
//   height: 100%;
//   display: flex;
//   align-items: center;
// }

// /* Typography */
// .text-content h5 {
//   font-family: var(--font-body);
//   font-size: 1.1rem;
//   letter-spacing: 3px;
//   text-transform: uppercase;
//   color: var(--primary-color);
//   margin-bottom: 1rem;
//   font-weight: 600;
// }

// .text-content h1 {
//   font-family: var(--font-heading);
//   font-size: 4.5rem;
//   font-weight: 700;
//   color: #fff;
//   line-height: 1.2;
//   margin-bottom: 2rem;
// }

// /* --- Button Styling --- */
// .hero-btn {
//   background-color: var(--primary-color);
//   border: 1px solid var(--primary-color);
//   color: #fff;
//   padding: 14px 40px;
//   font-size: 1rem;
//   text-transform: uppercase;
//   letter-spacing: 1px;
//   border-radius: 50px; /* Rounded pill shape button like modern Tanishq */
//   display: inline-flex;
//   align-items: center;
//   transition: all 0.4s ease;
// }

// .hero-btn:hover {
//   background-color: #fff;
//   color: var(--secondary-color);
//   border-color: #fff;
//   transform: translateY(-2px);
// }

// /* --- Navigation (Arrows) --- */
// .carousel-control-prev,
// .carousel-control-next {
//   width: 80px; /* Wider hit area */
//   opacity: 1;
// }

// .custom-nav-btn {
//   width: 45px;
//   height: 45px;
//   border-radius: 50%;
//   background-color: rgba(255, 255, 255, 0.15); /* Glassy look */
//   backdrop-filter: blur(5px);
//   border: 1px solid rgba(255, 255, 255, 0.3);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: #fff;
//   transition: all 0.3s ease;
//   font-size: 1rem;
// }

// .carousel-control-prev:hover .custom-nav-btn,
// .carousel-control-next:hover .custom-nav-btn {
//   background-color: #fff;
//   color: var(--primary-color); /* Gold Icon */
//   border-color: #fff;
//   transform: scale(1.1);
// }

// /* Move arrows slightly inside the rounded frame */
// .prev-btn { margin-left: 30px; }
// .next-btn { margin-right: 30px; }

// /* --- Indicators (Rhombus/Diamond) --- */
// .carousel-indicators {
//   bottom: 25px; /* Position inside the frame */
//   margin-bottom: 0;
//   gap: 12px;
// }

// .carousel-indicators [data-bs-target] {
//   width: 10px;
//   height: 10px;
//   background-color: transparent;
//   border: 1px solid rgba(255, 255, 255, 0.7);
//   border-radius: 0;
//   transform: rotate(45deg); /* Diamond Shape */
//   margin: 5px;
//   opacity: 1;
//   transition: all 0.3s ease;
//   border-top: 1px solid rgba(255, 255, 255, 0.7);
//   border-bottom: 1px solid rgba(255, 255, 255, 0.7);
// }

// .carousel-indicators .active {
//   background-color: var(--primary-color); /* Gold Fill */
//   border-color: var(--primary-color);
//   transform: rotate(45deg) scale(1.4); /* Grow effect */
//   box-shadow: 0 0 8px rgba(0,0,0,0.5);
// }

// /* --- Animation --- */
// .animate-fade-up {
//   animation: fadeInUp 1s ease-out forwards;
// }
// .animate-fade-down {
//   animation: fadeDown 1s ease-out forwards;
// }
// .delay-200 { animation-delay: 0.3s; opacity: 0; animation-fill-mode: forwards; }

// @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
// @keyframes fadeDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 1; transform: translateY(0); } }

// /* --- Responsive Adjustments --- */
// @media (max-width: 992px) {
//   .hero-image-wrapper { height: 60vh; }
//   .text-content h1 { font-size: 3rem; }
//   .hero-content-layer { padding-left: 30px; }
//   .hero-section { padding: 15px 0; } /* Smaller gap on tablet */
// }

// @media (max-width: 768px) {
//   .hero-rounded-frame { border-radius: 15px; } /* Smaller radius on mobile */
//   .hero-image-wrapper { height: 55vh; }
//   .hero-content-layer { padding-left: 20px; padding-right: 20px; }
//   .text-content { text-align: left; }
//   .text-content h1 { font-size: 2.2rem; }
//   .prev-btn, .next-btn { display: none; } /* Usually hide arrows on mobile, keep dots */
//   .hero-btn { padding: 10px 25px; font-size: 0.9rem; }
// }

//       `}
//       </style>
//     </>
//   );
// };

// export default Hero;
