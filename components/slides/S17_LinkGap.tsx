import Slide from '@/components/Slide'

export default function S17_LinkGap() {
  return (
    <Slide>
      <div className="eyebrow cb">04 · Off-Page SEO</div>
      <h2 className="title">Link Building Opportunities</h2>
      <p className="sub">Sites linking to all 3 competitors — but not to Jif. Spam &amp; coupon domains excluded.</p>
      <div style={{ flex: 1 }}>
        <table>
          <thead>
            <tr><th>Domain</th><th>Auth Score</th><th>Category</th><th>Why It Matters</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>simplyrecipes.com</strong></td><td>78</td><td>Recipe Site</td><td>Major recipe authority — links to 2 competitors</td></tr>
            <tr><td><strong>food52.com</strong></td><td>75</td><td>Food Community</td><td>One of the largest food communities online</td></tr>
            <tr><td>purewow.com</td><td>69</td><td>Food &amp; Lifestyle</td><td>3.7M visits/month — links to 2 competitors</td></tr>
            <tr><td>self.com</td><td>65</td><td>Health &amp; Wellness</td><td>Covers food/nutrition — links to 2 competitors</td></tr>
            <tr><td>ambitiouskitchen.com</td><td>58</td><td>Food Blog</td><td>Popular recipe blog — links to 2 competitors</td></tr>
            <tr><td>howsweeteats.com</td><td>53</td><td>Food Blog</td><td>12+ pages each linking to competitors</td></tr>
            <tr className="hl-r"><td><strong>nationalpeanutboard.org</strong></td><td>47</td><td><strong>Peanut Industry Org</strong></td><td><strong className="cr">Links to Skippy &amp; ilovepb — not Jif (#1 brand)</strong></td></tr>
            <tr><td>vegoutmag.com</td><td>43</td><td>Food Magazine</td><td>2M visits/month — links to all 3 competitors</td></tr>
          </tbody>
        </table>
        <div style={{ marginTop: 16, padding: '14px 18px', background: '#fff5f5', borderRadius: 10, fontSize: 13 }}>
          <strong className="cr">Most notable gap:</strong> <span style={{ color: 'var(--gr)' }}>The <strong style={{ color: 'var(--dk)' }}>National Peanut Board</strong> — the US peanut industry&apos;s own promotional organization — links to Skippy and ilovepb but not to Jif, which holds ~32% market share. The most straightforward link opportunity in the audit.</span>
        </div>
      </div>
    </Slide>
  )
}
