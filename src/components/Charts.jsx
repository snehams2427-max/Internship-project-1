import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Charts = () => {
  const { expenses } = useContext(ExpenseContext);

  const categories = ["Food", "Travel", "Bills", "Shopping", "Other"];
  const data = categories.map(
    (cat) =>
      expenses
        .filter((e) => e.category === cat)
        .reduce((acc, curr) => acc + curr.amount, 0)
  );

  const chartData = {
    labels: categories,
    datasets: [
      {
        label: "Expenses by Category",
        data: data,
        backgroundColor: [
          "#f87171", // red
          "#60a5fa", // blue
          "#34d399", // green
          "#fbbf24", // yellow
          "#a78bfa", // purple
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="bg-white shadow-md rounded p-4 mt-6">
      <h3 className="text-xl font-bold mb-4">Category-wise Expenses</h3>
      <Pie data={chartData} />
    </div>
  );
};

export default Charts;