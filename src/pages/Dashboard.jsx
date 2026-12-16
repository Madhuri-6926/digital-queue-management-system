
import { useEffect, useState } from 'react'

function Dashboard() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    waitingCustomers: 0,
    servingCustomers: 0,
    completedCustomers: 0,
    cancelledCustomers: 0
  })

  const [message, setMessage] = useState('')

  async function loadDashboard() {
    try {
      const response = await fetch('/api/queue/dashboard')

      if (!response.ok) {
        throw new Error('Unable to load dashboard')
      }

      const data = await response.json()
      setStats(data)
      setMessage('Dashboard updated successfully')
    } catch (error) {
      setMessage(error.message)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  const cards = [
    { label: 'Total Customers', value: stats.totalCustomers },
    { label: 'Waiting', value: stats.waitingCustomers },
    { label: 'Serving', value: stats.servingCustomers },
    { label: 'Completed', value: stats.completedCustomers },
    { label: 'Cancelled', value: stats.cancelledCustomers }
  ]

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Overview of queue activities</p>

      <div className="stats-grid">
        {cards.map((card) => (
          <div className="stat-card" key={card.label}>
            <h3>{card.label}</h3>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>

      <button onClick={loadDashboard}>Refresh Dashboard</button>
      <p>{message}</p>
    </div>
  )
}

export default Dashboard