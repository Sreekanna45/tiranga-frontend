import { useNavigate } from 'react-router-dom'
import BottomNav from './BottomNav.jsx'
import { getUser, logoutUser } from './authSupport.js'

export default function Profile() {
  const user = getUser()
  const navigate = useNavigate()

  function logout() {
    logoutUser()
    navigate('/login')
  }

  return (
    <div className="mobile">
      <div className="profile-head">
        <div className="avatar"></div>
        <div><h2>{user?.name} <span>{user?.vip}</span></h2><p>UID | {user?.id}</p><p>Phone: {user?.phone}</p></div>
      </div>
      <div className="profile-balance">
        <p>Total balance</p>
        <h1>₹{Number(user?.balance || 0).toLocaleString('en-IN')}</h1>
        <div><button>👛<span>ARWallet</span></button><button>💰<span>Deposit</span></button><button>💳<span>Withdraw</span></button><button>💎<span>VIP</span></button></div>
      </div>
      <div className="safe">☀️ <div><b>Safe</b><p>Daily safe income section</p></div><b>₹0.00 ❯</b></div>
      <div className="menu-grid">
        <div className="menu-card">📄<b> Bet</b><p>My betting history</p></div>
        <div className="menu-card">📗<b> Transaction</b><p>My transaction history</p></div>
        <div className="menu-card">📕<b> Deposit</b><p>My deposit history</p></div>
        <div className="menu-card">👛<b> Withdraw</b><p>My withdraw history</p></div>
      </div>
      <div className="list">
        <div>✉️ <span>Notification</span><b>31 ❯</b></div>
        <div>🎁 <span>Gifts</span><b>❯</b></div>
        <div>📊 <span>Game statistics</span><b>❯</b></div>
      </div>
      <button className="primary" onClick={logout}>Logout</button>
      <BottomNav />
    </div>
  )
}
