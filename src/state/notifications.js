export function getNotices(state) {
  if (Array.isArray(state.notifications)) return state.notifications
  const notices = []
  for (const trial of state.accounts.filter(a => a.stage === 'Trial' && a.createdAt)) {
    for (const title of ['Payment successful', 'Challenge activated']) {
      notices.push({ id: trial.id + title, title, at: trial.createdAt, read: !!state.readWelcome })
    }
  }
  return [...notices, { id: 'welcome', title: 'Welcome to AURGATE!', read: !!state.readWelcome }]
}

export function activationNotices(state, accounts) {
  return [...accounts.flatMap(a => ['Payment successful', 'Challenge activated'].map(title =>
    ({ id: a.id + title, title, at: a.createdAt || Date.now(), read: false }))), ...getNotices(state)]
}
