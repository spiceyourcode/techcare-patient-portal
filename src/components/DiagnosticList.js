import React from 'react';

const DiagnosticList = ({ data }) => {
  const diagnoses = [
    {
      problem: 'Hypertension',
      description: 'Chronic high blood pressure',
      status: 'Under Observation'
    },
    {
      problem: 'Type 2 Diabetes',
      description: 'Insulin resistance and elevated blood sugar',
      status: 'Cured'
    },
    {
      problem: 'Asthma',
      description: 'Recurrent episodes of bronchial constriction',
      status: 'Inactive'
    }
  ];

  return (
    <div className="diagnostic-list card">
      <h3>Diagnostic List</h3>
      <table className="diagnoses-table">
        <thead>
          <tr>
            <th>Problem/Diagnosis</th>
            <th>Description</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {diagnoses.map((diagnosis, index) => (
            <tr key={index}>
              <td>{diagnosis.problem}</td>
              <td>{diagnosis.description}</td>
              <td>
                <span className={`status ${diagnosis.status.toLowerCase().replace(' ', '-')}`}>
                  {diagnosis.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DiagnosticList;