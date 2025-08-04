import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const SalesChart = ({ salesData = [] }) => {
  const labels = salesData.map((item) => item?.date ?? '');
  const sales = salesData.map((item) => item?.sales ?? 0);
  const orders = salesData.map((item) => item?.numOrders ?? 0);

  const data = {
    labels,
    datasets: [
      {
        label: 'Sales',
        data: sales,
        borderColor: '#198754',
        backgroundColor: 'rgba(25, 135, 84, 0.5)',
        yAxisID: 'y',
        fill: false,
      },
      {
        label: 'Orders',
        data: orders,
        borderColor: '#dc3545',
        backgroundColor: 'rgba(220, 53, 69, 0.5)',
        yAxisID: 'y1',
        fill: false,
      },
    ]
    
  };

  const options = {
    responsive: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    stacked: false,
    plugins: {
      title: {
        display: true,
        text: 'Sales & Order Data',
      },
    },
    scales: {
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        ticks: {
          beginAtZero: true,
        },
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        grid: {
          drawOnChartArea: false,
        },
        ticks: {
          beginAtZero: true,
        },
      },
    },
  };

  return <Line options={options} data={data} />;
};

export default SalesChart;
