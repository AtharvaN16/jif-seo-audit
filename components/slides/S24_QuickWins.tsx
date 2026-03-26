import Slide from '@/components/Slide'

export default function S24_QuickWins() {
  return (
    <Slide>
      <div className="eyebrow cg">06 · Keyword Research</div>
      <h2 className="title">Quick Win Opportunities</h2>
      <p className="sub">Already ranking on page 1 — small optimizations could push these into the top 3.</p>
      <div style={{ flex: 1 }}>
        <table>
          <thead>
            <tr><th>Keyword</th><th>Volume</th><th>Position</th><th>KD</th><th>Difficulty</th><th>Action</th></tr>
          </thead>
          <tbody>
            <tr className="hl-g"><td><strong>low fat peanut butter</strong></td><td>6,600</td><td><strong>2</strong></td><td>20</td><td><span className="badge bg">Easy</span></td><td>Easiest #1 in audit</td></tr>
            <tr className="hl-g"><td><strong>sugar free peanut butter</strong></td><td>4,400</td><td><strong>2</strong></td><td>29</td><td><span className="badge bg">Easy</span></td><td>One spot from #1</td></tr>
            <tr className="hl-g"><td>buckeyes recipe</td><td>27,100</td><td>4</td><td>46</td><td><span className="badge bgy">Moderate</span></td><td>One spot from top 3</td></tr>
            <tr><td>peanut butter fudge</td><td>33,100</td><td>5</td><td>30</td><td><span className="badge bgy">Moderate</span></td><td>Low KD for volume</td></tr>
            <tr><td>peanut butter blossoms</td><td>90,500</td><td>5</td><td>49</td><td><span className="badge bgy">Moderate</span></td><td>Add structured data</td></tr>
            <tr><td>peanut butter pie</td><td>40,500</td><td>5</td><td>52</td><td><span className="badge br">Hard</span></td><td>Content depth</td></tr>
            <tr className="hl-r"><td><strong>peanut butter cookies</strong></td><td>165,000</td><td>12</td><td>55</td><td><span className="badge br">Hard</span></td><td>Highest upside — expand page</td></tr>
          </tbody>
        </table>
        <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, padding: '12px 16px', background: '#e6f9ee', borderRadius: 10, fontSize: 13 }}><strong className="cg">#1 ROI:</strong> &ldquo;low fat PB&rdquo; — KD 20, position 2</div>
          <div style={{ flex: 1, padding: '12px 16px', background: '#e6f9ee', borderRadius: 10, fontSize: 13 }}><strong className="cg">#2 ROI:</strong> &ldquo;PB fudge&rdquo; — KD 30, 33K volume</div>
          <div style={{ flex: 1, padding: '12px 16px', background: '#ffeaea', borderRadius: 10, fontSize: 13 }}><strong className="cr">Highest upside:</strong> &ldquo;PB cookies&rdquo; — 165K volume</div>
        </div>
      </div>
    </Slide>
  )
}
