import { useNavigate } from "react-router-dom";

function LocationModal({ onClose }) {
  const navigate = useNavigate();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content location-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3>Choose your location</h3>
          <span className="close-btn" onClick={onClose}>×</span>
        </div>

        <p className="modal-text">
          Select a delivery location to see product availability and delivery options
        </p>

        <button
          className="amazon-btn"
          onClick={() => navigate("/signin")}
        >
          Sign in to see your addresses
        </button>

        <div className="divider">or enter an Indian pincode</div>

        <div className="pincode-row">
          <input type="text" placeholder="Enter pincode" />
          <button className="apply-btn">Apply</button>
        </div>
      </div>
    </div>
  );
}

export default LocationModal;
