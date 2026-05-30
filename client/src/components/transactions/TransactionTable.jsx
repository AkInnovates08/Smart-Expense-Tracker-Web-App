import { useState } from "react";

import API from "../../services/api";

import EditTransactionModal from "./EditTransactionModal";

function TransactionTable({
  transactions,
  fetchTransactions,
}) {

  const [selectedTransaction,
    setSelectedTransaction] =
    useState(null);

  const handleDelete =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Delete Transaction?"
        );

      if (!confirmDelete)
        return;

      try {

        await API.delete(
          `/transactions/${id}`
        );

        fetchTransactions();

      } catch (error) {

        console.log(error);

      }
    };

  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "16px",
        padding: "20px",
        boxShadow:
          "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Transaction History
      </h2>

      <div
        style={{
          overflowX: "auto",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse:
              "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background:
                  "#2563EB",
                color: "white",
              }}
            >
              <th style={thStyle}>
                Type
              </th>

              <th style={thStyle}>
                Category
              </th>

              <th style={thStyle}>
                Amount
              </th>

              <th style={thStyle}>
                Description
              </th>

              <th style={thStyle}>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>

            {transactions.map(
              (item) => (
                <tr
                  key={item._id}
                >
                  <td style={tdStyle}>
                    <span
                      style={{
                        background:
                          item.type ===
                          "income"
                            ? "#10B981"
                            : "#EF4444",

                        color:
                          "white",

                        padding:
                          "6px 10px",

                        borderRadius:
                          "20px",

                        fontSize:
                          "12px",
                      }}
                    >
                      {
                        item.type
                      }
                    </span>
                  </td>

                  <td style={tdStyle}>
                    {
                      item.category
                    }
                  </td>

                  <td style={tdStyle}>
                    ₹
                    {
                      item.amount
                    }
                  </td>

                  <td style={tdStyle}>
                    {
                      item.description
                    }
                  </td>

                  <td style={tdStyle}>

                    <button
                      onClick={() =>
                        setSelectedTransaction(
                          item
                        )
                      }
                      style={{
                        background:
                          "#2563EB",

                        color:
                          "white",

                        border:
                          "none",

                        padding:
                          "8px 12px",

                        borderRadius:
                          "8px",

                        cursor:
                          "pointer",

                        marginRight:
                          "8px",
                      }}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(
                          item._id
                        )
                      }
                      style={{
                        background:
                          "#EF4444",

                        color:
                          "white",

                        border:
                          "none",

                        padding:
                          "8px 12px",

                        borderRadius:
                          "8px",

                        cursor:
                          "pointer",
                      }}
                    >
                      Delete
                    </button>

                  </td>
                </tr>
              )
            )}

          </tbody>
        </table>
      </div>

      {selectedTransaction && (

        <EditTransactionModal
          transaction={
            selectedTransaction
          }
          fetchTransactions={
            fetchTransactions
          }
          onClose={() =>
            setSelectedTransaction(
              null
            )
          }
        />

      )}

    </div>
  );
}

const thStyle = {
  padding: "12px",
  textAlign: "left",
};

const tdStyle = {
  padding: "12px",
  borderBottom:
    "1px solid #E5E7EB",
};

export default TransactionTable;