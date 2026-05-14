export function getUser() {
  return JSON.parse(localStorage.getItem('tg_user') || 'null')
}

export function saveUser(user) {
  localStorage.setItem('tg_user', JSON.stringify(user))
}

export function logoutUser() {
  localStorage.removeItem('tg_user')
  localStorage.removeItem('tg_bets')
}

export function createDemoUser(phone) {
  return {
    id: Date.now(),
    phone,
    name: 'MEMBER' + Math.floor(Math.random() * 9000 + 1000),
    balance: 152659.22,
    vip: 'VIP3'
  }
}
