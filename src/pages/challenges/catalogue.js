export const sizes = [5000, 10000, 25000, 50000, 100000, 200000]

const oneStep = [
  {
    name: 'Max',
    target: '10%',
    drawdown: '5%',
    daily: '3%',
    fees: [49, 95, 249, 495],
    addOns: [42, 82, 189, 377],
    leverage: 40,
  },
  { name: 'Turbo', target: '9%', drawdown: '3%', daily: '3%', fees: [25, 50, 125, 245, 450] },
  { name: 'Classic', target: '10%', drawdown: '6%', daily: '3%', fees: [60, 110, 275, 495, 999, 1998] },
  { name: 'Pro', target: '12%', drawdown: '5%', daily: '3%', fees: [45, 85, 185, 355, 699, 1399] },
]
const twoStep = [
  {
    name: 'Classic',
    target: '5% / 10%',
    drawdown: '8%',
    daily: '5%',
    fees: [50, 100, 250, 450, 749, 1499],
    trailing: true,
  },
]

export function productsFor(size, type, noLimit) {
  if (!size)
    return [
      {
        name: 'Free Trial',
        price: 0,
        size: 5000,
        type: '1-Step',
        target: '10%',
        drawdown: '6%',
        daily: '3%',
        split: 'No funding',
        leverage: 10,
        currency: 'USDC',
      },
    ]
  const tier = sizes.indexOf(size)
  return (type === '2-Step' ? twoStep : oneStep)
    .filter((product) => product.fees[tier] != null)
    .map((product) => {
      const addOn = product.addOns?.[tier] || 0
      return {
        ...product,
        type,
        size,
        leverage: product.leverage || 10,
        split: '80%',
        currency: product.name === 'Max' ? 'USD' : 'USDC',
        price: product.fees[tier] + (noLimit ? addOn : 0),
        addOn,
        daily: noLimit && addOn ? 'No limit' : product.daily,
      }
    })
}
