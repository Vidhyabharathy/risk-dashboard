// src/components/MetricCard.js
import React from 'react';
import './MetricCard.css'

const MetricCard = ({ title, value, subtitle, progress, colorClass , colorClass1}) => (
  <div className="metric-card">
    <div className="metric-title">{title}</div>
    <div className={`metric-value ${colorClass}`}>{value}</div>
    <div className="metric-subtitle">{subtitle}</div>
    {progress !== undefined && (
      <div className="progress-bar">
        <div className={`progress-bar-fill ${colorClass1}`} style={{ width: `${progress}%` }} />
      </div>
    )}
  </div>
);

export default MetricCard;
