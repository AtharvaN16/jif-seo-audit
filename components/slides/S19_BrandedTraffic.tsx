import Slide from '@/components/Slide'

export default function S19_BrandedTraffic() {
  return (
    <Slide>
      <div className="eyebrow cr">05 · Competitor Analysis</div>
      <h2 className="title">Branded vs. Non-Branded Traffic</h2>
      <div className="div bgr" />
      <div style={{ marginBottom: 24 }}>
        {/* Jif */}
        <div className="bar-row" style={{ marginBottom: 14 }}>
          <div className="bar-lbl">jif.com</div>
          <div className="bar-track" style={{ height: 24, position: 'relative', background: 'var(--bd)', borderRadius: 6, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '53%', background: 'var(--b)', display: 'flex', alignItems: 'center', paddingLeft: 8 }}>
              <span style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>53% branded</span>
            </div>
            <div style={{ position: 'absolute', left: '53%', right: 0, top: 0, height: '100%', background: 'var(--r)', display: 'flex', alignItems: 'center', paddingLeft: 8 }}>
              <span style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>47% generic</span>
            </div>
          </div>
        </div>
        {/* Skippy */}
        <div className="bar-row" style={{ marginBottom: 14 }}>
          <div className="bar-lbl">Skippy</div>
          <div className="bar-track" style={{ height: 24, position: 'relative', background: 'var(--bd)', borderRadius: 6, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '67%', background: 'var(--b)', display: 'flex', alignItems: 'center', paddingLeft: 8 }}>
              <span style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>67% branded</span>
            </div>
            <div style={{ position: 'absolute', left: '67%', right: 0, top: 0, height: '100%', background: 'var(--r)', display: 'flex', alignItems: 'center', paddingLeft: 8 }}>
              <span style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>33%</span>
            </div>
          </div>
        </div>
        {/* ilovepb */}
        <div className="bar-row" style={{ marginBottom: 14 }}>
          <div className="bar-lbl">ilovepb</div>
          <div className="bar-track" style={{ height: 24, position: 'relative', background: 'var(--bd)', borderRadius: 6, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '28%', background: 'var(--b)', display: 'flex', alignItems: 'center', paddingLeft: 4 }}>
              <span style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>28%</span>
            </div>
            <div style={{ position: 'absolute', left: '28%', right: 0, top: 0, height: '100%', background: 'var(--g)', display: 'flex', alignItems: 'center', paddingLeft: 8 }}>
              <span style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>72% generic ← wins on generic searches</span>
            </div>
          </div>
        </div>
        {/* Justin's */}
        <div className="bar-row">
          <div className="bar-lbl">Justin&apos;s</div>
          <div className="bar-track" style={{ height: 24, position: 'relative', background: 'var(--bd)', borderRadius: 6, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '84%', background: 'var(--b)', display: 'flex', alignItems: 'center', paddingLeft: 8 }}>
              <span style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>84% branded — almost entirely brand-dependent</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ padding: '18px 22px', background: 'var(--lt)', borderRadius: 12 }}>
        <strong style={{ fontSize: 14 }}>Key Insight:</strong>
        <span style={{ fontSize: 13.5, color: 'var(--gr)' }}> ilovepeanutbutter.com captures <strong style={{ color: 'var(--dk)' }}>72% of its traffic</strong> from generic peanut butter searches — people who weren&apos;t searching for that brand. This is why their keyword count (5.6K) matches Jif&apos;s despite far lower traffic. Jif has a <strong style={{ color: 'var(--dk)' }}>47% non-branded rate</strong> — meaningful room to grow if generic ranking gaps are closed.</span>
      </div>
    </Slide>
  )
}
