import React from 'react'
import ExpenseItem from './ExpenseItem'

export default function ExpenseList({ items, onRemove }) {
  if (!items || items.length === 0) return <p className="empty">No transactions yet.</p>

  return (
    <ul className="list">
      {items.map((item) => (
        <ExpenseItem key={item.id} item={item} onRemove={onRemove} />
      ))}
    </ul>
  )
}
