import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const ExpenseList = () => {
  const { expenses, deleteExpense } = useContext(ExpenseContext);

  return (
    <div className="bg-white shadow-md rounded p-4 mb-6">
      <h2 className="text-xl font-bold mb-4">Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <ul>
          {expenses.map((e) => (
            <li
              key={e.id}
              className="flex justify-between items-center border-b py-2"
            >
              <div>
                <p className="font-semibold">{e.title}</p>
                <p className="text-gray-500 text-sm">
                  {e.category} - ₹{e.amount.toFixed(2)}
                </p>
              </div>
              <button
                onClick={() => deleteExpense(e.id)}
                className="bg-red-500 hover:bg-red-700 text-white py-1 px-2 rounded"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;