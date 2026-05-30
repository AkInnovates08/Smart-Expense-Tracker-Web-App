const Transaction = require("../models/Transaction");

exports.getDashboardSummary = async (
  req,
  res
) => {
  try {

    const transactions =
      await Transaction.find();

    const income = transactions
      .filter(
        (item) =>
          item.type === "income"
      )
      .reduce(
        (acc, item) =>
          acc + item.amount,
        0
      );

    const expense = transactions
      .filter(
        (item) =>
          item.type === "expense"
      )
      .reduce(
        (acc, item) =>
          acc + item.amount,
        0
      );

    res.json({
      income,
      expense,
      savings:
        income - expense,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};