import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Balance from './components/Balance'
import AddExpenseForm from './components/AddExpenseForm'
import ExpenseList from './components/ExpenseList'

const STORAGE_KEY = 'expense-tracker:items'

export default function App() {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = (item) => setItems((prev) => [item, ...prev])
  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id))

  return (
    <div className="container">
      <Header />
      <Balance items={items} />
      <AddExpenseForm onAdd={addItem} />
      <ExpenseList items={items} onRemove={removeItem} />
    </div>
  )
}
