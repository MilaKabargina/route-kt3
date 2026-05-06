import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import RatingStars from '../components/RatingStars'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Ошибка загрузки товаров')
        }
        return response.json()
      })
      .then((data) => {
        setProducts(data)
      })
      .catch(() => {
        setError('Не удалось загрузить товары')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (loading) return <p className="message">Загрузка товаров...</p>
  if (error) return <p className="message error">{error}</p>

  return (
    <div className="page">
      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <Link className="product-title" to={`/product/${product.id}`}>
              {product.title}
            </Link>

            <RatingStars rate={product.rating.rate} />
          </div>
        ))}
      </div>
    </div>
  )
}