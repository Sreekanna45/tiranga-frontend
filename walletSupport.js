import { getUser, saveUser } from './authSupport.js'

export function debitWallet(amount) {
  const user = getUser()
  if (!user) return { ok: false, message: 'Login required' }
  if (amount <= 0) return { ok: false, message: 'Invalid amount' }
  if (user.balance < amount) return { ok: false, message: 'Low balance' }
  user.balance = Number((user.balance - amount).toFixed(2))
  saveUser(user)
  return { ok: true, balance: user.balance }
}

export function creditWallet(amount) {
  const user = getUser()
  if (!user) return { ok: false, message: 'Login required' }
  user.balance = Number((user.balance + Number(amount)).toFixed(2))
  saveUser(user)
  return { ok: true, balance: user.balance }
}
