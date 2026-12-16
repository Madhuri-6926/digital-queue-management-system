
import { useEffect, useState } from 'react'

function QueueManagement() {
  const [customers, setCustomers] = useState([])
  const [message, setMessage] = useState('')

  async function loadCustomers() {
    try {
      const response = await fetch('/api/queue/all')

      if (!response.ok) {
        throw new Error('Unable to load queue')
      }

      const data = await response.json()
      setCustomers(data)
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function updateStatus(id, action) {
    try {
      const response = await fetch(`/api/queue/${action}/${id}`, {
        method: 'PUT'
      })

      if (!response.ok) {
        throw new Error(`Unable to ${action} customer`)
      }

      setMessage(
        action === 'complete'
          ? 'Customer completed successfully'
          : 'Customer cancelled successfully'
      )

      await loadCustomers()
    } catch (error) {
      setMessage(error.message)
    }
  }

  useEffect(() => {
    loadCustomers()
  }, [])

  return (
    <div>
      <h1>Queue Management</h1>
      <p>View and manage all customer tokens.</p>

      <button onClick={loadCustomers}>Refresh Queue</button>

      <p>{message}</p>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Token</th>
              <th>Customer</th>
              <th>Position</th>
              <th>Status</th>
              <th>Waiting Time</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.tokenNumber}</td>
                <td>{customer.customerName}</td>
                <td>{customer.position}</td>
                <td>{customer.status}</td>
                <td>{customer.waitingTime} min</td>
                <td>
                  {(customer.status === 'WAITING' ||
  customer.status === 'SERVING') && (
  <button
    onClick={() =>
      updateStatus(customer.id, 'complete')
    }
  >
    Complete
  </button>
)}

{customer.status === 'WAITING' && (
  <button
    onClick={() =>
      updateStatus(customer.id, 'cancel')
    }
  >
    Cancel
  </button>
)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default QueueManagement
