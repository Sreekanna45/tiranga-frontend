import { debitWallet } from './walletSupport.js'

export function saveBet(selected, amount, roundId) {
  const debit = debitWallet(amount)
  if (!debit.ok) return debit

  const bets = JSON.parse(localStorage.getItem('tg_bets') || '[]')
  const bet = {
    selected,
    amount,
    roundId,
    status: 'pending',
    time: new Date().toLocaleString()
  }

  localStorage.setItem('tg_bets', JSON.stringify([bet, ...bets].slice(0, 20)))
  return { ok: true, bet, balance: debit.balance }
}

export function getBetHistory() {
  return JSON.parse(localStorage.getItem('tg_bets') || '[]')
}
