interface Props {
  query: string
  onQuery: (v: string) => void
  watchCount: number
  onToggleTheme: () => void
}

export function Header({ query, onQuery, watchCount, onToggleTheme }: Props) {
  return (
    <header>
      <div className="logo">Cine<i>Mind</i></div>
      <input
        id="q"
        type="search"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="Tìm phim hoặc thể loại…"
        aria-label="Tìm phim hoặc thể loại"
        autoComplete="off"
      />
      <span className="pill">Xem sau: <b>{watchCount}</b></span>
      <button className="pill" onClick={onToggleTheme}>Sáng/Tối</button>
    </header>
  )
}