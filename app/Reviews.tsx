import reviews from "./reviews.json"
import "./reviews.css"

function Stars() {
  return <span className="rv-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
}

function Cards({rows}: {rows: typeof reviews}) {
  return <div className="rv-grid">{rows.map(([name,date,verified,text]) => {
    const body = String(text)
    const cut = body.length > 290 ? body.lastIndexOf(" ", 205) : -1
    return <article key={String(name)}>
      <Stars/>
      <blockquote>{cut < 0 ? body : <>
        {body.slice(0,cut)}
        <details className="rv-text">
          <summary><span>… Read more</span><span>Show less</span></summary>
          {body.slice(cut)}
        </details>
      </>}</blockquote>
      <div className="rv-by"><strong>{name}</strong>{verified && <small>✓ Verified</small>}
        <div>{date}, 2026</div>
      </div>
    </article>
  })}</div>
}

export default function Reviews() {
  return <section id="reviews" aria-labelledby="reviews-title">
    <div className="rv-wrap">
      <div className="rv-top">
        <div><div className="rv-label">Customer reviews</div><h2 id="reviews-title">What clients say</h2></div>
        <div className="rv-score"><b>5.0</b> <Stars/><div>25 reviews on Thumbtack</div><small>As of December 24, 2026</small></div>
      </div>
      <Cards rows={reviews.slice(0,3)}/>
      <details className="rv-list">
        <summary><span>Show {reviews.length-3} more reviews ＋</span><span>Show fewer reviews −</span></summary>
        <Cards rows={reviews.slice(3)}/>
      </details>
    </div>
  </section>
}
