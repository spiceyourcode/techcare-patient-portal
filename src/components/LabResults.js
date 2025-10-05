import React from 'react';

const LabResults = ({ data }) => {
  const labTests = [
    'Blood Tests',
    'CT Scans',
    'Radiology Reports',
    'X-Rays',
    'Urine Test'
  ];

  return (
    <div className="lab-results card">
      <h3>Lab Results</h3>
      <div className="lab-tests">
        {labTests.map((test, index) => (
          <div key={index} className="lab-test-item">
            <span>{test}</span>
            <button className="view-btn">View</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabResults;