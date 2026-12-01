import { useEffect, useRef } from 'react'
import { score } from '../lib/score'
import type { Movie, Ratings } from '../types'
import { Poster } from './Poster'

interface Props {
  movie: Movie
  ratings: Ratings
  saved: boolean
  onRate: (n: number) => void
  onToggleWatch: () => void
  onClose: () => void
}

export function MovieModal({ movie: m, ratings, saved, onRate, onToggleWatch, onClose }: Props) {
  const { match, reason } = score(m, ratings)
  const closeBtn = useRef<HTMLButtonElement>(null)

  // Khi mở: khoá cuộn trang phía sau và đưa focus vào nút đóng
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => { document.body.style.overflow = '' }
  }, [])

  // Phím Esc để đóng
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="ov" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="md" role="dialog" aria-modal="true" aria-label="Chi tiết phim">
        <button className="x" ref={closeBtn} onClick={onClose} aria-label="Đóng">×</button>
        <div className="mp">
          <Poster movie={m} />
        </div>
        <div className="mc">
          <h2>{m.title}</h2>
          <div className="meta" style={{ margin: 0 }}>
            <span>★ {m.rating.toFixed(1)}</span>
            <span>{m.year}</span>
            <span>{m.genres.join(', ')}</span>
          </div>
          <p>{m.overview}</p>

          <div className="stub">
            <strong>Vì sao phim này được gợi ý?</strong>
            <span>{reason}</span>
            <div className="bar"><i style={{ width: `${match}%` }} /></div>
            <span>Độ phù hợp với bạn: {match}%</span>
          </div>

          <div>
            <div style={{ fontSize: 13, color: 'var(--mu)' }}>Bạn thấy phim này thế nào?</div>
            <div className="stars" role="group" aria-label="Chấm điểm">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} className={(ratings[m.id] ?? 0) >= n ? 'on' : ''}
                  onClick={() => onRate(n)} aria-label={`${n} sao`}>★</button>
              ))}
            </div>
          </div>

          <div className="btns">
            <button className="btn p" onClick={onToggleWatch}>{saved ? 'Đã lưu xem sau' : 'Lưu xem sau'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}