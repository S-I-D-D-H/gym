import { useRef, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Filler, Tooltip, Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const COLORS = {
  pushups: '#c8f135',
  pullups: '#2dd4a7',
  weight:  '#ff8c42',
  cardio:  '#5b9cf6',
  energy:  '#a78bfa',
};

const FIELDS = {
  pushups: 'pushups',
  pullups: 'pullups',
  weight:  'weight',
  cardio:  'cardio',
  energy:  'energy',
};

export default function MainChart({ logs, chartType }) {
  const sorted = [...logs].reverse().slice(-20);
  const color = COLORS[chartType] || '#c8f135';
  const field = FIELDS[chartType];
  const labels = sorted.map((l) => l.date.slice(5));
  const data = sorted.map((l) => l[field] || 0);

  const chartData = {
    labels,
    datasets: [{
      data,
      borderColor: color,
      backgroundColor: color + '14',
      borderWidth: 2.5,
      pointBackgroundColor: color,
      pointRadius: 4,
      pointHoverRadius: 6,
      fill: true,
      tension: 0.4,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#161616',
        titleColor: color,
        bodyColor: '#808080',
        borderColor: color + '40',
        borderWidth: 1,
        padding: 10,
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#464646', font: { size: 11 }, maxTicksLimit: 10 },
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#464646', font: { size: 11 } },
        beginAtZero: chartType !== 'weight',
      },
    },
  };

  if (!sorted.length) return null;

  return (
    <div className="chart-wrap" style={{ height: 220 }}>
      <Line data={chartData} options={options} />
    </div>
  );
}
