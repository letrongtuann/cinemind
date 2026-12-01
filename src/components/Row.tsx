import { useRef, type ReactNode } from 'react'

interface Props {
  title: string
  subtitle?: string
  children: ReactNode
}

export function Row({ title, subtitle, children }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 480, behavior: 'smooth' })

  return (
    <section className="row">
      <div className="rh">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className="arr">
          <button onClick={() => scroll(-1)} aria-label="Cuộn sang trái">‹</button>
          <button onClick={() => scroll(1)} aria-label="Cuộn sang phải">›</button>
        </div>
      </div>
      <div className="track" ref={track}>{children}</div>
    </section>
  )
}