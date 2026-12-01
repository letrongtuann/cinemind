import type { Movie } from '../types'

interface Props {
  movie: Movie
  match: number
  reason: string
  saved: boolean
  onOpen: (id: number) => void
  onToggleWatch: (id: number) => void
}

export function Hero({ movie: m, match, reason, saved, onOpen, onToggleWatch }: Props) {
  const [h0, h1] = m.hues
  // Nhiều lớp background: lớp liệt kê ĐẦU TIÊN nằm trên cùng
  const background =
    `linear-gradient(100deg, hsl(${h1} 70% 9% / .95) 25%, hsl(${h1} 70% 9% / .15)),` + // lớp tối phủ bên trái cho chữ dễ đọc
    `radial-gradient(circle at 80% 30%, hsl(${h0} 85% 55%), transparent 62%),` + // quầng sáng bên phải
    `hsl(${h1} 60% 12%)` // màu nền dưới cùng

  return (
    <section className="hero" style={{ background }}>
      <h1>{m.title}</h1>
      <div className="hm">
        <span>★ {m.rating.toFixed(1)}</span>
        <span>{m.year}</span>
        <span>{m.genres.join(', ')}</span>
      </div>
      <div className="stub"><b>{match}%</b><span>{reason}</span></div>
      <p className="ho">{m.overview}</p>
      <div className="btns">
        <button className="btn p" onClick={() => onOpen(m.id)}>Xem chi tiết</button>
        <button className="btn" onClick={() => onToggleWatch(m.id)}>
          {saved ? 'Đã lưu xem sau' : 'Lưu xem sau'}
        </button>
      </div>
    </section>
  )
}