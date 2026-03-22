import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, Tooltip, Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function avg(arr) {
  return arr.length ? +(arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1) : 0;
}

export default function WeekChart({ logs }) {
  if (logs.length < 3) return null;

  const sorted = [...logs].reverse();
  const weeks = {};
  sorted.forEach((l) => {
    const d = new Date(l.date + 'T12:00:00');
    const wk = `W${Math.ceil(d.getDate() / 7)} ${d.toLocaleString('default', { month: 'short' })}`;
    if (!weeks[wk]) weeks[wk] = { pu: [], pull: [], cardio: [] };
    if (l.pushups) weeks[wk].pu.push(l.pushups);
    if (l.pullups) weeks[wk].pull.push(l.pullups);
    if (l.cardio) weeks[wk].cardio.push(l.cardio);
  });

  const labels = Object.keys(weeks).slice(-6);
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Avg Push-ups',
        data: labels.map((l) => avg(weeks[l].pu)),
        backgroundColor: '#c8f13540',
        borderColor: '#c8f135',
        borderWidth: 1.5,
        borderRadius: 4,
      },
      {
        label: 'Avg Cardio (min)',
        data: labels.map((l) => avg(weeks[l].cardio)),
        backgroundColor: '#5b9cf640',
        borderColor: '#5b9cf6',
        borderWidth: 1.5,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#808080', font: { size: 11 }, boxWidth: 12, padding: 14 } },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#464646', font: { size: 11 } } },
      y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#464646', font: { size: 11 } }, beginAtZero: true },
    },
  };

  return (
    <div className="chart-wrap" style={{ height: 160 }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}
