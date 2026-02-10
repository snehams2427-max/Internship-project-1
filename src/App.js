// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// // export default App;
// // <div className="bg-blue-500 text-white p-4 rounded">
// //   Hello Tailwind is working!
// // </div>

// import React from "react";

// function App() {
//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-3xl font-bold mb-6 text-center text-blue-500">
//         Hello Tailwind & React!
//       </h1>

//       <div className="bg-green-200 p-6 rounded shadow">
//         This is a test box styled with Tailwind.
//       </div>
//     </div>
//   );
// }

// export default App;

import React from "react";
import { ExpenseContext } from "./context/ExpenseContext";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";

function App() {

  return (
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Personal Expense Tracker
        </h1>

        {/* <div className="mb-6">
          <label className="block mb-2 font-bold">Set Your Income:</label>
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="border rounded px-3 py-2 w-full"
          />
        </div> */}

        <SummaryCards />
        <ExpenseForm />
        <ExpenseList />
        <Charts />
      </div>
  );
}

export default App;