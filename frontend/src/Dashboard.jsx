import React, { useState } from "react";
const [popup, setPopup] = useState({
  show: false,
  title: "",
  message: ""
});

const showPopup = (title, message) => {
  setPopup({
    show: true,
    title: title,
    message: message
  });
};

const closePopup = () => {
  setPopup({
    show: false,
    title: "",
    message: ""
  });
};
{/* Book Appointment */}
<button onClick={() =>
  showPopup("Book Appointment", "Please select a doctor and appointment date.")
}>
  + Book appointment
</button>

{/* My Appointments */}
<div
  className="stat-card"
  onClick={() => showPopup(
    "My Appointments",
    "You currently have 2 appointments."
  )}
>
  My appointments
</div>

{/* Available Doctors */}
<div
  className="stat-card"
  onClick={() => showPopup(
    "Available Doctors",
    "6 doctors are currently available."
  )}
>
  Available doctors
</div>

{/* Prescriptions */}
<div
  className="stat-card"
  onClick={() => showPopup(
    "Prescriptions",
    "You have 2 prescriptions."
  )}
>
  Prescriptions
</div>

{/* Medical Records */}
<div
  className="stat-card"
  onClick={() => showPopup(
    "Medical Records",
    "You have 1 medical record."
  )}
>
  Medical records
</div>

{/* Log Out */}
<button onClick={() =>
  showPopup("Log Out", "You clicked the Log Out button.")
}>
  Log out
{popup.show && (
  <div className="popup-overlay">
    <div className="popup-box">
      <button
        className="popup-close"
        onClick={closePopup}
      >
        ×
      </button>

      <h2>{popup.title}</h2>

      <p>{popup.message}</p>

      <button
        className="popup-ok"
        onClick={closePopup}
      >
        OK
      </button>
    </div>
  </div>
)}
</button>