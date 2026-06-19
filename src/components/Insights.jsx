import { useFinance }
from "../context/FinanceContext";

function Insights() {

  const { expenses } =
    useFinance();

  const categoryTotals = {};

  expenses.forEach((expense) => {

    categoryTotals[
      expense.category
    ] =
      (categoryTotals[
        expense.category
      ] || 0) +
      Number(expense.amount);

  });

  const highestCategory =
    Object.entries(
      categoryTotals
    ).sort(
      (a, b) =>
        b[1] - a[1]
    )[0];

  const totalExpense =
    expenses.reduce(
      (sum, item) =>
        sum +
        Number(item.amount),
      0
    );

  const avgExpense =
    expenses.length
      ? (
          totalExpense /
          expenses.length
        ).toFixed(2)
      : 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-8">

      <h2 className="text-2xl font-bold mb-4">
        Expense Insights
      </h2>

      <p>
        Highest Spending Category:
      </p>

      <h3 className="font-bold text-red-500">
        {highestCategory
          ? highestCategory[0]
          : "N/A"}
      </h3>

      <p className="mt-4">
        Average Expense:
        ₹{avgExpense}
      </p>

    </div>
  );
}

export default Insights;