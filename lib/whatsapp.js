import { formatPrice } from './currency'

// Builds a formatted order message and returns a wa.me link.
// customer = { name, phone, address, payment }
// items = cart items array from CartContext
export function buildWhatsAppOrderLink(customer, items, total) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER

  const lines = items.map((item) => {
    const variant = [item.size, item.color].filter(Boolean).join(' / ')
    const variantText = variant ? ' (' + variant + ')' : ''
    return '- ' + item.name + variantText + ' x' + item.quantity + ' - ' + formatPrice(item.price * item.quantity)
  })

  const message = [
    'New order, Tadix Artz',
    '',
    'Name: ' + customer.name,
    'Phone: ' + customer.phone,
    'Delivery: ' + customer.address,
    '',
    'Items:',
    ...lines,
    '',
    'Total: ' + formatPrice(total),
    '',
    'Payment: ' + customer.payment,
  ].join('\n')

  const encoded = encodeURIComponent(message)
  return 'https://wa.me/' + number + '?text=' + encoded
}
