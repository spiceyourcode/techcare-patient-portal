import React from "react";

const PatientInfo = ({ patient }) => {
  return (
    <div className="patient-info">

      <div className="patient-header">
        <div className="patient-avatar">
          {patient.profile_picture ? (
            <img src="patient.profile_picture" alt={patient.name} />
          ) : (
            <div className="avatar-placeholder">
              {patient.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
          )}

          <div className="patient-details">
            <h2>{patient.name}</h2>
            <div className="patient-meta">
              <span> Gender: {patient.gender}</span>
              <span> Age: {patient.age}</span>
            </div>
          </div>
        </div>

        <div className="patient-contact">
          <div className="contact-item">
            <strong> Date of Birth:</strong>
            <span> {patient.date_of_birth} </span>
          </div>
          <div className="contact-item">
            <strong> Contact info:</strong>
            <span> {patient.phone_number} </span>
          </div>
          <div className="contact-item">
            <strong> Emergency Contact:</strong>
            <span> {patient.emergency_contact} </span>
          </div>
          <div className="contact-item">
            <strong> Insurance Provider:</strong>
            <span> {patient.insurance_type} </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PatientInfo;