import { useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage'

type Theme = 'light' | 'dark' | null // null = theo cài đặt của hệ thống

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<Theme>('cm_theme', null)

  // Mỗi khi theme đổi, ghi lên thẻ <html data-theme="...">
  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme
  }, [theme])

  // Trả về một hàm để nút bấm gọi
  return () => {
    const isDark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    setTheme(isDark ? 'light' : 'dark')
  }
}