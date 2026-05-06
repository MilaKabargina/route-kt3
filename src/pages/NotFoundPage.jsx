import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="page not-found-page">
      <h1>404</h1>
      <p>Страница не найдена</p>

      <Link className="go-products-button" to="/products">
        Перейти к товарам
      </Link>
    </div>
  )
}