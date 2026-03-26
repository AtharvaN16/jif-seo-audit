import Slide from '@/components/Slide'

export default function S12_Canonicals() {
  return (
    <Slide>
      <div className="eyebrow cb">03 · On-Page SEO</div>
      <h2 className="title">38 Pages Missing Canonical Tags</h2>
      <div className="div bgb" />
      <div className="two-col" style={{ alignItems: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'PP', fontWeight: 900, fontSize: 120, color: 'var(--r)', lineHeight: 1 }}>38</div>
          <div style={{ fontSize: 16, color: 'var(--gr)', marginBottom: 8 }}>pages · 32.76% of the site</div>
          <span className="badge br" style={{ fontSize: 12 }}>Missing canonical tags</span>
        </div>
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-t">What a Canonical Tag Does</div>
            <p style={{ fontSize: 13.5, lineHeight: 1.6 }}>It tells Google: <em>&ldquo;This is the official version of this page.&rdquo;</em><br /><br />Without it, if the same content is accessible at multiple URLs — e.g., <code>/recipes/</code> and <code>/recipes</code> — Google may split ranking signals between them or flag it as duplicate content.</p>
          </div>
          <div className="card" style={{ borderLeft: '4px solid var(--r)' }}>
            <div className="card-t cr">Why This Is Especially Bad for Jif</div>
            <p style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--gr)' }}>Screaming Frog found both <strong style={{ color: 'var(--dk)' }}>/recipes/</strong> and <strong style={{ color: 'var(--dk)' }}>/recipes</strong> (with and without trailing slash) as separate crawled entries — a textbook duplicate content scenario that canonical tags would resolve.</p>
          </div>
        </div>
      </div>
    </Slide>
  )
}
