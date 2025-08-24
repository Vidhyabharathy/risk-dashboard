import React from 'react';
import './HeatMap.css'


const HeatMap = ({ functionRisks }) => {
  const getRiskClass = (score) => {
    if (score > 200) return 'risk-critical';
    if (score > 150) return 'risk-high';
    if (score > 100) return 'risk-medium';
    return 'risk-low';
  };

   const getColorStyle = (score) => {
    const intensity = Math.min(score / 300, 1); // normalize to 0–1
    const red = Math.round(255 * intensity);
    const green = Math.round(255 * (1 - intensity));
    return {
      backgroundColor: `rgba(${red}, ${green}, 0, 0.15)`,
      borderColor: `rgba(${red}, ${green}, 0, 0.8)`
    };
  };


  return (
    <div className="chart-container">
      <h3 className="chart-title">Risk Heat Map by Business Function</h3>
      <div className="heat-map-grid">
        {functionRisks.map((func, index) => (
          <div
            key={index}
            className="heat-map-cell"
            style={getColorStyle(func.riskScore)}
          >
            <h4>{func.function}</h4>
            <div className={`risk-score ${getRiskClass(func.riskScore)}`}>{func.riskScore}</div>
            <div className="vuln-count">
              {func.vulnCount} vulnerabilities<br />
              C:{func.criticalCount} H:{func.highCount} M:{func.mediumCount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeatMap;
