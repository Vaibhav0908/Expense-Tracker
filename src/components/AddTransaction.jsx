function AddTransaction() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Add New Transaction
      </h2>

      <form className="space-y-4">
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Title
          </label>

          <input
            type="text"
            placeholder="Enter title"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Amount
          </label>

          <input
            type="number"
            placeholder="Enter amount"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Type
          </label>

          <select className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500">
            <option>Income</option>
            <option>Expense</option>
          </select>
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition">
          Add Transaction
        </button>
      </form>
    </div>
  )
}

export default AddTransaction