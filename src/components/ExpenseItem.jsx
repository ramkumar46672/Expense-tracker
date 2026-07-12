import React from 'react'

export default function ExpenseItem({ item, onRemove }) {
  return (
    <li className={`item ${item.type}`}>
      <div className="left">
        <div className="desc">{item.description}</div>
        <div className="meta">{item.date} • {item.type}</div>
      </div>
      <div className="right">
        <div className="amount">{item.type === 'expense' ? '-' : '+'}${item.amount.toFixed(2)}</div>
        <button className="del" onClick={() => onRemove(item.id)}>Delete</button>
      </div>
    </li>
  )
}
