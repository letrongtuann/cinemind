import { score } from '../lib/score'
import type { Movie, Ratings } from '../types'
import { Poster } from './Poster'

interface Props {
  movie: Movie
  ratings: Ratings
  note?: string // ghi đè lý do (dùng cho hàng “Xu hướng”)
  onOpen: (id: number) => void
}

export function MovieCard({ movie, ratings, note, onOpen }: Props) {
  const { match, reason } = score(movie, ratings)
  const mine = ratings[movie.id] // số sao bạn đã chấm, hoặc undefined

  return (
    <button className="card" onClick={() => onOpen(movie.id)} aria-label={`${movie.title}, hợp ${match}%`}>
      <Poster movie={movie} />
      <div className="meta">
        <span>★ {movie.rating.toFixed(1)}</span>
        <span>{movie.year}</span>
      </div>
      <div className="stub">
        {mine ? (
          <><b>{mine}★</b><span>Bạn đã chấm phim này</span></>
        ) : (
          <><b>{match}%</b><span>{note ?? reason}</span></>
        )}
      </div>
    </button>
  )
}