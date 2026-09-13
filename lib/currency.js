export function formatPrice(amount) {
  if (typeof amount !== 'number') return ''
  return 'K' + amount.toLocaleString('en-ZM', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
