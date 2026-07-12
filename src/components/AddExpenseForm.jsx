import React, { useState } from 'react'

export default function AddExpenseForm({ onAdd }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))

  const submit = (e) => {
    e.preventDefault()
    if (!description || !amount) return
    const amt = parseFloat(amount)
    if (Number.isNaN(amt)) return

    const item = {
      id: Date.now(),
      description: description.trim(),
      amount: Math.abs(amt),
      type,
      date,
    }

    onAdd(item)
    setDescription('')
    setAmount('')
    setType('expense')
    setDate(new Date().toISOString().slice(0, 10))
  }

  return (
    <form className="form" onSubmit={submit}>
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        type="number"
        step="0.01"
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  )
}
