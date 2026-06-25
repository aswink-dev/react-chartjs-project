import { defaults } from "chart.js/auto";
import { Radar, Line, Bar, Doughnut, Pie } from "react-chartjs-2";
import React from "react";
import financeData from "./data/financeData.json";
import activitiesData from "./data/activitiesData.json";
import businessData from "./data/businessData.json";
import "./index.css";

const App = () => {
  return (
    <div className="dashboard">
      <div className="card line-card">
        <h2 className="chart-title">Finance Report</h2>
        <Line
          data={{
            labels: financeData.map((item) => item.label),
            datasets: [
              {
                label: "Earnings",
                data: financeData.map((item) => item.income),
              },
              {
                label: "Expenses",
                data: financeData.map((item) => item.outflow),
              },
            ],
          }}
        />
      </div>

      <div className="card bar-card">
        <h2 className="chart-title">Business Growth</h2>
        <Bar
          data={{
            labels: businessData.map((item) => item.label),
            datasets: [
              {
                label: "Earnings",
                data: businessData.map((item) => item.value),
              },
            ],
          }}
        />
      </div>

      <div className="card doughnut-card">
        <h2 className="chart-title">Revenue Split</h2>
        <Doughnut
          data={{
            labels: businessData.map((item) => item.label),
            datasets: [
              {
                data: businessData.map((item) => item.value),
              },
            ],
          }}
        />
      </div>

      <div className="card pie-card">
        <h2 className="chart-title">Market Share</h2>
        <Pie
          data={{
            labels: businessData.map((item) => item.label),
            datasets: [
              {
                data: businessData.map((item) => item.value),
              },
            ],
          }}
        />
      </div>

      <div className="card radar-card">
        <h2 className="chart-title">Team Performance</h2>
        <Radar
          data={{
            labels: activitiesData.map((item) => item.label),
            datasets: [
              {
                label: "Team B",
                data: [95, 86, 75, 66, 58, 45, 35],
              },
              {
                label: "Team A",
                data: [65, 46, 25, 36, 48, 35, 35],
              },
            ],
          }}
        />
      </div>
    </div>
  );
};

export default App;