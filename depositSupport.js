import { creditWallet } from './walletSupport.js'

export const DEMO_UPI_ID = 'merchant@upi'

export function createDepositRequest(amount) {
  const request = {
    id: 'DEP' + Date.now(),
    amount: Number(amount),
    status: 'created',
    gateway: 'YOUR_OWN_UPI_GATEWAY',
    createdAt: new Date().toISOString()
  }

  localStorage.setItem('last_deposit_request', JSON.stringify(request))
  return request
}

export function demoGatewaySuccess(amount) {
  return creditWallet(Number(amount))
}
