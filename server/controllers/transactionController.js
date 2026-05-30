const Transaction = require("../models/Transaction");

// CREATE
exports.createTransaction = async (
  req,
  res
) => {
  try {
    const transaction =
      await Transaction.create({
        type: req.body.type,
        category:
          req.body.category,
        amount: req.body.amount,
        description:
          req.body.description,
      });

    res.status(201).json(
      transaction
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// READ
exports.getTransactions =
  async (req, res) => {
    try {
      const transactions =
        await Transaction.find().sort({
          createdAt: -1,
        });

      res.json(transactions);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

// UPDATE
exports.updateTransaction =
  async (req, res) => {
    try {
      const transaction =
        await Transaction.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      res.json(transaction);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

// DELETE
exports.deleteTransaction =
  async (req, res) => {
    try {
      await Transaction.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Transaction Deleted",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };