function Header() {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Expense Tracker Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your income and expenses easily.
        </p>
      </div>

      <button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg transition">
        + Add Transaction
      </button>
    </div>
  )
}

export default Header