
import { useEffect, useState } from 'react'

function Receptionist() {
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

 

async function serveNext() {
  try {
    const response = await fetch('/api/queue/serve-next', {
      method: 'PUT'
    })

    const resultText = await response.text()

    if (!response.ok) {
      let errorMessage = resultText

      try {
        const errorData = JSON.parse(resultText)

        errorMessage =
          errorData.message ||
          errorData.error ||
          resultText
      } catch {
        // Backend returned plain text
      }

      setMessage(errorMessage)
      return
    }

    if (resultText.trim()) {
      const result = JSON.parse(resultText)

      setMessage(
        `Now serving ${result.tokenNumber} - ${result.customerName}`
      )
    } else {
      setMessage('No waiting customers available')
    }

    await loadCustomers()

  } catch (error) {
    setMessage('Unable to connect to the server')
  }
}


  useEffect(() => {
    loadCustomers()
  }, [])

  const servingCustomer = customers.find(
    (customer) => customer.status === 'SERVING'
  )

  return (
    <div className="content-card">
      <h1>Receptionist Panel</h1>
      <p>Manage customer service.</p>

      <div className="token-result">
        <h2>Currently Serving</h2>

        {servingCustomer ? (
          <>
            <h3>{servingCustomer.tokenNumber}</h3>
            <p>{servingCustomer.customerName}</p>
          </>
        ) : (
          <p>No customer is currently being served.</p>
        )}
      </div>

      <button onClick={serveNext}>Serve Next Customer</button>

      <button onClick={loadCustomers}>Refresh</button>

      <p>{message}</p>
    </div>
  )
}

export default Receptionist
