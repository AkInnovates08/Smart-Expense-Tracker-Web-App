import {
  useEffect,
  useState,
} from "react";

import API from "../services/api";

import TransactionForm from "../components/transactions/TransactionForm";
import TransactionTable from "../components/transactions/TransactionTable";

function Transactions() {
  const [transactions,
    setTransactions] =
    useState([]);

  const [search,
    setSearch] =
    useState("");

  const [filterType,
    setFilterType] =
    useState("all");

  const fetchTransactions =
    async () => {
      try {
        const response =
          await API.get(
            "/transactions"
          );

        setTransactions(
          response.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const filteredTransactions =
    transactions.filter(
      (item) => {
        const searchMatch =
          item.category
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const typeMatch =
          filterType ===
          "all"
            ? true
            : item.type ===
              filterType;

        return (
          searchMatch &&
          typeMatch
        );
      }
    );

  return (
    <div
      style={{
        background:
          "#F3F4F6",
        minHeight:
          "100vh",
        padding: "30px",
      }}
    >
      <h1>
        Transaction Management
      </h1>

      <TransactionForm
        fetchTransactions={
          fetchTransactions
        }
      />

      <div
        style={{
          display: "flex",
          gap: "10px",
          margin:
            "20px 0",
        }}
      >
        <input
          type="text"
          placeholder="Search Category"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            padding:
              "12px",
            borderRadius:
              "8px",
          }}
        />

        <select
          value={filterType}
          onChange={(e) =>
            setFilterType(
              e.target.value
            )
          }
          style={{
            padding:
              "12px",
            borderRadius:
              "8px",
          }}
        >
          <option value="all">
            All
          </option>

          <option value="income">
            Income
          </option>

          <option value="expense">
            Expense
          </option>
        </select>
      </div>

      <TransactionTable
        transactions={
          filteredTransactions
        }
        fetchTransactions={
          fetchTransactions
        }
      />
    </div>
  );
}

export default Transactions;