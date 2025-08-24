import React from 'react';
import './TopRisk.css';
import { useDarkMode } from '../DarkModeContext'


const TopRisk = ({ functionRisks }) => {
   const { darkMode } = useDarkMode();
  return (
    <div className='top-risk-card'>
      <h3 className="chart-title">Top 10 Business Risks</h3>
      <table className='top-risk-table'>
        <thead>
          <tr>
            <th>Asset</th>
            <th>Vulnerability</th>
            <th>CVSS</th>
            <th>Risk</th>
            <th>Business Function</th>
            <th>Daily Revenue Impact</th>
            <th>Compliance Scope</th>
          </tr>
        </thead>
        <tbody>
          {functionRisks.map((risk, index) => {
            const revenue = typeof risk.dailyRevenue === 'number' 
              ? `$${risk.dailyRevenue.toLocaleString()}` 
              : risk.dailyRevenue;

            return (
              <tr key={index}>
                <td><strong>{risk.Host_Name}</strong></td>
                <td>{risk.Name}</td>
                <td>{risk.CVSS_Score}</td>
                <td>
                  <span className={`severity-badge severity-${risk.Risk.toLowerCase()}`}>
                    {risk.Risk}
                  </span>
                </td>
                <td>{risk.businessFunction}</td>
                <td>{revenue}</td>
                <td>{risk.compliance}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TopRisk;
