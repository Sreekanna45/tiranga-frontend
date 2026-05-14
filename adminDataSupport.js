export const adminStats = {
  totalUsers: '12,480',
  totalDeposits: '₹48.2L',
  totalWithdrawals: '₹31.4L',
  totalBets: '₹92.8L'
}

export const demoUsers = [
  { id: 4951, name: 'MEMBERNNGYKPIJ', phone: '98xxxx2210', balance: '₹152,659.22', status: 'Active' },
  { id: 4952, name: 'USER9081', phone: '91xxxx4588', balance: '₹8,240.00', status: 'Active' },
  { id: 4953, name: 'PLAYER777', phone: '88xxxx9201', balance: '₹42,100.00', status: 'Blocked' }
]

export const demoTransactions = [
  { user: 'MEMBERNNGYKPIJ', type: 'Deposit', amount: '₹10,000', status: 'Pending' },
  { user: 'PLAYER777', type: 'Withdraw', amount: '₹4,500', status: 'Pending' },
  { user: 'USER9081', type: 'Deposit', amount: '₹2,000', status: 'Approved' }
]

export const numberStats = Array.from({ length: 10 }, (_, n) => ({
  number: n,
  bets: 10 + n * 3,
  amount: '₹' + ((n + 1) * 1200).toLocaleString('en-IN')
}))
