import React, { useEffect } from 'react';
import './SeverityChart.css';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const SeverityChart = ({ vulnerabilities = [] }) => {
  // Debugging: Log incoming data
  useEffect(() => {
    console.log('Vulnerabilities data changed:', vulnerabilities);
  }, [vulnerabilities]);

  // Define expected risk categories
  const riskOrder = ['Critical', 'High', 'Medium', 'Low'];
  const colors = {
    Critical: '#dc2626',
    High: '#ea580c',
    Medium: '#f59e0b',
    Low: '#10b981'
  };

  // Safely process vulnerability data
  const processRiskData = () => {
    // Initialize with zeros
    const initialCounts = Object.fromEntries(
      riskOrder.map(risk => [risk, 0])
    );

    // Count vulnerabilities by risk
    if (Array.isArray(vulnerabilities)) {
      vulnerabilities.forEach(item => {
        if (item && item.Risk && item.Count) {
          const risk = item.Risk.trim();
          if (riskOrder.includes(risk)) {
            initialCounts[risk] += Number(item.Count) || 0;
          }
        }
      });
    }

    return riskOrder.map(risk => initialCounts[risk]);
  };

  const riskData = processRiskData();
  const total = riskData.reduce((a, b) => a + b, 0);

  const data = {
    labels: riskOrder,
    datasets: [
      {
        data: riskData,
        backgroundColor: riskOrder.map(risk => colors[risk]),
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: { size: 12 },
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const value = context.parsed;
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
            return `${context.label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <div className='severe-chart'>
      <h3 className="chart-title">Risk Distribution by Severity</h3>
      <div style={{ position: 'relative', height: '300px' }}>
        {total > 0 ? (
          <Doughnut data={data} options={options} />
        ) : (
          <div className="no-data-message">No vulnerability data available</div>
        )}
      </div>
    </div>
  );
};

export default SeverityChart;