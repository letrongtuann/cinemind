// Chuyển về chữ thường và bỏ dấu tiếng Việt để so khớp không phân biệt dấu
export const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD') // tách “ễ” thành “e” cộng các dấu rời
    .replace(/[\u0300-\u036f]/g, '') // xoá các dấu rời
    .replace(/đ/g, 'd') // “đ” không tách được nên phải thay riêng