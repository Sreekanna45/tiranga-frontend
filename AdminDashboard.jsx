import { Link } from 'react-router-dom'
import { adminStats, demoUsers, demoTransactions, numberStats } from './adminDataSupport.js'

export default function AdminDashboard({ role }) {
  return (
    <div className="admin">
      <aside className="sidebar">
        <h2>7iranga Admin</h2>
        <b>{role}</b>
        <Link to="/">User App</Link>
        <button>Dashboard</button>
        <button>Members</button>
        <button>Deposits</button>
        <button>Withdrawals</button>
        <button>Bet History</button>
        <button>Gateway Logs</button>
      </aside>

      <main className="main">
        <h1>{role} Dashboard</h1>

        <div className="cards">
          <div className="card"><p>Total Users</p><h2>{adminStats.totalUsers}</h2></div>
          <div className="card"><p>Total Deposits</p><h2>{adminStats.totalDeposits}</h2></div>
          <div className="card"><p>Total Withdrawals</p><h2>{adminStats.totalWithdrawals}</h2></div>
          <div className="card"><p>Total Bets</p><h2>{adminStats.totalBets}</h2></div>
        </div>

        <section className="admin-section">
          <h2>Member Controls</h2>
          <div className="table">
            {demoUsers.map(u => (
              <div className="admin-row" key={u.id}>
                <span>{u.id}</span><b>{u.name}</b><span>{u.phone}</span><span>{u.balance}</span><span>{u.status}</span>
                <button>Edit</button><button className="danger">Delete</button><button>Block</button>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-section">
          <h2>Deposit & Withdrawal Controls</h2>
          <div className="table">
            {demoTransactions.map((t, i) => (
              <div className="admin-row small" key={i}>
                <b>{t.user}</b><span>{t.type}</span><span>{t.amount}</span><span>{t.status}</span>
                <button>Approve</button><button className="danger">Reject</button>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-section">
          <h2>Total Number Bets</h2>
          <div className="number-stats">
            {numberStats.map(s => <div key={s.number}><b>{s.number}</b><span>{s.bets} bets</span><small>{s.amount}</small></div>)}
          </div>
        </section>
      </main>
    </div>
  )
}
