import { useState } from 'react'
import Header from './Header.jsx'
import BottomNav from './BottomNav.jsx'
import { createDepositRequest, demoGatewaySuccess, DEMO_UPI_ID } from './depositSupport.js'

export default function Deposit() {
  const [amount, setAmount] = useState(500)
  const [request, setRequest] = useState(null)

  function startDeposit() {
    if (!amount || amount < 1) return alert('Enter valid amount')
    setRequest(createDepositRequest(amount))
  }

  function demoSuccess() {
    const res = demoGatewaySuccess(amount)
    if (res.ok) alert('Demo payment success. Wallet credited.')
  }

  return (
    <div className="mobile">
      <Header back title="Deposit" />
      <div className="deposit-card">
        <h2>UPI Deposit</h2>
        <p>Production: UPI Gateway → webhook → backend verification → wallet credit.</p>
        <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter amount" />
        <button className="primary" onClick={startDeposit}>Create Deposit Request</button>
      </div>

      {request && (
        <div className="deposit-card">
          <h3>Deposit Request Created</h3>
          <p>Request ID: {request.id}</p>
          <p>UPI ID: {DEMO_UPI_ID}</p>
          <div className="qr">DEMO QR</div>
          <button className="primary" onClick={demoSuccess}>Demo Gateway Success</button>
        </div>
      )}

      <BottomNav />
    </div>
  )
}
