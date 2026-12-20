export const metadata = {
    title: 'How it works | InsightScholar',
    description: 'The mission, technology stack and five-stage pipeline behind InsightScholar.',
};

const stack = [
    {
        title: 'Machine learning',
        items: [
            'PyTorch and TensorFlow',
            <><a className="text-link" href="https://arxiv.org/abs/1903.10676" target="_blank" rel="noopener noreferrer">SciBERT</a> and <a className="text-link" href="https://github.com/allenai/specter" target="_blank" rel="noopener noreferrer">SPECTER</a> embeddings</>,
            'K-means clustering analysis',
        ],
    },
    {
        title: 'Search',
        items: [
            <><a className="text-link" href="https://github.com/facebookresearch/faiss" target="_blank" rel="noopener noreferrer">FAISS</a> vector index</>,
            'Hybrid tag retrieval',
        ],
    },
    {
        title: 'Data and backend',
        items: [
            'Python and FastAPI',
            'PostgreSQL',
            <><a className="text-link" href="https://arxiv.org/" target="_blank" rel="noopener noreferrer">ArXiv</a> and <a className="text-link" href="https://openalex.org/" target="_blank" rel="noopener noreferrer">OpenAlex</a> corpora</>,
        ],
    },
    {
        title: 'Explainability',
        items: [
            <><a className="text-link" href="https://shap.readthedocs.io/" target="_blank" rel="noopener noreferrer">SHAP</a> feature importance</>,
            'Anchor-based rules',
        ],
    },
];

const stages = [
    {
        title: 'Collect the corpus',
        body: 'Open-access repositories including ArXiv, OpenAlex, S2ORC and CORD-19 are indexed. Titles, abstracts, full texts and metadata are stored in the database.',
        output: 'Hundreds of thousands of papers',
        img: '/images/corpus_library_1772989324880.png',
    },
    {
        title: 'Turn text into vectors',
        body: 'Titles and abstracts pass through SciBERT and SPECTER, which produce embeddings that capture what each paper is about.',
        output: '768-dimensional embedding per paper',
        img: '/images/transformer_vectors_1772989361376.png',
    },
    {
        title: 'Retrieve candidates',
        body: 'Your query is embedded the same way and compared against the corpus in FAISS. Tag and metadata filters for author, venue and date are applied alongside.',
        output: 'Ranked candidates in milliseconds',
        img: '/images/hybrid_retrieval_1772989398726.png',
    },
    {
        title: 'Explain each decision',
        body: 'Before anything is shown, SHAP and Anchor methods examine the ranking and record which factors drove each paper\u2019s score.',
        output: 'Factor breakdown and a plain-language rule',
        img: '/images/explainable_ai_1772989432298.png',
    },
    {
        title: 'Present and measure',
        body: 'Results appear with their explanation charts. The model is benchmarked continuously on Precision@K, Recall@K and NDCG.',
        output: 'Recommendations you can verify',
        img: '/images/metric_ui_1772989466389.png',
    },
];

const roadmap = [
    'Larger academic datasets',
    'Personalised research workflows',
    'Citation graph analysis',
    'Connections to external academic databases',
];

export default function About() {
    return (
        <main id="main">
            <div className="wrap">
                <header className="page-head">
                    <h1>Built so researchers can see why, not just what.</h1>
                    <div className="prose" style={{ marginTop: 32 }}>
                        <p>
                            InsightScholar uses transformer models trained on large academic corpora such as ArXiv and OpenAlex.
                            It turns each abstract into a semantic embedding, so papers can be found by the ideas they contain
                            rather than the exact words they use.
                        </p>
                        <p>
                            Tag filtering keeps results precise and current. Explainable AI methods, SHAP and Anchors, make
                            the reasoning behind each recommendation visible, which is what academic work needs before it can
                            trust a tool.
                        </p>
                    </div>
                </header>
            </div>

            <section className="band">
                <div className="wrap">
                    <div className="band-head">
                        <h2>From open-access archive to explained result in five stages.</h2>
                    </div>
                    <ol className="pipeline">
                        {stages.map((s) => (
                            <li className="stage" key={s.title}>
                                <div>
                                    <h3>{s.title}</h3>
                                    <p>{s.body}</p>
                                    <span className="output"><b>Output:</b> {s.output}</span>
                                </div>
                                <img src={s.img} alt="" loading="lazy" />
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="band">
                <div className="wrap">
                    <div className="band-head">
                        <h2>The stack.</h2>
                    </div>
                    <div className="stack">
                        {stack.map((g) => (
                            <div key={g.title}>
                                <h3>{g.title}</h3>
                                <ul>
                                    {g.items.map((it, i) => <li key={i}>{it}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="band" style={{ paddingBottom: 'clamp(80px, 10vw, 136px)' }}>
                <div className="wrap">
                    <div className="band-head">
                        <h2>What comes next.</h2>
                        <p>Planned for future releases.</p>
                    </div>
                    <ul className="roadmap">
                        {roadmap.map((r) => <li key={r}>{r}</li>)}
                    </ul>
                </div>
            </section>
        </main>
    );
}
