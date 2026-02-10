import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const SummaryCards = () => {
  const { expenses, income } = useContext(ExpenseContext);
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const balance = income - totalExpenses;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-green-200 p-4 rounded shadow">
        <h3 className="font-bold">Income</h3>
        <p>₹{income}</p>
      </div>
      <div className="bg-red-200 p-4 rounded shadow">
        <h3 className="font-bold">Expenses</h3>
        <p>₹{totalExpenses.toFixed(2)}</p>
      </div>
      <div className="bg-blue-200 p-4 rounded shadow">
        <h3 className="font-bold">Balance</h3>
        <p>₹{balance.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default SummaryCards;