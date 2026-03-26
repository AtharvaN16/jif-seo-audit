import Slide from '@/components/Slide'

export default function S31_PetsMarket() {
  return (
    <Slide>
      <div className="eyebrow cg">06 · Keyword Research · UNTAPPED OPPORTUNITY</div>
      <h2 className="title">The Pet Market: 74K Searches, Zero Jif Pages</h2>
      <div className="div bgg" />
      <p className="sub" style={{ marginBottom: 20 }}>
        Dogs and cats eat peanut butter. Their owners search for it constantly.
        No peanut butter brand has claimed this space — including Jif.
      </p>
      <div className="two-col">
        <div>
          <table>
            <thead>
              <tr><th>Keyword</th><th>Volume</th><th>KD</th><th>Jif</th></tr>
            </thead>
            <tbody>
              <tr className="hl-g"><td><strong>can dogs eat peanut butter</strong></td><td>33,100</td><td>42</td><td><strong className="cr">Not ranked</strong></td></tr>
              <tr className="hl-g"><td>dog peanut butter treats</td><td>14,800</td><td>35</td><td><strong className="cr">Not ranked</strong></td></tr>
              <tr className="hl-g"><td>peanut butter dog treats recipe</td><td>12,100</td><td>38</td><td><strong className="cr">Not ranked</strong></td></tr>
              <tr><td>peanut butter for dogs</td><td>9,900</td><td>40</td><td><strong className="cr">Not ranked</strong></td></tr>
              <tr><td>can cats eat peanut butter</td><td>4,400</td><td>29</td><td><strong className="cr">Not ranked</strong></td></tr>
            </tbody>
          </table>
          <div style={{ marginTop: 12, padding: '10px 14px', background: 'var(--lt)', borderRadius: 8, fontSize: 12, color: 'var(--gr)' }}>
            <strong style={{ color: 'var(--dk)' }}>Total opportunity:</strong> 74,300+ monthly searches. Avg KD ~37 — moderate difficulty. Zero pages at jif.com.
          </div>
        </div>
        <div className="impact-panel">
          <h4>Why This Works for Jif</h4>
          <div className="impact-item"><div className="impact-dot" /><div className="impact-text">Jif is already a trusted PB brand — a /for-pets/ hub reinforces authority and drives topical depth</div></div>
          <div className="impact-item"><div className="impact-dot" /><div className="impact-text">Dog treat recipes are highly shareable → natural backlinks from pet blogs and social media</div></div>
          <div className="impact-item"><div className="impact-dot" /><div className="impact-text">No competitor has a dedicated pet section — first-mover advantage in a 74K+ search category</div></div>
          <div className="impact-item"><div className="impact-dot" style={{ background: 'var(--b)' }} /><div className="impact-text">Content investment: 5–8 recipe pages + 1 FAQ page</div></div>
          <div className="impact-item"><div className="impact-dot" style={{ background: 'var(--b)' }} /><div className="impact-text">Estimated traffic gain: 2,000–5,000 visits/month at current conversion rates</div></div>
        </div>
      </div>
    </Slide>
  )
}
