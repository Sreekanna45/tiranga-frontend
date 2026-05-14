import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { createDemoUser, saveUser } from './authSupport.js'

export default function Login() {
  const [phone, setPhone] = useState('')
  const navigate = useNavigate()

  function submit() {
    if (!phone.trim()) return alert('Enter phone number')
    saveUser(createDemoUser(phone))
    navigate('/')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand big"><b>7</b>iranga</div>
        <h1>Login</h1>
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone number" />
        <input type="password" placeholder="Password" />
        <button className="primary" onClick={submit}>Login</button>
        <Link to="/signup">Create account</Link>
        <Link to="/admin-login">Admin login</Link>
      </div>
    </div>
  )
}
