function MonthlySummary() {
  return (
    <div className="mt-8 bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Monthly Summary
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-green-100 p-4 rounded-xl">
          <h3 className="font-semibold text-green-700">Food</h3>
          <p className="text-xl font-bold mt-2">₹ 4,500</p>
        </div>

        <div className="bg-blue-100 p-4 rounded-xl">
          <h3 className="font-semibold text-blue-700">Shopping</h3>
          <p className="text-xl font-bold mt-2">₹ 7,200</p>
        </div>

        <div className="bg-yellow-100 p-4 rounded-xl">
          <h3 className="font-semibold text-yellow-700">Bills</h3>
          <p className="text-xl font-bold mt-2">₹ 3,800</p>
        </div>

        <div className="bg-red-100 p-4 rounded-xl">
          <h3 className="font-semibold text-red-700">Travel</h3>
          <p className="text-xl font-bold mt-2">₹ 6,000</p>
        </div>
      </div>
    </div>
  )
}

export default MonthlySummary