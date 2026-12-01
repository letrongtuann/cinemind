export function Skeleton() {
  return (
    <>
      <div className="hero sk" />
      {[1, 2, 3].map((i) => (
        <section className="row" key={i}>
          <div className="rh"><h2 className="sk skt">.</h2></div>
          <div className="track">
            {Array.from({ length: 7 }).map((_, j) => (
              <div className="card" key={j}><div className="poster sk" /></div>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}