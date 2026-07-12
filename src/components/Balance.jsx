import React from 'react'

export default function Balance({ items }) {
  const income = items.filter((i) => i.type === 'income').reduce((s, i) => s + i.amount, 0)
  const expense = items.filter((i) => i.type === 'expense').reduce((s, i) => s + i.amount, 0)
  const total = income - expense

  return (
    <section className="balance">
      <div className="b-left">
        <h3>Balance</h3>
        <div className="b-amount">${total.toFixed(2)}</div>
      </div>
      <div className="b-right">
        <div className="b-item">
          <div className="label">Income</div>
          <div className="value income">${income.toFixed(2)}</div>
        </div>
        <div className="b-item">
          <div className="label">Expenses</div>
          <div className="value expense">${expense.toFixed(2)}</div>
        </div>
      </div>
    </section>
  )
}
