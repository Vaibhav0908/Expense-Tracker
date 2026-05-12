function TransactionTable({ transactions }) {
    return (
        <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                    Recent Transactions
                </h2>
                <input
                    type="text"
                    placeholder="Search"
                    className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div >

            <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-left">
                            <th className="p-4">Title</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {transactions.map((item) => (
                            <tr
                                key={item.id}
                                className="border-b hover:bg-gray-50 transition"
                            >
                                <td className="p-4 font-medium text-gray-700">
                                    {item.title}
                                </td>

                                <td className="p-4 text-gray-500">{item.date}</td>

                                <td className="p-4">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium ${item.type === 'Income'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-red-100 text-red-700'
                                            }`}
                                    >
                                        {item.type}
                                    </span>
                                </td>

                                <td
                                    className={`p-4 font-semibold ${item.type === 'Income'
                                        ? 'text-green-600'
                                        : 'text-red-600'
                                        }`}
                                >
                                    ₹ {item.amount}
                                </td>

                                <td className="p-4">
                                    <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div >
    )
}

export default TransactionTable