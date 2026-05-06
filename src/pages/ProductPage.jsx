import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import RatingStars from '../components/RatingStars'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Товар не найден')
        }
        return response.json()
      })
      .then((data) => {
        setProduct(data)
      })
      .catch(() => {
        setError('Не удалось загрузить товар')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

  if (loading) return <p className="message">Загрузка товара...</p>
  if (error) return <p className="message error">{error}</p>
  if (!product) return <p className="message">Нет данных о товаре</p>

  return (
    <div className="page details-page">
      <div className="details-card">
        <h1 className="details-title">{product.title}</h1>

        <img
          className="details-image"
          src={product.image}
          alt={product.title}
        />

        <p className="details-text">
          <strong>Price:</strong> {product.price} $
        </p>

        <p className="details-text">
          <strong>Description:</strong> {product.description}
        </p>

        <RatingStars rate={product.rating.rate} />
      </div>

      <button className="back-button" onClick={() => navigate(-1)}>
        НАЗАД
      </button>
    </div>
  )
}