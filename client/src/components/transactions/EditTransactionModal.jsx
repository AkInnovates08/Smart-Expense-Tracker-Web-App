import { useState } from "react";
import API from "../../services/api";

function EditTransactionModal({
  transaction,
  fetchTransactions,
  onClose,
}) {
  const [formData, setFormData] =
    useState({
      type: transaction.type,
      category: transaction.category,
      amount: transaction.amount,
      description:
        transaction.description,
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(
        `/transactions/${transaction._id}`,
        formData
      );

      fetchTransactions();

      onClose();

      alert(
        "Transaction Updated"
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background:
          "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent:
          "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background:
            "white",
          padding: "25px",
          borderRadius:
            "15px",
          width: "400px",
        }}
      >
        <h2>
          Edit Transaction
        </h2>

        <form
          onSubmit={
            handleSubmit
          }
        >
          <input
            type="text"
            name="category"
            value={
              formData.category
            }
            onChange={
              handleChange
            }
            style={{
              width: "100%",
              padding:
                "10px",
              marginBottom:
                "10px",
            }}
          />

          <input
            type="number"
            name="amount"
            value={
              formData.amount
            }
            onChange={
              handleChange
            }
            style={{
              width: "100%",
              padding:
                "10px",
              marginBottom:
                "10px",
            }}
          />

          <input
            type="text"
            name="description"
            value={
              formData.description
            }
            onChange={
              handleChange
            }
            style={{
              width: "100%",
              padding:
                "10px",
              marginBottom:
                "10px",
            }}
          />

          <button
            type="submit"
          >
            Update
          </button>

          <button
            type="button"
            onClick={
              onClose
            }
            style={{
              marginLeft:
                "10px",
            }}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditTransactionModal;