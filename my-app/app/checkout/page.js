// app/checkout/page.js
import CheckoutPage from '../components/checkout/CheckoutPage'

export const metadata = {
  title: 'Checkout - TechStore',
  description: 'Complete your purchase securely with our encrypted checkout process.',
}

export default function Checkout() {
  return <CheckoutPage />
}