import { productsFor, sizes } from './catalogue'
export function offerSelection(search = window.location.search) {
  const params = new URLSearchParams(search)
  const amount = Number(params.get('size'))
  const size = params.get('size') === '0' ? 0 : sizes.includes(amount) ? amount : 25000
  const phase = size && params.get('phase') === '2-Step' ? '2-Step' : '1-Step'
  const offers = productsFor(size, phase, false)
  const product = offers.find((p) => p.name === params.get('product')) || offers[0]
  return {
    size,
    phase,
    choice: product.name,
    noLimit: product.name === 'Max' && params.get('noLimit') === '1',
  }
}
