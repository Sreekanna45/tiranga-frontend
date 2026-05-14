import Header from './Header.jsx'
import BottomNav from './BottomNav.jsx'
import { getUser } from './authSupport.js'

export default function Wallet() {
  const user = getUser()

  return (
    <div className="mobile">
      <Header back title="Wallet" />
      <div className="wallet-head">
        💼<h1>₹{Number(user?.balance || 0).toLocaleString('en-IN')}</h1><p>Total balance</p>
      </div>
      <div className="panel">
        <h3>Main wallet</h3>
        <p>Balance: ₹{Number(user?.balance || 0).toLocaleString('en-IN')}</p>
        <div className="wallet-actions">
          <button onClick={() => location.href='/deposit'}>💰<b>Deposit</b></button>
          <button>💳<b>Withdraw</b></button>
          <button>📕<b>Deposit history</b></button>
          <button>👛<b>Withdraw history</b></button>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
