import Link from 'next/link';

// Illustrative result shown in the hero. Values are an example of the
// explanation a researcher sees, not live output.
const factors = [
  { name: 'Meaning of your query', note: 'SPECTER embedding similarity', value: 0.41 },
  { name: 'Shared topic tags', note: 'representation learning, citations', value: 0.22 },
  { name: 'Citation impact', note: 'widely cited in its field', value: 0.14 },
  { name: 'Field match', note: 'cs.CL', value: 0.09 },
  { name: 'Publication age', note: 'published 2020', value: -0.04 },
];

const MAX = 0.41;

function Specimen() {
  return (
    <figure className="specimen-col">
      <div className="specimen" aria-label="Example of an explained recommendation">
        <div className="specimen-query">
          <span>Your query</span>
          <q>contrastive pretraining for scientific document embeddings</q>
        </div>

        <div className="specimen-paper">
          <h2>SPECTER: Document-level Representation Learning using Citation-informed Transformers</h2>
          <div className="specimen-score">
            <strong>0.87</strong>
            <span>match</span>
          </div>
          <p className="byline">Cohan, Feldman, Beltagy, Downey, Weld. ACL 2020</p>
        </div>

        <div className="why">
          <h3>Why this paper</h3>
          <ul className="factors">
            {factors.map((f, i) => {
              const neg = f.value < 0;
              // Positive bars use the 75% to the right of zero, negative the 25% to the left.
              const w = neg ? (Math.abs(f.value) / MAX) * 75 : (f.value / MAX) * 75;
              return (
                <li key={f.name} className={`factor${neg ? ' is-negative' : ''}`}>
                  <span className="factor-name">
                    {f.name}
                    <small>{f.note}</small>
                  </span>
                  <span className="factor-bar" aria-hidden="true">
                    <i style={{ '--w': `${w}%`, '--i': i }} />
                  </span>
                  <span className="factor-value">
                    {neg ? '\u2212' : '+'}
                    {Math.abs(f.value).toFixed(2)}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="anchor-rule">
            <b>In plain terms:</b> recommended because its abstract is about citation-informed embeddings and it
            sits in the same field as your query.
          </p>
        </div>
      </div>
      <figcaption className="specimen-caption">Example result. SHAP contributions to the match score, with the anchor rule underneath.</figcaption>
    </figure>
  );
}

const capabilities = [
  {
    term: 'Search by meaning',
    tech: 'SciBERT and SPECTER',
    body: 'Describe the idea you are chasing in your own words. Models trained on scientific text match it to papers that discuss the same concept, even when they use different vocabulary.',
  },
  {
    term: 'Results in milliseconds',
    tech: 'FAISS vector index',
    body: 'Every abstract is stored as a vector, so the closest papers come back almost instantly from thousands of indexed ArXiv and OpenAlex records.',
  },
  {
    term: 'New papers are not left out',
    tech: 'Hybrid tag and metadata filtering',
    body: 'Semantic search is combined with tags, authors, venues and dates. Papers published last week can surface before they have any citations.',
  },
  {
    term: 'A reason for every result',
    tech: 'SHAP and Anchors',
    body: 'Each recommendation shows which factors raised or lowered its score, plus a one-line rule you can check against the abstract yourself.',
  },
];

export default function Home() {
  return (
    <main id="main">
      <div className="wrap">
        <section className="hero">
          <div className="hero-copy">
            <h1 className="display">Research papers, recommended with their reasons.</h1>
            <p className="lede">
              InsightScholar finds papers by what your question means, not the keywords it happens to use, then
              shows you exactly why each one made the list.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn-primary">Request early access</Link>
              <Link href="/about" className="btn">See how it works</Link>
            </div>
          </div>
          <Specimen />
        </section>
      </div>

      <section className="band">
        <div className="wrap">
          <div className="band-head">
            <h2>Literature review without the black box.</h2>
            <p>Four parts work together so the papers you find are relevant, current, and easy to justify to a supervisor or reviewer.</p>
          </div>
          <ul className="rows">
            {capabilities.map((c) => (
              <li className="row" key={c.term}>
                <div className="row-term">
                  <h3>{c.term}</h3>
                  <span className="label">{c.tech}</span>
                </div>
                <div className="row-body">
                  <p>{c.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="closer">
        <div className="wrap">
          <h2>Bring your next literature review. We will show our working.</h2>
          <div className="closer-side">
            <p>Early access is open to students, researchers and university libraries.</p>
            <Link href="/contact" className="btn">Request early access</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
