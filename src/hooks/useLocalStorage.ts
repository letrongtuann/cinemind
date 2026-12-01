import { useEffect, useState } from 'react'

export function useLocalStorage<T>(key: string, initial: T) {
  // Truyền vào một HÀM: chỉ chạy một lần, ở lần vẽ đầu tiên
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial // dữ liệu hỏng hoặc trình duyệt chặn lưu trữ
    }
  })

  // Mỗi khi value đổi, ghi lại vào localStorage
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* bỏ qua nếu không ghi được */
    }
  }, [key, value])

  return [value, setValue] as const
}