// Sample identities keep leaderboard exploration independent of real accounts.
const names = [
  'PolarHeron',
  'CopperOcelot',
  'OrbitLynx',
  'Redwood',
  'Juniper',
  'Nightjar',
  'Cliffside',
  'AmberDawn',
  'Solstice',
  'SeaGlass',
  'EveningSwift',
  'Veridian',
  'Cloudfin',
  'Mica',
  'Westward',
  'Sparrow',
  'Hemlock',
  'SilverFern',
  'Luna',
  'Meridian',
  'Raven',
  'BlueGrove',
  'Willow',
  'Nova',
  'NorthernGull',
  'Cedar',
]
const amounts = [
  16771.49, 14449.58, 13604.53, 12526.91, 12181.99, 11726.84, 11110.27, 10611.24, 9854.5, 9678.32, 9290,
  8212, 7500, 6940, 6133, 5762, 5251, 4822, 4371, 3912, 3630, 3342, 3115, 2922, 2640, 2201,
]
const points = [2105546, 1532374, 1477038, 1330178, 1168401, 1106107, 1063519, 1040200, 966764, 914132]
export const traders = names.map((name, index) => {
  const paid = amounts[index]
  const payouts = [7, 12, 8, 5, 1, 3, 8, 1, 4, 3][index % 10]
  const spent = index % 3 === 0 ? Math.round(paid * 0.18) : null
  return {
    name,
    points: points[index] ?? Math.max(0, 900000 - index * 14560),
    paid,
    spent,
    net: spent == null ? null : paid - spent,
    payouts,
    largest: Math.round(Math.min(paid, (paid / payouts) * 1.15) * 100) / 100,
    daysAgo: 1 + (index % 9),
    color: ['#2d9c6a', '#cd922d', '#447db1', '#995931'][index % 4],
  }
})
export const periods = [
  'December',
  'November',
  'October',
  'September',
  'August',
  'July',
  'June',
  'All time',
]
export function periodFactor(period) {
  return period === 'All time' ? 3.14 : 1 - Math.max(0, periods.indexOf(period)) * 0.085
}
