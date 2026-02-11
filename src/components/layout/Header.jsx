import { useState } from "react";
import { useNavigate } from "react-router-dom";
import amazon_logo from "../../assets/images/amazon_logo.png";
import LocationModal from "../../components/overlays/LocationModal";



function Header() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  return (
    <>
      <header>
        <div className="navbar">
          <div className="nav-logo border">
            <div
              className="logo"
              style={{ backgroundImage: `url(${amazon_logo})` }}
            ></div>
          </div>

          <div
            className="nav-address border"
            onClick={() => setShowModal(true)}
          >
            <p className="add-first">Deliver to</p>
            <div className="add-icon">
              <i className="fa-solid fa-location-dot"></i>
              <p className="add-sec">India</p>
            </div>
          </div>

          <div className="nav-search">
            <select className="search-select">
              <option>All</option>
            </select>
            <input className="search-input" />
            <div className="search-icon">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
          </div>
         
         <div
  className="nav-signin border signin-wrapper"
  onMouseEnter={() => setShowDropdown(true)}>
 {/* onMouseLeave={() => setShowDropdown(false)}*/}

  <p><span>Hello, sign in</span></p>
  <p className="nav-second">{`Account & Lists`}</p>

  {showDropdown && (
    <div className="signin-dropdown amazon-style">
      
      {/* 🔹 Top section */}
      <div className="dropdown-top">
        <button
          className="signin-btn"
          onClick={() => navigate("/signin")}
        >
          Sign in
        </button>
        <p className="new-customer">
          New customer? <span onClick={() => navigate("/signin")}>Start here.</span>
        </p>
      </div>

      <hr className="dropdown-divider" />

      {/* 🔹 Bottom two-column section */}
      <div className="dropdown-columns">
        
        {/* LEFT */}
        <div className="dropdown-col">
          <h4>Your Lists</h4>
          <p>Create a Wish List</p>
          <p>Wish from Any Website</p>
          <p>Baby Wishlist</p>
          <p>Discover Your Style</p>
        </div>

        {/* VERTICAL LINE */}
        <div className="vertical-divider"></div>

        {/* RIGHT */}
        <div className="dropdown-col">
          <h4>Your Account</h4>
          <p>Your Account</p>
          <p>Your Orders</p>
          <p>Your Wish List</p>
          <p>Your Recommendations</p>
          <p>Your Prime Membership</p>
          <p>Your Seller Account</p>
        </div>
      </div>
    </div>
  )}
</div>




          <div className="nav-cart border">
            <i className="fa-solid fa-cart-shopping"></i>
            Cart
          </div>
        </div>
      </header>

        {showModal && (
        <LocationModal onClose={() => setShowModal(false)} />
      )}

     

    
    </>
  );
}

export default Header;
