// app/cart/page.js
import CartPage from '../components/cart/CartPage'

export const metadata = {
  title: 'Shopping Cart - TechStore',
  description: 'Review your selected items and proceed to checkout.',
}

export default function Cart() {
  return <CartPage />
}