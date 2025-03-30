import React from 'react';
import { Pie } from 'react-chartjs-2'; // Import Pie chart component from react-chartjs-2
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'; // Import necessary chart.js elements
import SuperContextProvider, { StateContext } from '../../contexts/SuperContextProvider';
import { useContext } from 'react';
// Register required chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = ({ id, data, legendVisibility, height }) => {
  const { currentMode } = useContext(StateContext);

  // Define chart options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: legendVisibility,
        position: 'top',
        labels: {
          color: currentMode === 'Dark' ? '#fff' : '#000', // Change legend text color based on mode
        },
      },
      tooltip: {
        enabled: true, // Enable tooltip
      },
    },
    animation: {
      animateScale: true, // Add scale animation when chart loads
    },
  };

  // Define chart data
  const chartData = {
    labels: data.map(item => item.x), // Labels for pie slices
    datasets: [
      {
        data: data.map(item => item.y), // Data for pie slices
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'], // Custom colors for slices
        hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'], // Hover colors
      },
    ],
  };

  return (
    <div>
      {/* Render Pie chart using react-chartjs-2 */}
      <Pie id={id} data={chartData} options={options} height={height} />
    </div>
  );
};

export default PieChart;
