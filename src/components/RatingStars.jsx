export default function RatingStars({ rate = 0 }) {
  const roundedRate = Math.round(rate)
  const totalStars = 5

  return (
    <div className="stars">
      {Array.from({ length: totalStars }, (_, index) => (
        <span
          key={index}
          className={index < roundedRate ? 'star filled' : 'star empty'}
        >
          ★
        </span>
      ))}
    </div>
  )
}