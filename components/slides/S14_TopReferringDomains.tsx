import Slide from '@/components/Slide'

export default function S14_TopReferringDomains() {
  return (
    <Slide>
      <div className="eyebrow cb">04 · Off-Page SEO</div>
      <h2 className="title">Top Referring Domains</h2>
      <div className="div bgb" />
      <div style={{ flex: 1 }}>
        <table>
          <thead>
            <tr><th>Domain</th><th>Authority</th><th>Context</th><th>Type</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>en.wikipedia.org</strong></td><td>68</td><td>Jif brand page + Lexington KY article — links to <span className="cr">301 redirect URLs</span></td><td><span className="badge bgy">Nofollow</span></td></tr>
            <tr className="hl-r"><td><strong>fda.gov</strong></td><td>63</td><td>3× Salmonella recall notices — <span className="cr">contamination context</span></td><td><span className="badge bg">Dofollow</span></td></tr>
            <tr><td>news.ycombinator.com</td><td>57</td><td>GIF/JIF pronunciation debate thread</td><td><span className="badge bgy">Nofollow</span></td></tr>
            <tr><td>cnn.com</td><td>51</td><td>GIF vs JIF article</td><td><span className="badge bg">Dofollow</span></td></tr>
            <tr><td>jmsmucker.com</td><td>51</td><td>Parent company brand page</td><td><span className="badge bg">Dofollow</span></td></tr>
            <tr><td>allrecipes.com</td><td>44</td><td>2023 Community Choice Awards</td><td><span className="badge bg">Dofollow</span></td></tr>
            <tr><td>people.com</td><td>43</td><td>&ldquo;Imagine If&rdquo; contest coverage</td><td><span className="badge bg">Dofollow</span></td></tr>
            <tr><td>mybakingaddiction.com</td><td>49</td><td>Recipe pages — links to <span className="cr">301 redirect URLs</span></td><td><span className="badge bgy">Nofollow</span></td></tr>
          </tbody>
        </table>
        <div style={{ marginTop: 16, padding: '14px 18px', background: '#fff5f5', borderRadius: 10, fontSize: 13 }}>
          <strong className="cr">FDA note:</strong> <span style={{ color: 'var(--gr)' }}>Three of Jif&apos;s highest-authority backlinks come from Salmonella recall notices. Google counts these — but they associate Jif&apos;s brand with food safety incidents.</span>
        </div>
      </div>
    </Slide>
  )
}
