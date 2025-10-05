import React from 'react';

const PatientInfo = ({ patient }) => {
  return (
    <div className="patient-info">
      <div className="patient-header">
        <div className="patient-avatar">
          {patient.profile_picture ? (
            <img src={patient.profile_picture} alt={patient.name} />
          ) : (
            <div className="avatar-placeholder">
              {patient.name.split(' ').map(n => n[0]).join('')}
            </div>
          )}
        </div>
        <div className="patient-main-info">
          <h2>Jessica Taylor</h2>
          <p className="patient-phone">(415) 555-1234</p>
        </div>
      </div>
      
      <div className="patient-details-grid">
        <div className="detail-group">
          <div className="detail-item">
            <label>Date of Birth:</label>
            <span>08/23/1996</span>
          </div>
        </div>
        
        <div className="detail-group">
          <div className="detail-row">
            <div className="detail-item">
              <label>Gender:</label>
              <span>Female</span>
            </div>
            <div className="detail-item">
              <label>Age:</label>
              <span>27 years</span>
            </div>
          </div>
        </div>
        
        <div className="detail-group">
          <div className="detail-item">
            <label>Emergency Contact:</label>
            <span>(415) 555-5678</span>
          </div>
        </div>
        
        <div className="detail-group">
          <div className="detail-item">
            <label>Insurance Provider:</label>
            <span>Sunrise Health Assurance</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientInfo;