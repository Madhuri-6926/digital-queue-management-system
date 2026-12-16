
import { useState } from 'react'

function JoinQueue() {
  const [customerName, setCustomerName] = useState('')
  const [token, setToken] = useState(null)
  const [message, setMessage] = useState('')

  async function joinQueue() {
    if (!customerName.trim()) {
      setMessage('Please enter customer name')
      return
    }

    try {
      const response = await fetch(
        `/api/queue/join?customerName=${encodeURIComponent(customerName.trim())}`,
        { method: 'POST' }
      )

      if (!response.ok) {
        throw new Error('Unable to join queue')
      }

      const data = await response.json()

      setToken(data)
      setCustomerName('')
      setMessage('Successfully joined the queue')
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <div className="content-card">
      <h1>Join Queue</h1>
      <p>Register a customer and generate a queue token.</p>

      <input
        type="text"
        placeholder="Enter customer name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />

      <button onClick={joinQueue}>Get Token</button>

      <p>{message}</p>

      {token && (
        <div className="token-result">
          <h2>Your Token: {token.tokenNumber}</h2>
          <p>Customer: {token.customerName}</p>
          <p>Queue Position: {token.position}</p>
          <p>Estimated Waiting Time: {token.waitingTime} minutes</p>
        </div>
      )}
    </div>
  )
}

export default JoinQueue
