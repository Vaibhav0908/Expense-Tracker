function SummaryCards({ income, expense, balance }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-green-500">
        <h2 className="text-lg font-semibold text-gray-600">
          Total Income
        </h2>

        <p className="text-3xl font-bold text-green-600 mt-3">
          ₹ {income}
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-red-500">
        <h2 className="text-lg font-semibold text-gray-600">
          Total Expense
        </h2>

        <p className="text-3xl font-bold text-red-600 mt-3">
          ₹ {expense}
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-blue-500">
        <h2 className="text-lg font-semibold text-gray-600">
          Current Balance
        </h2>

        <p className="text-3xl font-bold text-blue-600 mt-3">
          ₹ {balance}
        </p>
      </div>
    </div>
  )
}

export default SummaryCards