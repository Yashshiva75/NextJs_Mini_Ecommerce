// app/layout.js
import './globals.css'
import { CartProvider } from '../app/context/CartContext'
import Header from '../app/components/ui/Header'

export const metadata = {
  title: 'TechStore - Premium Tech Products',
  description: 'Discover our latest collection of premium tech products including headphones, smartwatches, and more.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>
          <div className="min-h-screen bg-gray-100">
            <Header />
            <main>{children}</main>
          </div>
        </CartProvider>
      </body>
    </html>
  )
}