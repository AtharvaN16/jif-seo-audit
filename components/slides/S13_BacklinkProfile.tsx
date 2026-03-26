import Slide from '@/components/Slide'
import ImgPlaceholder from '@/components/ui/ImgPlaceholder'

export default function S13_BacklinkProfile() {
  return (
    <Slide>
      <div className="eyebrow cb">04 · Off-Page SEO</div>
      <h2 className="title">Backlink Profile Overview</h2>
      <div className="div bgb" />
      <div className="stats-row">
        <div className="stat"><div className="stat-n cb">47</div><div className="stat-l">Authority Score (Semrush)</div></div>
        <div className="stat"><div className="stat-n cb">63</div><div className="stat-l">Domain Rating (Ahrefs)</div></div>
        <div className="stat"><div className="stat-n cr">16.2K</div><div className="stat-l">Backlinks (↓ from 18.4K)</div></div>
        <div className="stat"><div className="stat-n cr">3.1K</div><div className="stat-l">Referring Domains (↓ from 3.9K)</div></div>
      </div>
      <div className="two-col">
        <div>
          <ImgPlaceholder label="Semrush Authority Score Panel" height={120} />
          <div style={{ height: 16 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <svg width="140" height="140" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="38" fill="none" stroke="#e8e8e8" strokeWidth="14"/>
                <circle cx="50" cy="50" r="38" fill="none" stroke="#0163ae" strokeWidth="14"
                  strokeDasharray="190.6 238.76" strokeLinecap="round" transform="rotate(-90 50 50)"/>
              </svg>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
                <div style={{ fontFamily: 'PP', fontWeight: 900, fontSize: 26, lineHeight: 1, color: 'var(--b)' }}>80%</div>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--gr)' }}>Dofollow</div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}><div style={{ width: 12, height: 12, background: 'var(--b)', borderRadius: '50%' }}/><span style={{ fontSize: 13 }}><strong>80% Dofollow</strong> — passes SEO value</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div style={{ width: 12, height: 12, background: 'var(--bd)', borderRadius: '50%' }}/><span style={{ fontSize: 13 }}>20% Nofollow</span></div>
            </div>
          </div>
        </div>
        <div>
          <div style={{ padding: '16px 20px', background: '#ffeaea', borderRadius: 12, borderLeft: '4px solid var(--r)', marginBottom: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--r)', marginBottom: 4 }}>⚠ Toxicity Score: HIGH</div>
            <div style={{ fontSize: 13, color: 'var(--gr)' }}>20+ spam blogspot.com sites all link to jif.com with identical anchor text and 50,000+ outbound links each — a clear automated link farm.</div>
          </div>
          <div style={{ padding: '16px 20px', background: '#ffeaea', borderRadius: 12, borderLeft: '4px solid var(--r)' }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--r)', marginBottom: 4 }}>↓ Declining Trend</div>
            <div style={{ fontSize: 13, color: 'var(--gr)' }}>Referring domains fell from 3.9K → 3.1K over 12 months. Backlinks from 18.4K → 16.2K.</div>
          </div>
        </div>
      </div>
    </Slide>
  )
}
