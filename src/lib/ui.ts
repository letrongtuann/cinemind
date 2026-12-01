import type { Movie } from '../types'

// Vẽ “poster” bằng gradient từ hai góc màu của phim
export const posterBg = (m: Movie) =>
  `linear-gradient(160deg, hsl(${m.hues[0]} 65% 42%), hsl(${m.hues[1]} 70% 14%))`