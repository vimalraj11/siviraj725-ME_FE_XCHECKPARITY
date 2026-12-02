import { useState } from 'react'

// Returns the message for the Check button, or the error when the input is not a whole number.
const getResult = (value) => {
  const text = value.trim()
  const n = Number(text)
  if (!text || !Number.isInteger(n)) return { type: 'error', message: 'Not a valid number!' }
  if (n % 2 === 0) return { type: 'success', message: `The number ${n} is even!` }
  return { type: 'error', message: `Oops, ${n} is odd!` }
}

export default function App() {
  const [value, setValue] = useState('')
  const [result, setResult] = useState(null)

  // Only check on submit, so nothing is shown while the user is still typing.
  const handleSubmit = (e) => {
    e.preventDefault()
    setResult(getResult(value))
  }

  return (
    <main className="app card">
      <h1 className="title">Even or Odd Checker</h1>
      <p className="muted">Enter a number and click Check.</p>

      <form className="check-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="number"
          placeholder="Enter a number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Check
        </button>
      </form>

      {result && <p className={`result ${result.type}`}>{result.message}</p>}
    </main>
  )
}
