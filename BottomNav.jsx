import { Link } from 'react-router-dom'

export default function BottomNav() {
  return (
    <div className="bottom">
      <Link to="/">⌂<span>Home</span></Link>
      <Link to="/game">◌<span>Activity</span></Link>
      <div className="diamond">◆</div>
      <Link to="/wallet">▣<span>Wallet</span></Link>
      <Link to="/profile">●<span>Account</span></Link>
    </div>
  )
}
