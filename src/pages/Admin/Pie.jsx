import React from 'react';
import { Header, PieChart } from '../../components/Admin';

// Generate random data for the pie chart
const generateRandomData = () => {
  const categories = ['Marketing', 'Development', 'Design', 'Sales', 'Support'];
  return categories.map(category => ({
    title: category,
    value: Math.floor(Math.random() * 100) + 1,  // Random value between 1 and 100
    color: `#${Math.floor(Math.random()*16777215).toString(16)}`,  // Random color
    percentage: `${Math.floor(Math.random() * 100) + 1}%`, // Random percentage for display
  }));
};

const Pie = () => {
  const pieChartData = generateRandomData();

  return (
    <div className="m-4 md:m-10 mt-24 p-10 bg-white dark:bg-secondary-dark-bg rounded-3xl">
      <Header category="Chart" title="Project Cost Breakdown" />
      <div className="w-full">
        <PieChart id="chart-pie" data={pieChartData} legendVisiblity height="full" />
      </div>
    </div>
  );
};

export default Pie;
