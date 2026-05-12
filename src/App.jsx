import Header from './components/Header'
import SummaryCards from './components/SummaryCard'
import TransactionTable from './components/TransactionTable'
import AddTransaction from './components/AddTransaction'
import MonthlySummary from './components/MonthlySummary'

function App() {
  const transactions = [
    {
      id: 1,
      title: 'Salary',
      amount: 50000,
      type: 'Income',
      date: '10 May 2026',
    },
    {
      id: 2,
      title: 'Groceries',
      amount: 2500,
      type: 'Expense',
      date: '09 May 2026',
    },
    {
      id: 3,
      title: 'Electricity Bill',
      amount: 1800,
      type: 'Expense',
      date: '08 May 2026',
    },
    {
      id: 4,
      title: 'Freelance Project',
      amount: 12000,
      type: 'Income',
      date: '07 May 2026',
    },
  ]

  const totalIncome = transactions
    .filter((item) => item.type === 'Income')
    .reduce((acc, item) => acc + item.amount, 0)

  const totalExpense = transactions
    .filter((item) => item.type === 'Expense')
    .reduce((acc, item) => acc + item.amount, 0)

  const balance = totalIncome - totalExpense

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <Header />

        <SummaryCards
          income={totalIncome}
          expense={totalExpense}
          balance={balance}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          <div className="lg:col-span-2">
            <TransactionTable transactions={transactions} />
          </div>

          <div>
            <AddTransaction />
          </div>
        </div>

        <MonthlySummary />
      </div>
    </div>
  )
}

export default App
