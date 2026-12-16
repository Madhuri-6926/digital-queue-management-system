
import { useState } from 'react'

function SearchToken() {
  const [tokenNumber, setTokenNumber] = useState('')
  const [customer, setCustomer] = useState(null)
  const [message, setMessage] = useState('')

  async function searchToken() {
    const token = tokenNumber.trim().toUpperCase()

    if (!token) {
      setMessage('Please enter a token number')
      setCustomer(null)
      return
    }

    try {
      const response = await fetch(
        `/api/queue/search/${encodeURIComponent(token)}`
      )

      if (!response.ok) {
        throw new Error('Token not found')
      }

      const data = await response.json()
      setCustomer(data)
      setMessage('')
    } catch (error) {
      setCustomer(null)
      setMessage(error.message)
    }
  }

  return (
    <div className="content-card">
      <h1>Search Token</h1>
      <p>Find a customer's queue details.</p>

      <input
        type="text"
        placeholder="Example: Q18"
        value={tokenNumber}
        onChange={(e) => setTokenNumber(e.target.value)}
      />

      <button onClick={searchToken}>Search</button>

      <p>{message}</p>

      {customer && (
        <div className="token-result">
          <h2>{customer.tokenNumber}</h2>
          <p>Customer: {customer.customerName}</p>
          <p>Position: {customer.position}</p>
          <p>Status: {customer.status}</p>
          <p>Waiting Time: {customer.waitingTime} minutes</p>
        </div>
      )}
    </div>
  )
}

export default SearchToken
