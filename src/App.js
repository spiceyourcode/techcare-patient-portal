import React, { useState, useEffect } from 'react';
import { fetchPatientData } from './services/api';
import Header from './components/Header';
import TopNav from './components/TopNav';
import PatientInfo from './components/PatientInfo';
import DiagnosticHistory from './components/DiagnosticHistory';
import DiagnosticList from './components/DiagnosticList';
import LabResults from './components/LabResults';
import './App.css';

function App() {
  const [patientData, setPatientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchPatientData();
        const jessicaTaylor = data.find(patient => 
          patient.name === 'Jessica Taylor'
        );
        setPatientData(jessicaTaylor);
      } catch (err) {
        setError('Failed to fetch patient data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!patientData) return <div className="error">Patient data not found</div>;

  return (
    <div className="app">
      <Header />
      <TopNav />
      <div className="content">
        <PatientInfo patient={patientData} />
        <div className="dashboard-grid">
          <DiagnosticHistory data={patientData.diagnosis_history} />
          <DiagnosticList data={patientData.diagnostic_list} />
          <LabResults data={patientData.lab_results} />
        </div>
      </div>
    </div>
  );
}

export default App;