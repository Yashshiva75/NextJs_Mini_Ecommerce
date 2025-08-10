// app/page.js
import ProductListing from '../app/components/product/ProductListings'
import productsData from '../app/components/data/products.json'

export const metadata = {
  title: 'TechStore - Premium Tech Products',
  description: 'Browse our collection of premium headphones, smartwatches, speakers, and gaming accessories.',
}

export default function Home() {
  return <ProductListing products={productsData} />
}