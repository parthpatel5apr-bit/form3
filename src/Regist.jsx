import React, { useState } from 'react';
import './Regist.css';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    department: 'General'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", formData);
    alert("Patient Registered!");
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <h3>Patient Entry</h3>
        <input 
          type="text" 
          placeholder="Patient Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <select 
          value={formData.department}
          onChange={(e) => setFormData({...formData, department: e.target.value})}
        >
          <option>General</option>
          <option>Emergency</option>
          <option>Cardiology</option>
        </select>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default RegistrationForm;