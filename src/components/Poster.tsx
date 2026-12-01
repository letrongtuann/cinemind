import { posterBg } from '../lib/ui'
import type { Movie } from '../types'

export function Poster({ movie }: { movie: Movie }) {
  if (movie.poster) {
    return <img className="poster" src={movie.poster} alt={movie.title} loading="lazy" />
  }
  // Chưa có ảnh: dùng gradient như trước
  return <div className="poster" style={{ background: posterBg(movie) }}>{movie.title}</div>
}