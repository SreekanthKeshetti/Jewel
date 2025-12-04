import React from "react";
import { Container } from "react-bootstrap";
import { PiFlowerLotusLight } from "react-icons/pi";

const OurPromises = () => {
  const promises = [
    {
      id: 1,
      // Placeholder gold icons (Replace these with your local assets later)
      img: "https://newnextjspmj.s3.ap-south-2.amazonaws.com/uploads/1756981504117-12629fd4-56da-40a5-a383-07e509707fa6.webp", // Stamp/Hallmark
      title: "BIS Hallmarked",
    },
    {
      id: 2,
      img: "https://www.tanishq.co.in/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dw8fc1a591/homepage/assurance/tanishq-trust-logo.svg", // Document/Transparency
      title: "Complete Transparency",
    },
    {
      id: 3,
      img: "https://www.tanishq.co.in/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dwbedd999e/homepage/assurance/tanishq-lifetime-logo.svg", // Maintenance/Tools
      title: "Assured Lifetime Maintenance",
    },
    {
      id: 4,
      img: "https://newnextjspmj.s3.ap-south-2.amazonaws.com/uploads/1756981671703-66ae99d1-4edf-4158-a835-0bb86959eaee.webp", // Diamond
      title: "Tested & Certified Diamonds",
    },
    {
      id: 5,
      img: "https://pmjjewels.com/ic4.png", // Handshake/Fair Labour
      title: "Fair Labour Practices",
    },
    {
      id: 6,
      img: "https://pmjjewels.com/ic5.png", // Exchange Icon
      title: "Best Value Lifetime Exchange",
    },
    {
      id: 7,
      img: "https://pmjjewels.com/ic6.png", // Gold Bars
      title: "100% Value on Gold Exchange",
    },
  ];

  return (
    <>
      <section className="promise-section">
        <Container>
          {/* --- Header & Quote (Same as before) --- */}
          <div className="text-center mb-4">
            <h5 className="promise-subtitle">The Trust Factor</h5>
            <h2 className="promise-main-title">The TSJ Promise</h2>
            <div className="title-divider-gold"></div>
          </div>

          <div className="promise-header-container mb-5">
            <div className="decoration-line-wrapper left">
              <span className="premium-line"></span>
              <PiFlowerLotusLight className="motif-icon" />
            </div>
            <h3 className="promise-quote">
              Trust us to be part of your precious moments and to deliver
              jewellery that you'll cherish forever.
            </h3>
            <div className="decoration-line-wrapper right">
              <PiFlowerLotusLight className="motif-icon" />
              <span className="premium-line"></span>
            </div>
          </div>

          {/* --- PROMISES GRID (CSS Grid) --- */}
          <div className="promises-custom-grid">
            {promises.map((item) => (
              <div key={item.id} className="promise-grid-item">
                <div className="image-wrapper">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="promise-img"
                  />
                </div>
                <h6 className="promise-item-title">{item.title}</h6>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <style>
        {`
      .promise-section {
  padding: 80px 0;
  background-color: #FFFBF7; 
}

/* ... (Keep your Header, Quote, Line styles same as previous) ... */
.promise-subtitle { color: var(--primary-color); font-family: var(--font-body); font-size: 0.9rem; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 10px; font-weight: 700; }
.promise-main-title { font-family: var(--font-heading); font-size: 2.5rem; color: var(--secondary-color); margin-bottom: 15px; }
.title-divider-gold { width: 60px; height: 3px; background-color: var(--primary-color); margin: 0 auto 30px; }
.promise-header-container { display: flex; align-items: center; justify-content: center; gap: 20px; max-width: 1100px; margin: 0 auto 60px; }
.promise-quote { font-family: var(--font-heading); font-size: 1.6rem; color: #555; font-style: italic; text-align: center; line-height: 1.6; max-width: 600px; margin: 0; }
.decoration-line-wrapper { display: flex; align-items: center; flex-grow: 1; opacity: 0.6; }
.decoration-line-wrapper.left { justify-content: flex-end; } .decoration-line-wrapper.right { justify-content: flex-start; }
.motif-icon { color: #C5A059; font-size: 1.8rem; margin: 0 10px; }
.premium-line { height: 1px; width: 100%; background-color: #C5A059; position: relative; }
.decoration-line-wrapper.left .premium-line { background: linear-gradient(to left, #C5A059, transparent); }
.decoration-line-wrapper.right .premium-line { background: linear-gradient(to right, #C5A059, transparent); }


/* =========================================
   THE NEW GRID LAYOUT
   ========================================= */

.promises-custom-grid {
  display: grid;
  gap: 20px;
  width: 100%;
  justify-content: center;
}

/* --- THE ITEM --- */
.promise-grid-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 10px;
  transition: transform 0.3s ease;
}

.promise-grid-item:hover {
  transform: translateY(-5px);
}

/* --- IMAGE WRAPPER (To keep images uniform) --- */
.image-wrapper {
  width: 70px; /* PMJ Style Icon Size */
  height: 70px;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.promise-img {
  width: 100%;
  height: 100%;
  object-fit: contain; /* Ensures image doesn't stretch */
  /* Optional: Filter to make black icons look Gold if you don't have gold images yet */
  /* filter: drop-shadow(0 0 0 red);  <-- Only use if you need to recolor icons via CSS */
}

/* --- TITLE --- */
.promise-item-title {
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--secondary-color);
  line-height: 1.3;
  text-transform: capitalize;
}

/* =========================================
   RESPONSIVE BREAKPOINTS
   ========================================= */

/* DESKTOP: 7 items in 1 row */
@media (min-width: 1200px) {
  .promises-custom-grid {
    grid-template-columns: repeat(7, 1fr);
  }
}

/* LAPTOP/TABLET/MOBILE: 2 items in 1 row */
@media (max-width: 1199px) {
  .promises-custom-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px; /* More space on mobile */
  }
  
  /* Center the last item if it's alone (since 7 is odd) */
  .promise-grid-item:last-child {
    grid-column: span 2; /* Makes the last item take full width of row */
    width: 50%; /* But visually restrict it to look like others */
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .promise-header-container { flex-direction: column; gap: 15px; }
  .decoration-line-wrapper { width: 50%; }
  .decoration-line-wrapper.left, .decoration-line-wrapper.right { justify-content: center; }
  .promise-quote { font-size: 1.2rem; }
}

      `}
      </style>
    </>
  );
};

export default OurPromises;
