import React from 'react';

import './Compliance.css';

const Compliance = ({ complianceScores }) => {
  const getScoreClass = (score) => {
    if (score >= 80) return 'risk-low';
    if (score >= 60) return 'risk-medium';
    return 'risk-high';
  };

  return (
    <div className="readiness-container">
      <h3 className="readiness-title">Compliance Readiness by Regulation</h3>
      <div className="readiness-cards">
        {complianceScores.map((reg, index) => (
          <div key={index} className="readiness-card">
            <div className={`ready ${getScoreClass(reg.value)}`}>
              {reg.value}%
            </div>
            <div className={`ready-value ${getScoreClass(reg.value)}`}>
              {reg.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Compliance;
