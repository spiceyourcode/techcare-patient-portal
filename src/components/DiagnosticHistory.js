import React from 'react';
import BloodPressureChart from './BloodPressureChart';

const DiagnosisHistory = ({ data }) => {
  return (
    <div className="diagnosis-history card">
      <h3>Diagnosis History</h3>
      
      <div className="blood-pressure-section">
        <h4>Blood Pressure</h4>
        <div className="bp-timeframe">Last 6 months</div>
        
        <div className="bp-medication">
          <strong>Bystolic</strong>
          <span className="bp-status high">Higher than Average</span>
        </div>
        
        <div className="bp-readings">
          <div className="bp-type">
            <span>Diastolic</span>
            <span className="bp-status low">Lower than Average</span>
            <span className="bp-value">78</span>
          </div>
        </div>
        
        <BloodPressureChart data={data?.blood_pressure} />
      </div>
      
      <div className="vitals-grid">
        <div className="vital-item">
          <span>Respiratory Rate</span>
          <span className="vital-value">20 bpm</span>
          <span className="status normal">Normal</span>
        </div>
        <div className="vital-item">
          <span>Temperature</span>
          <span className="vital-value">98.6°F</span>
          <span className="status normal">Normal</span>
        </div>
        <div className="vital-item">
          <span>Heart Rate</span>
          <span className="vital-value">78 bpm</span>
          <span className="status low">Lower than Average</span>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisHistory;