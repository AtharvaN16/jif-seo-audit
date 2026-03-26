'use client'

interface NavBarProps {
  current: number
  total: number
  onPrev: () => void
  onNext: () => void
}

export default function NavBar({ current, total, onPrev, onNext }: NavBarProps) {
  return (
    <nav id="nav">
      <button className="nb" onClick={onPrev} aria-label="Previous slide">
        <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      <span id="sc">{String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
      <button className="nb" onClick={onNext} aria-label="Next slide">
        <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </nav>
  )
}
