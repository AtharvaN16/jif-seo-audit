import Slide from '@/components/Slide'

export default function S00_Title() {
  return (
    <Slide className="slide-dark">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="eyebrow" style={{ color: 'var(--r)' }}>Digital Analytics · March 2026</div>
        <h1 className="title cw" style={{ fontSize: 96, marginBottom: 20 }}>JIF.COM<br />SEO AUDIT</h1>
        <p style={{ fontSize: 20, color: 'rgba(255,255,255,.45)', maxWidth: 520, lineHeight: 1.55, marginBottom: 48 }}>
          America&apos;s #1 peanut butter brand is quietly losing its search advantage.
        </p>
        <div style={{ display: 'flex', gap: 48 }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: 4 }}>Student</div>
            <div style={{ fontWeight: 600, color: '#fff', fontSize: 14 }}>Atharva Nayak</div>
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: 4 }}>Site Audited</div>
            <div style={{ fontWeight: 600, color: '#fff', fontSize: 14 }}>jif.com</div>
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: 4 }}>Date</div>
            <div style={{ fontWeight: 600, color: '#fff', fontSize: 14 }}>March 25, 2026</div>
          </div>
        </div>
      </div>
      <div style={{ height: 4, background: 'linear-gradient(90deg,var(--r),var(--b),var(--g))', borderRadius: 2, position: 'absolute', bottom: 0, left: 0, right: 0 }} />
    </Slide>
  )
}
