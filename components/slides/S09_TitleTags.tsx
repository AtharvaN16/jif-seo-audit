import Slide from '@/components/Slide'

export default function S09_TitleTags() {
  return (
    <Slide>
      <div className="eyebrow cb">03 · On-Page SEO</div>
      <h2 className="title">Title Tag Problems</h2>
      <div className="div bgb" />
      <div className="stats-row">
        <div className="stat"><div className="stat-n cr">51%</div><div className="stat-l">Titles under 30 chars</div></div>
        <div className="stat"><div className="stat-n cr">74%</div><div className="stat-l">Title = H1 (identical)</div></div>
        <div className="stat"><div className="stat-n cr">2</div><div className="stat-l">Duplicate titles</div></div>
      </div>
      <div className="two-col">
        <div>
          <div className="card" style={{ marginBottom: 14, borderLeft: '4px solid var(--r)' }}>
            <div className="card-t cr">❌ Current (too short)</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Title: <span className="cr">&ldquo;Jif® Crunchy&rdquo;</span></div>
            <div style={{ fontSize: 12, color: 'var(--gr)' }}>11 chars — wastes keyword space, no product context</div>
          </div>
          <div className="card" style={{ borderLeft: '4px solid var(--g)' }}>
            <div className="card-t cg">✅ Better (50–60 chars)</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Title: <span className="cg">&ldquo;Crunchy Peanut Butter Spread | Jif®&rdquo;</span></div>
            <div style={{ fontSize: 12, color: 'var(--gr)' }}>Descriptive, keyword-rich, brand included</div>
          </div>
        </div>
        <div>
          <div className="card" style={{ marginBottom: 14, borderLeft: '4px solid var(--r)' }}>
            <div className="card-t cr">❌ Title = H1 (missed opportunity)</div>
            <div style={{ fontSize: 13, marginBottom: 4 }}><strong>Title:</strong> &ldquo;Almond Butter Cookies&rdquo;</div>
            <div style={{ fontSize: 13, marginBottom: 8 }}><strong>H1:</strong> &ldquo;Almond Butter Cookies&rdquo;</div>
            <div style={{ fontSize: 12, color: 'var(--gr)' }}>Same text — targeting only one keyword variant</div>
          </div>
          <div className="card" style={{ borderLeft: '4px solid var(--g)' }}>
            <div className="card-t cg">✅ Differentiated</div>
            <div style={{ fontSize: 13, marginBottom: 4 }}><strong>Title:</strong> &ldquo;Almond Butter Cookie Recipe | Jif®&rdquo;</div>
            <div style={{ fontSize: 13 }}><strong>H1:</strong> &ldquo;The Best Almond Butter Cookies&rdquo;</div>
          </div>
        </div>
      </div>
    </Slide>
  )
}
