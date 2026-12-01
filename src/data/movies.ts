import type { Movie } from '../types'

export const movies: Movie[] = [
  { id: 1, title: 'Spider-Man: Brand New Day', year: 2026, rating: 8.4, genres: ['Viễn tưởng', 'Hành động', 'Bí ẩn'], hues: [222, 262], base: 95,
    overview: 'Một kẻ trộm chuyên lấy cắp bí mật trong giấc mơ nhận nhiệm vụ cấy một ý nghĩ vào đầu người khác.', why: 'Bạn đã xem phim này', poster: '/posters/SpiderManBrandNewDay.jpg'},
  { id: 2, title: 'The Godfather', year: 1972, rating: 8.4, genres: ['Viễn tưởng', 'Chính kịch', 'Phiêu lưu'], hues: [28, 215], base: 96,
    overview: 'Khi Trái Đất cạn kiệt sự sống, một nhóm phi hành gia băng qua lỗ giun để tìm ngôi nhà mới cho nhân loại.', why: 'Vì bạn thích phim viễn tưởng của Christopher Nolan', poster: '/posters/thegodfather.jpg'},
  { id: 3, title: 'The Dark Knight', year: 2008, rating: 8.5, genres: ['Hành động', 'Tội phạm', 'Chính kịch'], hues: [205, 235], base: 92,
    overview: 'Batman đối đầu Joker, kẻ gieo hỗn loạn lên thành phố Gotham.', why: 'Vì bạn thích phim hành động có chiều sâu' ,poster: '/posters/thedarkknight.jpg'},
  { id: 4, title: 'It s a Wonderful Life', year: 1947, rating: 8.0, genres: ['Viễn tưởng', 'Bí ẩn', 'Chính kịch'], hues: [18, 300], base: 94,
    overview: 'Một thợ săn người nhân bản khám phá bí mật có thể đảo lộn trật tự xã hội.', why: 'Vì bạn hay chọn phim viễn tưởng u tối, nhịp chậm', poster: '/posters/itsawonderfullife.jpg'},
  { id: 5, title: 'Dune2', year: 2021, rating: 8.0, genres: ['Viễn tưởng', 'Phiêu lưu', 'Hành động'], hues: [35, 12], base: 91,
    overview: 'Một chàng trai trẻ gánh vận mệnh gia tộc trên hành tinh sa mạc nắm giữ nguồn tài nguyên quý nhất vũ trụ.', why: 'Vì bạn thích thế giới viễn tưởng quy mô lớn', poster: '/posters/dune2.jpg'},
  { id: 6, title: 'Arrival', year: 2016, rating: 7.9, genres: ['Viễn tưởng', 'Chính kịch', 'Bí ẩn'], hues: [190, 225], base: 92,
    overview: 'Một nhà ngôn ngữ học được gọi đến để giao tiếp với người ngoài hành tinh vừa đáp xuống Trái Đất.', why: 'Vì bạn thích phim viễn tưởng giàu cảm xúc', poster: '/posters/arrival.jpg' },
  { id: 7, title: 'The Prestige', year: 2006, rating: 8.2, genres: ['Bí ẩn', 'Chính kịch'], hues: [340, 275], base: 90,
    overview: 'Hai ảo thuật gia đối thủ chạy đua tạo ra màn trình diễn hoàn hảo nhất, bất chấp cái giá phải trả.', why: 'Vì bạn thích cấu trúc phim nhiều lớp', poster: '/posters/theprestige.jpg' },
  { id: 8, title: 'The Intouchables', year: 2011, rating: 8.5, genres: ['Chính kịch', 'Tội phạm'], hues: [150, 190], base: 86,
    overview: 'Một gia đình nghèo từng bước len lỏi vào cuộc sống của một gia đình giàu có.', why: 'Vì bạn đánh giá cao phim có kịch bản chặt chẽ', poster: '/posters/theintouchables.jpg' },
  { id: 9, title: 'Spirited Away', year: 2001, rating: 8.5, genres: ['Hoạt hình', 'Phiêu lưu'], hues: [170, 215], base: 80,
    overview: 'Cô bé Chihiro lạc vào thế giới của các vị thần và phải làm việc ở nhà tắm để cứu cha mẹ.', why: 'Vì bạn thích thế giới tưởng tượng độc đáo', poster: '/posters/spiritedaway.jpg' },
  { id: 10, title: 'Tenet', year: 2020, rating: 7.3, genres: ['Hành động', 'Viễn tưởng', 'Bí ẩn'], hues: [198, 258], base: 89,
    overview: 'Một điệp viên lần theo dấu vết của thứ vũ khí có thể đảo ngược dòng thời gian.', why: 'Vì bạn thích đạo diễn Christopher Nolan', poster: '/posters/tenet.jpg' },
]

// Từ điển để tra phim theo id trong một bước: byId[2] là Interstellar
export const byId: Record<number, Movie> = Object.fromEntries(movies.map((m) => [m.id, m]))