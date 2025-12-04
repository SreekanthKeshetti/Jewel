// import React from "react";
// import { Form } from "react-bootstrap";

// const FilterSidebar = ({ filters, setFilters }) => {
//   // Handle Radio Changes (Gender)
//   const handleGenderChange = (e) => {
//     setFilters({ ...filters, gender: e.target.value });
//   };

//   // Handle Price Changes
//   const handlePriceChange = (min, max) => {
//     setFilters({ ...filters, minPrice: min, maxPrice: max });
//   };

//   return (
//     <div className="filter-sidebar p-3 bg-light rounded">
//       <h5 className="mb-3" style={{ fontFamily: "var(--font-heading)" }}>
//         Filters
//       </h5>

//       {/* --- Gender Filter --- */}
//       <div className="mb-4">
//         <h6 className="fw-bold">Gender</h6>
//         <Form.Check
//           type="radio"
//           label="All"
//           name="gender"
//           value=""
//           onChange={handleGenderChange}
//           checked={!filters.gender}
//         />
//         <Form.Check
//           type="radio"
//           label="Women"
//           name="gender"
//           value="Women"
//           onChange={handleGenderChange}
//         />
//         <Form.Check
//           type="radio"
//           label="Men"
//           name="gender"
//           value="Men"
//           onChange={handleGenderChange}
//         />
//         <Form.Check
//           type="radio"
//           label="Unisex / Kids"
//           name="gender"
//           value="Unisex"
//           onChange={handleGenderChange}
//         />
//       </div>

//       {/* --- Price Filter --- */}
//       <div className="mb-4">
//         <h6 className="fw-bold">Price</h6>
//         <Form.Check
//           type="radio"
//           label="All Prices"
//           name="price"
//           onChange={() => handlePriceChange("", "")}
//           defaultChecked
//         />
//         <Form.Check
//           type="radio"
//           label="Under ₹10,000"
//           name="price"
//           onChange={() => handlePriceChange(0, 10000)}
//         />
//         <Form.Check
//           type="radio"
//           label="₹10,000 - ₹50,000"
//           name="price"
//           onChange={() => handlePriceChange(10000, 50000)}
//         />
//         <Form.Check
//           type="radio"
//           label="₹50,000 - ₹1,00,000"
//           name="price"
//           onChange={() => handlePriceChange(50000, 100000)}
//         />
//         <Form.Check
//           type="radio"
//           label="Above ₹1,00,000"
//           name="price"
//           onChange={() => handlePriceChange(100000, 10000000)}
//         />
//       </div>
//     </div>
//   );
// };

// export default FilterSidebar;
import React from "react";
import {
  PiGenderFemale,
  PiGenderMale,
  PiGenderIntersex,
  PiCurrencyInr,
  PiFunnel,
} from "react-icons/pi";

const FilterSidebar = ({ filters, setFilters }) => {
  // Helper to handle gender click
  const onSelectGender = (val) => {
    // If clicking the already selected one, clear it (toggle off), else set it
    const newValue = filters.gender === val ? "" : val;
    setFilters({ ...filters, gender: newValue });
  };

  // Helper to handle price click
  const onSelectPrice = (min, max) => {
    // Check if this range is already active
    const isActive = filters.minPrice === min && filters.maxPrice === max;
    if (isActive) {
      setFilters({ ...filters, minPrice: "", maxPrice: "" }); // Clear
    } else {
      setFilters({ ...filters, minPrice: min, maxPrice: max }); // Set
    }
  };

  // Helper to check if a price range is active
  const isPriceActive = (min, max) => {
    return filters.minPrice === min && filters.maxPrice === max;
  };

  return (
    <div className="filter-sidebar">
      {/* Title */}
      <div className="d-flex align-items-center mb-4 pb-2 border-bottom">
        <PiFunnel
          className="me-2"
          style={{ color: "var(--primary-color)" }}
          size={20}
        />
        <h5
          className="m-0"
          style={{ fontFamily: "var(--font-heading)", fontWeight: "bold" }}
        >
          Filters
        </h5>
      </div>

      {/* --- Gender Filter (Pills) --- */}
      <div className="mb-5">
        <h6 className="filter-group-title">Gender</h6>
        <div className="d-flex flex-wrap gap-2">
          <div
            className={`filter-pill ${
              filters.gender === "Women" ? "active" : ""
            }`}
            onClick={() => onSelectGender("Women")}
          >
            <PiGenderFemale size={18} /> Women
          </div>

          <div
            className={`filter-pill ${
              filters.gender === "Men" ? "active" : ""
            }`}
            onClick={() => onSelectGender("Men")}
          >
            <PiGenderMale size={18} /> Men
          </div>

          <div
            className={`filter-pill ${
              filters.gender === "Unisex" ? "active" : ""
            }`}
            onClick={() => onSelectGender("Unisex")}
          >
            <PiGenderIntersex size={18} /> Unisex / Kids
          </div>
        </div>
      </div>

      {/* --- Price Filter (Pills) --- */}
      <div className="mb-4">
        <h6 className="filter-group-title">Price Range</h6>
        <div className="d-flex flex-wrap gap-2">
          <div
            className={`filter-pill ${isPriceActive(0, 10000) ? "active" : ""}`}
            onClick={() => onSelectPrice(0, 10000)}
          >
            <PiCurrencyInr /> Under 10k
          </div>

          <div
            className={`filter-pill ${
              isPriceActive(10000, 50000) ? "active" : ""
            }`}
            onClick={() => onSelectPrice(10000, 50000)}
          >
            <PiCurrencyInr /> 10k - 50k
          </div>

          <div
            className={`filter-pill ${
              isPriceActive(50000, 100000) ? "active" : ""
            }`}
            onClick={() => onSelectPrice(50000, 100000)}
          >
            <PiCurrencyInr /> 50k - 1L
          </div>

          <div
            className={`filter-pill ${
              isPriceActive(100000, 10000000) ? "active" : ""
            }`}
            onClick={() => onSelectPrice(100000, 10000000)}
          >
            <PiCurrencyInr /> Above 1L
          </div>
        </div>
      </div>

      {/* Reset Button */}
      {(filters.gender || filters.minPrice) && (
        <button
          className="btn btn-outline-dark btn-sm w-100 mt-3 rounded-0"
          onClick={() =>
            setFilters({ ...filters, gender: "", minPrice: "", maxPrice: "" })
          }
        >
          Clear All Filters
        </button>
      )}

      {/* --- INTERNAL CSS FOR PILLS --- */}
      <style>{`
        .filter-sidebar {
          background-color: #fff;
          border-right: 1px solid #f0f0f0;
          padding-right: 20px;
        }
        
        .filter-group-title {
          font-family: var(--font-body);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #888;
          margin-bottom: 15px;
        }

        /* THE PILL STYLE */
        .filter-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border: 1px solid #e0e0e0;
          border-radius: 50px; /* Fully rounded */
          font-size: 0.85rem;
          color: #555;
          cursor: pointer;
          background-color: #fff;
          transition: all 0.3s ease;
          user-select: none;
        }

        .filter-pill:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
          background-color: #FFFBF7;
        }

        /* ACTIVE STATE (Selected) */
        .filter-pill.active {
          background-color: var(--primary-color); /* Gold Background */
          border-color: var(--primary-color);
          color: #fff; /* White Text */
          box-shadow: 0 4px 10px rgba(212, 175, 55, 0.3);
        }
      `}</style>
    </div>
  );
};

export default FilterSidebar;
