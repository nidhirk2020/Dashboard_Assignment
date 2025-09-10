import React from "react";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

export default function ChartRenderer({ type, chartData }) {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "right" },
      title: { display: false },
    },
  };

  // Doughnut with ring style
  const doughnutOptions = {
    ...options,
    cutout: "70%",
  };

  // Horizontal stacked bar
  const barOptions = {
    ...options,
    indexAxis: "y",
    plugins: {
      ...options.plugins,
      legend: { position: "top" },
    },
    scales: {
      x: { stacked: true },
      y: { stacked: true },
    },

     elements: {
    bar: {
       borderRadius: 6,          // rounded edges
        barPercentage: 0.5,       // controls thickness of bars
        categoryPercentage: 0.5,  // controls spacing
    },
  },
  };

  return (
    <div style={{ height: type === "bar" ? 80 : 250, width: "100%" }}>
      {type === "doughnut" && (
        <Doughnut data={chartData} options={doughnutOptions} />
      )}
      {type === "bar" && (
        <Bar data={chartData} options={barOptions} />
      )}
    </div>
  );
}
