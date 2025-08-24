import React from 'react'
import './Container.css'
import Warning from '../Warning/Warning'
import MetricCard from '../MetricCard/MetricCard'
import HeatMap from '../HeatMap/HeatMap'

import SeverityChart from '../SeverityChart/SeverityChart'
import FunctionChart from '../FunctionChart/FunctionChart'
import TopRisk from '../TopRisk/TopRisk'
import Compliance from '../Compliance/Compliance'
import FileUpload from '../FileUpload'
import { useState } from 'react';




const Container = () => {
  const [dashboardData, setDashboardData] = useState(null);

  const handleFileProcessed = (data) => {
    setDashboardData(data);
  };

  const formatMetricCards = (metrics) => [
    {
      title: 'Overall Risk Score',
      value: `${metrics.overallRiskScore}`,
      subtitle: 'Weighted from threats & maturity',
      progress: metrics.overallRiskScore,
      colorClass: getRiskColor(metrics.overallRiskScore),
       colorClass1:getRiskColor1(metrics.overallRiskScore),
    },
    {
      title: 'NIST CSF Maturity',
      value: `${metrics.nistMaturityPct}%`,
      subtitle: 'Average implementation',
      progress: metrics.nistMaturityPct,
      colorClass: getRiskColor(metrics.nistMaturityPct),
       colorClass1:getRiskColor1(metrics.nistMaturityPct),
    },
    {
      title: 'Critical Asset Exposure',
      value: `${metrics.criticalExposure}%`,
      subtitle: 'Assets with high/critical vulns',
      progress: metrics.criticalExposure,
      colorClass: getRiskColor(metrics.criticalExposure),
       colorClass1:getRiskColor1(metrics.criticalExposure),
    },
    {
      title: 'Compliance Average',
      value: `${metrics.avgCompliance}%`,
      subtitle: 'Across all frameworks',
      progress: metrics.avgCompliance,
      colorClass: getRiskColor(metrics.avgCompliance),
      colorClass1:getRiskColor1(metrics.avgCompliance),
    }
  ];

  const getRiskColor = (value) => {
    if (value >= 80) return 'risk-high';
    if (value >= 50) return 'risk-medium';
    return 'risk-low';
  };
  const getRiskColor1 = (value) => {
    if (value >= 80) return 'risk-high1';
    if (value >= 50) return 'risk-medium1';
    return 'risk-low1';
  };

  return (
    <div className='dashboard-container'>
      {dashboardData && (
        <>
          <Warning />
          <div className='cards'>
            <div className="metric-grid">
              {formatMetricCards(dashboardData.metrics).map((metric, idx) => (
                <MetricCard key={idx} {...metric} />
              ))}
            </div>
          </div>
          <HeatMap functionRisks={dashboardData.functionRisks} />
          <div className='Charts'>
           <SeverityChart vulnerabilities={dashboardData.vulnerabilities} />

            <FunctionChart functionRisks={dashboardData.functionRisks} />
          </div>
          <br></br>
          <TopRisk functionRisks={dashboardData.topRisks} />
          <Compliance complianceScores={dashboardData.complianceScores} />
        </>
      )}
      <FileUpload onFileProcessed={handleFileProcessed} />
    </div>
  );
};

export default Container;
