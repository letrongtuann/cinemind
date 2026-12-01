import { byId } from '../data/movies'
import type { Movie, Ratings } from '../types'

export function score(movie: Movie, ratings: Ratings) {
  let s = movie.base // điểm xuất phát của phim này
  let source: Movie | null = null // phim “gây ảnh hưởng” mạnh nhất
  let best = 0

  for (const [id, value] of Object.entries(ratings)) { // duyệt mọi phim bạn đã chấm
    const other = byId[Number(id)] // khoá của object luôn là chuỗi, phải đổi về số
    if (!other || other.id === movie.id) continue // bỏ qua phim không tồn tại và chính nó
    const shared = other.genres.filter((g) => movie.genres.includes(g)).length
    if (!shared) continue // không chung thể loại nào thì bỏ qua
    if (value >= 4) s += shared * 3 // thích: cộng 3 điểm cho mỗi thể loại chung
    if (value <= 2) s -= shared * 3 // không thích: trừ
    if (value >= 4 && shared * value > best) { best = shared * value; source = other }
  }

  return {
    match: Math.max(55, Math.min(99, s)), // kẹp trong khoảng 55–99
    reason: source ? `Vì bạn chấm ${ratings[source.id]}★ cho ${source.title}` : movie.why,
  }
}