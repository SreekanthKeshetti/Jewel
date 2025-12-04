// import React from "react";
// import { Link } from "react-router-dom";
// import { FaHeart, FaShoppingBag } from "react-icons/fa";

// const ProductCard = ({ product }) => {
//   return (
//     <>
//       <div className="product-card">
//         <div className="card-image-wrapper">
//           <Link to={`/product/${product.id}`}>
//             <img
//               src={product.image}
//               alt={product.name}
//               className="product-img default-img"
//             />
//             {/* If you have a second image for hover, you can add it here */}
//             <img
//               src={product.hoverImage || product.image}
//               alt={product.name}
//               className="product-img hover-img"
//             />
//           </Link>

//           {/* Wishlist Button */}
//           <button className="wishlist-btn" aria-label="Add to Wishlist">
//             <FaHeart />
//           </button>

//           {/* Add to Cart Overlay (Desktop) */}
//           <button className="add-to-cart-overlay">
//             Add to Cart <FaShoppingBag className="ms-2" />
//           </button>
//         </div>

//         <div className="card-details">
//           <div className="product-category">{product.category}</div>
//           <h3 className="product-title">
//             <Link to={`/product/${product.id}`}>{product.name}</Link>
//           </h3>
//           <div className="product-price">
//             ₹{product.price.toLocaleString("en-IN")}
//           </div>
//         </div>
//       </div>
//       <style>
//         {`
//       .product-card {
//   position: relative;
//   background-color: #fff;
//   transition: all 0.3s ease;
//   overflow: hidden;
//   /* Optional: Add border if you prefer boxed look, Tanishq is usually clean/borderless */
// }

// /* --- Image Area --- */
// .card-image-wrapper {
//   position: relative;
//   width: 100%;
//   aspect-ratio: 1 / 1.2; /* Taller rectangular shape for jewelry */
//   overflow: hidden;
//   background-color: #f9f9f9;
//   border-radius: 8px; /* Soft rounded corners */
// }

// .product-img {
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   transition: opacity 0.4s ease, transform 0.6s ease;
//   position: absolute;
//   top: 0;
//   left: 0;
// }

// /* Hover Swap Effect */
// .hover-img {
//   opacity: 0;
// }

// .product-card:hover .hover-img {
//   opacity: 1;
//   transform: scale(1.05); /* Gentle zoom */
// }
// .product-card:hover .default-img {
//   opacity: 0;
// }

// /* --- Wishlist Button --- */
// .wishlist-btn {
//   position: absolute;
//   top: 15px;
//   right: 15px;
//   width: 35px;
//   height: 35px;
//   border-radius: 50%;
//   background: #fff;
//   border: none;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: #ccc;
//   box-shadow: 0 4px 10px rgba(0,0,0,0.1);
//   transition: all 0.3s ease;
//   z-index: 2;
//   cursor: pointer;
// }

// .wishlist-btn:hover {
//   color: #e74c3c; /* Red heart on hover */
//   transform: scale(1.1);
// }

// /* --- Add To Cart Overlay --- */
// .add-to-cart-overlay {
//   position: absolute;
//   bottom: 0;
//   left: 0;
//   width: 100%;
//   padding: 12px;
//   background-color: var(--secondary-color); /* Black */
//   color: #fff;
//   border: none;
//   text-transform: uppercase;
//   font-size: 0.85rem;
//   letter-spacing: 1px;
//   transform: translateY(100%); /* Hidden by default */
//   transition: transform 0.3s ease;
//   z-index: 2;
//   cursor: pointer;
// }

// .product-card:hover .add-to-cart-overlay {
//   transform: translateY(0); /* Slide up on hover */
// }

// /* --- Details --- */
// .card-details {
//   padding: 15px 0;
//   text-align: center;
// }

// .product-category {
//   font-size: 0.75rem;
//   text-transform: uppercase;
//   color: #888;
//   margin-bottom: 5px;
//   letter-spacing: 1px;
// }

// .product-title {
//   font-family: var(--font-body);
//   font-size: 1rem;
//   margin-bottom: 8px;
//   font-weight: 400;
//   line-height: 1.4;
// }

// .product-title a {
//   text-decoration: none;
//   color: var(--text-dark);
//   transition: color 0.3s;
// }

// .product-title a:hover {
//   color: var(--primary-color);
// }

// .product-price {
//   font-family: var(--font-heading);
//   font-size: 1.2rem;
//   font-weight: 700;
//   color: var(--secondary-color);
// }
//       `}
//       </style>
//     </>
//   );
// };

// export default ProductCard;
import React from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingBag } from "react-icons/fa";

const ProductCard = ({ product }) => {
  // MongoDB uses '_id', but we keep 'id' as a fallback just in case
  const productId = product._id || product.id;

  return (
    <>
      <div className="product-card">
        <div className="card-image-wrapper">
          <Link to={`/product/${productId}`}>
            <img
              src={product.image}
              alt={product.name}
              className="product-img default-img"
            />

            {/* Hover Image Logic: 
                1. Check if explicit 'hoverImage' exists.
                2. Else, check if 'images' array has a second image (index 1).
                3. Fallback to main 'image'. 
            */}
            <img
              src={
                product.hoverImage ||
                (product.images && product.images[1]) ||
                product.image
              }
              alt={product.name}
              className="product-img hover-img"
            />
          </Link>

          {/* Wishlist Button */}
          <button className="wishlist-btn" aria-label="Add to Wishlist">
            <FaHeart />
          </button>

          {/* Add to Cart Overlay (Desktop) */}
          <button className="add-to-cart-overlay">
            Add to Cart <FaShoppingBag className="ms-2" />
          </button>
        </div>

        <div className="card-details">
          <div className="product-category">{product.category}</div>
          <h3 className="product-title">
            <Link to={`/product/${productId}`}>{product.name}</Link>
          </h3>
          <div className="product-price">
            ₹{product.price ? product.price.toLocaleString("en-IN") : "0"}
          </div>
        </div>
      </div>
      <style>
        {`
      .product-card {
        position: relative;
        background-color: #fff;
        transition: all 0.3s ease;
        overflow: hidden;
      }

      /* --- Image Area --- */
      .card-image-wrapper {
        position: relative;
        width: 100%;
        aspect-ratio: 1 / 1.2; 
        overflow: hidden;
        background-color: #f9f9f9;
        border-radius: 8px; 
      }

      .product-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: opacity 0.4s ease, transform 0.6s ease;
        position: absolute;
        top: 0;
        left: 0;
      }

      /* Hover Swap Effect */
      .hover-img {
        opacity: 0;
      }

      .product-card:hover .hover-img {
        opacity: 1;
        transform: scale(1.05); 
      }
      .product-card:hover .default-img {
        opacity: 0;
      }

      /* --- Wishlist Button --- */
      .wishlist-btn {
        position: absolute;
        top: 15px;
        right: 15px;
        width: 35px;
        height: 35px;
        border-radius: 50%;
        background: #fff;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ccc;
        box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        transition: all 0.3s ease;
        z-index: 2;
        cursor: pointer;
      }

      .wishlist-btn:hover {
        color: #e74c3c; 
        transform: scale(1.1);
      }

      /* --- Add To Cart Overlay --- */
      .add-to-cart-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        padding: 12px;
        background-color: var(--secondary-color, #000); 
        color: #fff;
        border: none;
        text-transform: uppercase;
        font-size: 0.85rem;
        letter-spacing: 1px;
        transform: translateY(100%); 
        transition: transform 0.3s ease;
        z-index: 2;
        cursor: pointer;
      }

      .product-card:hover .add-to-cart-overlay {
        transform: translateY(0); 
      }

      /* --- Details --- */
      .card-details {
        padding: 15px 0;
        text-align: center;
      }

      .product-category {
        font-size: 0.75rem;
        text-transform: uppercase;
        color: #888;
        margin-bottom: 5px;
        letter-spacing: 1px;
      }

      .product-title {
        font-family: var(--font-body, sans-serif);
        font-size: 1rem;
        margin-bottom: 8px;
        font-weight: 400;
        line-height: 1.4;
      }

      .product-title a {
        text-decoration: none;
        color: var(--text-dark, #333);
        transition: color 0.3s;
      }

      .product-title a:hover {
        color: var(--primary-color, #D4AF37);
      }

      .product-price {
        font-family: var(--font-heading, serif);
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--secondary-color, #000);
      }
      `}
      </style>
    </>
  );
};

export default ProductCard;
