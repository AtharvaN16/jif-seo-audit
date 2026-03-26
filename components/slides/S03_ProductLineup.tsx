import Slide from '@/components/Slide'

export default function S03_ProductLineup() {
  return (
    <Slide>
      <div className="eyebrow cg">01 · Company Overview</div>
      <h2 className="title">Product Lineup</h2>
      <div className="div bgg" />
      <div className="three-col" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-t" style={{ color: 'var(--g)' }}>Core Line</div>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>Classic Spreads</div>
          <div style={{ fontSize: 12.5, color: 'var(--gr)', lineHeight: 1.6 }}>Creamy · Crunchy · Extra Crunchy · Natural Creamy · Natural Crunchy</div>
        </div>
        <div className="card">
          <div className="card-t" style={{ color: 'var(--b)' }}>Specialty</div>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>Innovation Products</div>
          <div style={{ fontSize: 12.5, color: 'var(--gr)', lineHeight: 1.6 }}>No Added Sugar · Reduced Fat · Honey · Natural + Honey · PB &amp; Chocolate (2024)</div>
        </div>
        <div className="card">
          <div className="card-t" style={{ color: 'var(--r)' }}>Portable</div>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>To-Go Formats</div>
          <div style={{ fontSize: 12.5, color: 'var(--gr)', lineHeight: 1.6 }}>Jif To Go cups (2006) · Jif Squeeze pouches (2020) · To Go Crunchy</div>
        </div>
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gr)', marginBottom: 12 }}>Top Traffic-Driving Products (Semrush)</div>
        <div className="bar-row"><div className="bar-lbl">Creamy PB</div><div className="bar-track"><div className="bar-fill bgb" style={{ width: '82%' }} /></div><div className="bar-val cb">Rank #1</div></div>
        <div className="bar-row"><div className="bar-lbl">Natural Creamy</div><div className="bar-track"><div className="bar-fill bgb" style={{ width: '82%' }} /></div><div className="bar-val cb">Rank #1</div></div>
        <div className="bar-row"><div className="bar-lbl">Chocolate PB</div><div className="bar-track"><div className="bar-fill bgb" style={{ width: '82%' }} /></div><div className="bar-val cb">Rank #1</div></div>
        <div className="bar-row"><div className="bar-lbl">Jif Squeeze</div><div className="bar-track"><div className="bar-fill bgr" style={{ width: '12%' }} /></div><div className="bar-val cr">Rank 0 ⚠</div></div>
      </div>
    </Slide>
  )
}
