import { useEffect, useState } from 'react'
import io from 'socket.io-client'
import Header from './Header.jsx'
import BottomNav from './BottomNav.jsx'
import { getUser } from './authSupport.js'
import { saveBet, getBetHistory } from './gameSupport.js'

const socket = io('https://tiranga-backend.onrender.com')

function BetModal({ bet, onClose, onConfirm }) {
  const [amount, setAmount] = useState(10)
  if (!bet) return null

  return (
    <div className="modal-bg">
      <div className="modal">
        <h2>Place Bet</h2>
        <p>Selected: <b>{bet}</b></p>
        <div className="amounts">
          {[10, 50, 100, 500, 1000].map(v => <button className={amount === v ? 'active' : ''} onClick={() => setAmount(v)} key={v}>₹{v}</button>)}
        </div>
        <input type="number" value={amount} onChange={e => setAmount(Number(e.target.value))} />
        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button onClick={() => onConfirm(bet, amount)}>Confirm</button>
        </div>
      </div>
    </div>
  )
}

export default function Game() {
  const [timer, setTimer] = useState(30)
  const [result, setResult] = useState('-')
  const [bet, setBet] = useState(null)
  const [balance, setBalance] = useState(getUser()?.balance || 0)
  const [history, setHistory] = useState(getBetHistory())

  useEffect(() => {
    socket.on('timer', setTimer)
    socket.on('result', setResult)
    return () => {
      socket.off('timer')
      socket.off('result')
    }
  }, [])

  function confirmBet(selected, amount) {
    const res = saveBet(selected, amount, '20240304010734')
    if (!res.ok) return alert(res.message)
    setBalance(res.balance)
    setHistory(getBetHistory())
    setBet(null)
    alert('Bet placed successfully')
  }

  return (
    <div className="mobile">
      <Header back />
      <div className="wallet-card">
        <p>💳 Wallet balance</p>
        <h1>₹{balance.toLocaleString('en-IN')}</h1>
        <a href="/wallet">Withdraw</a><a className="outline" href="/deposit">Deposit</a>
      </div>
      <div className="notice">📣 welcome to tiranga!</div>
      <div className="tabs">
        {['Win Go 1Min','Win Go 3Min','Win Go 5Min','Win Go 10Min'].map((x,i)=><div className={i===0?'tab active':'tab'} key={x}>🕘<br/>{x}</div>)}
      </div>
      <div className="round">
        <div><button>▣ How to play</button><p>Win Go 1Min</p><p>🟠 🟠 🟢 🟠 🟠</p></div>
        <div><b>Time remaining</b><h1>00:{String(timer).padStart(2,'0')}</h1><p>20240304010734</p></div>
      </div>
      <div className="colors">
        <button onClick={() => setBet('Green')} className="green">Green</button>
        <button onClick={() => setBet('White')} className="white">White</button>
        <button onClick={() => setBet('Orange')} className="orange-btn">Orange</button>
      </div>
      <div className="nums">
        {[0,1,2,3,4,5,6,7,8,9].map(n => <button onClick={() => setBet(String(n))} className={n%2 ? 'num green-num' : 'num orange-num'} key={n}>{n}</button>)}
      </div>
      <div className="row-buttons"><button>Random</button><button className="active">X1</button><button>X5</button><button>X10</button><button>X20</button></div>
      <div className="big-small"><button onClick={() => setBet('Big')}>Big</button><button onClick={() => setBet('Small')}>Small</button></div>
      <div className="row-buttons"><button className="active">Game history</button><button>Chart</button><button>My history</button></div>
      <div className="result-box">Latest Result: <b>{result}</b></div>
      <div className="result-box">
        <h3>My Bets</h3>
        {history.map((h, i) => <p key={i}>{h.selected} — ₹{h.amount} — {h.time}</p>)}
      </div>
      <BetModal bet={bet} onClose={() => setBet(null)} onConfirm={confirmBet} />
      <BottomNav />
    </div>
  )
}
