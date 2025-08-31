import { Pokemon } from "@/utils/types";
import React from "react";
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export function StatGraph(labels: string[], stats: number[]) {
  const data = {
    labels: labels,
    datasets: [
      {
        label: "Stats",
        data: stats,
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        borderColor: "rgb(255, 99, 132)",
        pointBackgroundColor: "rgb(255, 99, 132)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgb(255, 99, 132)",
      },
    ],
  };

  const options = {
    scales: {
      r: {
        angleLines: {
          display: true,
          color: "#fff",
        },
        ticks: {
          display: false,
        },
        pointLabels: {
          color: "#fff",
          font: {
            size: 14,
          },
        },
        grid: {
          color: "#fff",
        },
        suggestedMin: 0,
        suggestedMax: 20,
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: false,
      },
    },
  };

  return (
    <div style={{ width: 350, height: 350 }}>
      <Radar data={data} options={options} />
    </div>
  );
}
