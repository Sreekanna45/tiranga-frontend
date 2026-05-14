import { Link } from 'react-router-dom'
import Header from './Header.jsx'
import BottomNav from './BottomNav.jsx'

export default function Home() {
  const cards = [
    ['🏆','Popular','blue'], ['🎟️','Lottery','pink'], ['🎰','Casino','orange'],
    ['🍒','Slots','purple'], ['🏏','Sports','gold'], ['🎮','Original','cyan']
  ]

  return (
    <div className="mobile">
      <Header />
      <div className="hero">
        <div className="pig">🐷</div>
        <div><h1>Lucky “10 DAYS”<br/>of INTEREST</h1><p>Tiranga special rewards</p></div>
      </div>
      <div className="notice">📣 welcome to tiranga! 📢</div>
      <div className="grid3">
        {cards.map((c, i) => <div className={'cat ' + c[2]} key={i}><span>{c[0]}</span><b>{c[1]}</b></div>)}
      </div>
      <div className="section"><b>Lottery</b><button>All ❯</button></div>
      <div className="lottery">
        <Link to="/game" className="lot-card"><h2>Win Go</h2><p>🟢 🟠 🟢</p><button>GO →</button></Link>
        <div className="lot-card"><h2>K3</h2><p>🎲 🎲</p><button>GO →</button></div>
        <div className="lot-card"><h2>5D</h2><p>🔢</p><button>GO →</button></div>
        <div className="lot-card"><h2>Trx Win Go</h2><p>💎</p><button>GO →</button></div>
      </div>
      <BottomNav />
    </div>
  )
}
