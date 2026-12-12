export const base = import.meta.env.BASE_URL.replace(/\/$/, '')
export const hrefFor = path => base + path
