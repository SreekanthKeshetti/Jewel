import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const ShopByCategory = () => {
  const categories = [
    {
      id: 1,
      name: "Rings",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500&auto=format&fit=crop",
      link: "/category/Rings",
    },
    {
      id: 2,
      name: "Earrings",
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=500&auto=format&fit=crop",
      link: "/category/Earrings",
    },
    {
      id: 3,
      name: "Necklaces",
      image:
        "data:image/jpeg;base64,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",
      link: "/category/Necklaces",
    },
    {
      id: 4,
      name: "Bangles",
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=500&auto=format&fit=crop",
      link: "/category/Bangles",
    },
    {
      id: 5,
      name: "Pendants",
      image:
        "data:image/jpeg;base64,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",
      link: "/category/Pendants",
    },
    {
      id: 6,
      name: "Mangalsutras",
      image:
        "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR2Jcih2JxAqUHryKpTskghOOAoOwrfZ3cSs1gMNluVj0F0DmYpHNQhfxyJx_LZP63DOmBBsHxoIBWl_OEC_jEf3lMteDbcfshI83mQb-dt4HnE-ShVPkQUcw",
      link: "/category/Mangalsutras",
    },
  ];

  return (
    <>
      <section className="category-section">
        <Container>
          {/* Section Header */}
          <div className="section-header text-center mb-5">
            <h5 className="sub-title">Browse Collection</h5>
            <h2 className="main-title">Shop By Category</h2>
            <div className="title-divider"></div>
          </div>

          {/* Category Grid / Scroll Container */}
          <div className="category-container">
            {categories.map((cat) => (
              <Link to={cat.link} key={cat.id} className="category-card">
                <div className="image-box">
                  <img src={cat.image} alt={cat.name} />
                </div>
                <h4 className="category-name">{cat.name}</h4>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <style>
        {`
      .category-section {
  padding: 80px 0;
  background-color: #fff;
}

/* --- Section Title Styling --- */
.sub-title {
  font-family: var(--font-body);
  color: var(--primary-color);
  font-size: 0.9rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.main-title {
  font-family: var(--font-heading);
  color: var(--secondary-color);
  font-size: 2.5rem;
  margin-bottom: 15px;
}

.title-divider {
  width: 60px;
  height: 3px;
  background-color: var(--primary-color);
  margin: 0 auto;
}

/* --- Grid Container --- */
/* Using CSS Grid for perfect spacing on Desktop */
.category-container {
  display: grid;
  grid-template-columns: repeat(6, 1fr); /* 6 Items per row */
  gap: 30px;
  padding-top: 20px;
}

/* --- The Card (Link) --- */
.category-card {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  group: hover; /* For transitions */
}

/* --- Circular Image Box --- */
.image-box {
  width: 160px;
  height: 160px;
  border-radius: 50%; /* Makes it a circle */
  overflow: hidden;
  border: 2px solid transparent;
  transition: all 0.4s ease;
  position: relative;
  margin-bottom: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

.image-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

/* --- Hover Effects --- */
.category-card:hover .image-box {
  border-color: var(--primary-color); /* Gold Border appears */
  box-shadow: 0 10px 20px rgba(212, 175, 55, 0.2); /* Gold Glow */
}

.category-card:hover .image-box img {
  transform: scale(1.1); /* Image zooms in */
}

.category-card:hover .category-name {
  color: var(--primary-color);
}

/* --- Category Name --- */
.category-name {
  font-family: var(--font-body);
  font-size: 1.1rem;
  color: var(--text-dark);
  font-weight: 600;
  transition: color 0.3s ease;
  text-transform: capitalize;
}

/* =========================================
   RESPONSIVE (TABLET & MOBILE)
   ========================================= */

@media (max-width: 1200px) {
  /* On smaller laptops, maybe 4 per row or just shrink */
  .image-box { width: 130px; height: 130px; }
}

@media (max-width: 992px) {
  .category-container {
    grid-template-columns: repeat(3, 1fr); /* 3 per row on tablet */
    gap: 20px;
  }
  .image-box { width: 140px; height: 140px; margin: 0 auto 15px; }
}

@media (max-width: 576px) {
  /* On Mobile: Switch from Grid to Horizontal Scroll (Swipe) */
  .category-container {
    display: flex;
    overflow-x: auto; /* Enable swipe */
    scroll-snap-type: x mandatory;
    gap: 20px;
    padding-bottom: 20px; /* Space for scrollbar if visible */
    
    /* Hide scrollbar for cleaner look */
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
  }
  
  .category-container::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }

  .category-card {
    min-width: 120px; /* Fixed width so they don't squish */
    scroll-snap-align: start;
  }

  .image-box {
    width: 100px;
    height: 100px;
  }

  .category-name {
    font-size: 0.9rem;
  }

  .main-title {
    font-size: 1.8rem;
  }
}
      `}
      </style>
    </>
  );
};

export default ShopByCategory;
