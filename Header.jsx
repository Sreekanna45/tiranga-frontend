import { Link, useNavigate } from 'react-router-dom'

export default function Header({ back = false, title = '' }) {
  const navigate = useNavigate()
  return (
    <div className="top">
      {back ? <button className="back" onClick={() => navigate(-1)}>‹</button> : <div className="brand"><b>7</b>iranga</div>}
      {title && <h2>{title}</h2>}
      <Link className="icon-btn" to="/profile">✉️</Link>
    </div>
  )
}
