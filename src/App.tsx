import { useCallback, useEffect, useRef, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MovieCard } from './components/MovieCard'
import { MovieModal } from './components/MovieModal'
import { Row } from './components/Row'
import { Skeleton } from './components/Skeleton'
import { byId, movies } from './data/movies'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { score } from './lib/score'
import { fold } from './lib/text'
import type { Ratings } from './types'

const pick = (ids: number[]) => ids.map((i) => byId[i])

export default function App() {
  const [ratings, setRatings] = useLocalStorage<Ratings>('cm_r', {})
  const [watch, setWatch] = useLocalStorage<number[]>('cm_w', [])
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')
  const toggleTheme = useTheme()
  const opener = useRef<HTMLElement | null>(null) // phần tử đã mở Modal, để trả focus khi đóng

  // Giả lập thời gian tải. Khi có API thật, thay bằng trạng thái của việc gọi API.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  // Tự ẩn thông báo sau 2,4 giây
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(t)
  }, [toast])

 const open = (id: number) => {
  opener.current = document.activeElement as HTMLElement
  setOpenId(id)
}
  const close = useCallback(() => {
    setOpenId(null)
    opener.current?.focus()
  }, [])

  const rate = (id: number, n: number) => {
    const removing = ratings[id] === n
    setRatings((prev) => {
      const next = { ...prev }
      if (removing) delete next[id]
      else next[id] = n
      return next
    })
    setToast(removing ? 'Đã bỏ đánh giá' : n >= 4 ? `Đã ghi nhận ${n}★, gợi ý đã được làm mới` : `Đã ghi nhận ${n}★`)
  }

  const toggleWatch = (id: number) => {
    const has = watch.includes(id)
    setWatch((prev) => (has ? prev.filter((x) => x !== id) : [...prev, id]))
    setToast(has ? 'Đã bỏ khỏi danh sách xem sau' : `Đã lưu “${byId[id].title}” để xem sau`)
  }

  const ranked = movies
    .filter((m) => m.id !== 1)
    .map((m) => ({ movie: m, ...score(m, ratings) }))
    .sort((a, b) => b.match - a.match)
  const top = ranked[0]

  const card = (id: number, note?: string) => (
    <MovieCard key={id} movie={byId[id]} ratings={ratings} note={note} onOpen={open} />
  )

  const q = fold(query.trim())
  const results = q ? movies.filter((m) => fold(`${m.title} ${m.genres.join(' ')}`).includes(q)) : []
  const saved = watch.filter((id) => byId[id]) // phòng khi localStorage còn id phim không tồn tại

  let content
  if (loading) {
    content = <Skeleton />
  } else if (q) {
    content = (
      <section className="row">
        <div className="rh"><h2>Kết quả tìm kiếm</h2></div>
        {results.length > 0 ? (
          <div className="grid">{results.map((m) => card(m.id))}</div>
        ) : (
          <p className="empty">Không tìm thấy phim nào cho “{query.trim()}”. Thử một thể loại như “Viễn tưởng” hoặc “Hoạt hình”.</p>
        )}
      </section>
    )
  } else {
    content = (
      <>
        <Hero movie={top.movie} match={top.match} reason={top.reason}
          saved={watch.includes(top.movie.id)} onOpen={open} onToggleWatch={toggleWatch} />
        {saved.length > 0 && (
          <Row title="Danh sách xem sau" subtitle="Những phim bạn đã lưu">
            {saved.map((id) => card(id, 'Bạn đã lưu để xem sau'))}
          </Row>
        )}
        <Row title="Dành riêng cho bạn" subtitle="Sắp xếp theo mức độ phù hợp, cập nhật mỗi khi bạn chấm điểm">
          {ranked.slice(0, 10).map((x) => card(x.movie.id))}
        </Row>
        <Row title="Vì bạn đã xem Inception" subtitle="Cùng nhịp phim, cùng kiểu cốt truyện">
          {pick([10, 2, 7, 6, 4]).map((m) => card(m.id, 'Cùng phong cách với Inception'))}
        </Row>
        <Row title="Xu hướng tuần này" subtitle="Được nhiều người xem nhất">
          {pick([5, 8, 9, 3]).map((m) => card(m.id, 'Đang được xem nhiều'))}
        </Row>
      </>
    )
  }

  return (
    <>
      <Header query={query} onQuery={setQuery} watchCount={watch.length} onToggleTheme={toggleTheme} />
      <main>{content}</main>
      {openId !== null && (
        <MovieModal movie={byId[openId]} ratings={ratings} saved={watch.includes(openId)}
          onRate={(n) => rate(openId, n)} onToggleWatch={() => toggleWatch(openId)} onClose={close} />
      )}
      <div id="toast" role="status" className={toast ? 'on' : ''}>{toast}</div>
    </>
  )
}