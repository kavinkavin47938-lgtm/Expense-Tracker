import React, { useState } from "react";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("Expense");

  const addTransaction = () => {
    if (amount === "" || category === "") {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      amount: parseFloat(amount),
      category,
      type,
    };

    setTransactions([...transactions, newTransaction]);
    setAmount("");
    setCategory("");
  };

  const totalIncome = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const categorySummary = {};

  transactions.forEach((t) => {
    if (t.type === "Expense") {
      categorySummary[t.category] =
        (categorySummary[t.category] || 0) + t.amount;
    }
  });

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
      }}
    >
      <h1>Daily Expense Analytics Dashboard</h1>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ margin: "5px", padding: "8px" }}
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ margin: "5px", padding: "8px" }}
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        style={{ margin: "5px", padding: "8px" }}
      >
        <option value="Expense">Expense</option>
        <option value="Income">Income</option>
      </select>

      <button
        onClick={addTransaction}
        style={{ margin: "5px", padding: "8px 15px" }}
      >
        Add
      </button>

      <hr />

      <h3>Total Income: ₹{totalIncome}</h3>
      <h3>Total Expense: ₹{totalExpense}</h3>
      <h3>Balance: ₹{balance}</h3>

      <hr />

      <h2>Transaction History</h2>
      <ul>
        {transactions.map((t, index) => (
          <li key={index}>
            {t.type} - ₹{t.amount} ({t.category})
          </li>
        ))}
      </ul>

      <hr />

      <h2>Category-wise Expense Summary</h2>
      <ul>
        {Object.keys(categorySummary).map((cat) => (
          <li key={cat}>
            {cat}: ₹{categorySummary[cat]}
          </li>
        ))}
      </ul>
    </div>
  );
}