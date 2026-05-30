import { useEffect, useState } from "react";

import API from "../services/api";

import { Pie, Bar }
from "react-chartjs-2";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function Dashboard() {

  const [summary,
    setSummary] =
    useState({
      income: 0,
      expense: 0,
      savings: 0,
    });

  const [transactions,
    setTransactions] =
    useState([]);

  const fetchData =
    async () => {

      try {

        const summaryRes =
          await API.get(
            "/dashboard/summary"
          );

        const transRes =
          await API.get(
            "/transactions"
          );

        setSummary(
          summaryRes.data
        );

        setTransactions(
          transRes.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {
    fetchData();
  }, []);

  const pieData = {
    labels: [
      "Income",
      "Expense",
    ],

    datasets: [
      {
        data: [
          summary.income,
          summary.expense,
        ],

        backgroundColor: [
          "#10B981",
          "#EF4444",
        ],
      },
    ],
  };

  const barData = {
    labels: [
      "Income",
      "Expense",
      "Savings",
    ],

    datasets: [
      {
        label:
          "Financial Summary",

        data: [
          summary.income,
          summary.expense,
          summary.savings,
        ],

        backgroundColor: [
          "#10B981",
          "#EF4444",
          "#8B5CF6",
        ],
      },
    ],
  };

  return (
    <div
      style={{
        background:
          "#F8FAFC",
        minHeight:
          "100vh",
        padding: "30px",
      }}
    >
      <h1>
        Financial Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "25px",
        }}
      >

        <Card
          title="Income"
          value={`₹${summary.income}`}
          color="#10B981"
        />

        <Card
          title="Expense"
          value={`₹${summary.expense}`}
          color="#EF4444"
        />

        <Card
          title="Savings"
          value={`₹${summary.savings}`}
          color="#8B5CF6"
        />

        <Card
          title="Transactions"
          value={
            transactions.length
          }
          color="#2563EB"
        />

      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "1fr 1fr",
          gap: "20px",
          marginTop: "30px",
        }}
      >

        <div style={chartCard}>
          <h3>
            Income vs Expense
          </h3>

          <Pie
            data={pieData}
          />
        </div>

        <div style={chartCard}>
          <h3>
            Financial Overview
          </h3>

          <Bar
            data={barData}
          />
        </div>

      </div>
    </div>
  );
}

function Card({
  title,
  value,
  color,
}) {
  return (
    <div
      style={{
        background:
          color,
        color: "white",
        padding: "25px",
        borderRadius:
          "18px",
      }}
    >
      <h3>{title}</h3>

      <h1>{value}</h1>
    </div>
  );
}

const chartCard = {
  background: "white",
  padding: "25px",
  borderRadius: "18px",
  boxShadow:
    "0 4px 12px rgba(0,0,0,0.08)",
};

export default Dashboard;