import EarlyAccessButton from '../../components/EarlyAccessButton';

export const metadata = {
    title: 'Features | InsightScholar',
    description: 'Semantic search, FAISS indexing, hybrid ranking and explainable recommendations in InsightScholar.',
};

const features = [
    {
        term: 'Semantic search',
        tech: 'SciBERT and SPECTER',
        body: [
            'InsightScholar uses transformer models built for scientific writing. They are trained with contrastive learning on millions of papers, so related work lands close together even when authors describe it differently.',
        ],
    },
    {
        term: 'Fast vector search',
        tech: 'FAISS',
        body: [
            'Every paper embedding lives in a FAISS index. Nearest-neighbour lookups return candidates in milliseconds and the index scales to large collections without slowing your search down.',
        ],
    },
    {
        term: 'Tag and metadata filtering',
        tech: 'Hybrid retrieval',
        body: [
            'Dense semantic matching is combined with keywords, authors and publication year. Narrow a search to a venue or a decade, and find newly published papers that have no citation history yet.',
        ],
    },
    {
        term: 'Hybrid ranking',
        tech: 'Four ranking signals',
        body: [
            'Candidates are re-ranked on semantic similarity, field alignment, citation impact and recency together, so the most useful papers sit at the top rather than only the most similar ones.',
        ],
    },
];

export default function Features() {
    return (
        <main id="main">
            <div className="wrap">
                <header className="page-head">
                    <h1>What InsightScholar does, and how.</h1>
                    <p className="lede">
                        Five capabilities, each built on a published method you can look up and cite in your own methodology section.
                    </p>
                    <div className="actions">
                        <EarlyAccessButton />
                    </div>
                </header>

                <ul className="rows" style={{ marginBottom: 'clamp(64px, 8vw, 112px)' }}>
                    {features.map((f) => (
                        <li className="row" key={f.term}>
                            <div className="row-term">
                                <h2 style={{ fontSize: 'clamp(26px, 2.4vw, 32px)' }}>{f.term}</h2>
                                <span className="label">{f.tech}</span>
                            </div>
                            <div className="row-body">
                                {f.body.map((p) => <p key={p}>{p}</p>)}
                            </div>
                        </li>
                    ))}

                    <li className="row">
                        <div className="row-term">
                            <h2 style={{ fontSize: 'clamp(26px, 2.4vw, 32px)' }}>Explainable recommendations</h2>
                            <span className="label">SHAP and Anchors</span>
                        </div>
                        <div className="row-body">
                            <p>Every result comes with its reasoning, so you can judge a recommendation instead of taking it on trust.</p>
                            <dl className="sub-defs">
                                <div>
                                    <dt>Feature importance</dt>
                                    <dd>SHAP values show which parts of the abstract and which metadata tags pushed a paper&rsquo;s score up or down.</dd>
                                </div>
                                <div>
                                    <dt>Plain-language rules</dt>
                                    <dd>Anchor explanations turn the model&rsquo;s decision into a short rule that answers &ldquo;why this paper?&rdquo; in one line.</dd>
                                </div>
                            </dl>
                        </div>
                    </li>
                </ul>
            </div>
        </main>
    );
}
