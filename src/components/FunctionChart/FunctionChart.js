import React from 'react'
import { Bar } from 'react-chartjs-2';
import './FunctionChart.css'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const FunctionChart = ({ functionRisks }) => {
    
    const data= {

         labels: functionRisks.map(f => f.function),
                    datasets: [
                        {
                            label: 'Critical',
                            data: functionRisks.map(f => f.criticalCount),
                            backgroundColor: '#dc2626'
                        },
                        {
                            label: 'High',
                            data: functionRisks.map(f => f.highCount),
                            backgroundColor: '#ea580c'
                        },
                        {
                            label: 'Medium',
                            data: functionRisks.map(f => f.mediumCount),
                            backgroundColor: '#f59e0b'
                        }
                    ]

    };

    const options = {
          responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { stacked: true },
                        y: { stacked: true }
                    },
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
    }

  return (
    <div className='function-chart'>

         <h3 className="chart-title">Vulnerability Distribution by Business Function</h3>
                <div style={{ position: 'relative', height: '300px' }}>
                <Bar data={data} options={options} />
              </div>
              
      
    </div>
  )
}

export default FunctionChart
