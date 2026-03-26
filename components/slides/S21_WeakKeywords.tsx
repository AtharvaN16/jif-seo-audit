import Slide from '@/components/Slide'

export default function S21_WeakKeywords() {
  return (
    <Slide>
      <div className="eyebrow cb">05 · Competitor Analysis</div>
      <h2 className="title">Weak Keywords — Jif Lags Competitors</h2>
      <p className="sub">Jif ranks for these terms but significantly lower than competitors. Fixable with on-page optimization.</p>
      <div style={{ flex: 1 }}>
        <table>
          <thead>
            <tr><th>Keyword</th><th>Volume</th><th>KD</th><th>Jif Rank</th><th>Best Competitor</th><th>Gap</th></tr>
          </thead>
          <tbody>
            <tr><td>penutbutter <em>(typo)</em></td><td>720</td><td>49</td><td>32</td><td>Skippy #9</td><td><span className="badge br">23 positions</span></td></tr>
            <tr><td>packet peanut butter</td><td>170</td><td>4</td><td>47</td><td>ilovepb #7</td><td><span className="badge br">40 positions</span></td></tr>
            <tr><td>peanut butter packages</td><td>90</td><td>4</td><td>34</td><td>ilovepb #2</td><td><span className="badge br">32 positions</span></td></tr>
            <tr><td>chocolate PB brands</td><td>40</td><td>20</td><td>13</td><td>Skippy #10</td><td><span className="badge bgy">3 positions</span></td></tr>
            <tr><td>peanut honey</td><td>40</td><td>22</td><td>32</td><td>Skippy #27</td><td><span className="badge bgy">5 positions</span></td></tr>
            <tr><td>off brand peanut butter</td><td>70</td><td>34</td><td>82</td><td>Skippy #20</td><td><span className="badge br">62 positions</span></td></tr>
          </tbody>
        </table>
        <div style={{ marginTop: 20, padding: '16px 20px', background: 'var(--lt)', borderRadius: 12, fontSize: 13 }}>
          <strong>Pattern:</strong> <span style={{ color: 'var(--gr)' }}>Jif ranks poorly for typo/misspelling variants (&ldquo;penutbutter&rdquo; rank 32 vs Skippy rank 9). Also underperforms on packet-related queries even where it has a page — rank 47 for &ldquo;packet peanut butter&rdquo; on a <strong style={{ color: 'var(--g)' }}>KD-4 term</strong>. These are fixable with on-page optimization of existing product pages.</span>
        </div>
      </div>
    </Slide>
  )
}
