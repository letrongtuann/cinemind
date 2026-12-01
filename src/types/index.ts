export interface Movie {
  id: number
  title: string
  year: number
  rating: number // điểm đánh giá chung, thang 10
  genres: string[]
  hues: [number, number] // hai góc màu (0–360) để vẽ poster bằng gradient
  base: number // điểm hợp ban đầu (0–100), trước khi cá nhân hoá
  overview: string
  why: string // lý do gợi ý mặc định
  poster?: string // đường dẫn ảnh, ví dụ '/posters/interstellar.jpg'
}

export type Ratings = Record<number, number> // idPhim -> số sao (1–5)