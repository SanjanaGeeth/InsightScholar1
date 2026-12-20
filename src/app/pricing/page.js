import Link from 'next/link';

export const metadata = {
    title: 'Pricing | InsightScholar',
    description: 'Simple, transparent pricing for researchers and institutions.',
};

const plans = [
    {
        name: 'Basic',
        price: '$0',
        per: 'per month',
        blurb: 'Semantic search for students and individual researchers.',
        items: ['100 searches a month', 'SciBERT embeddings', 'Standard filters'],
        off: ['Explanation charts'],
        cta: 'Start free',
    },
    {
        name: 'Pro',
        tag: 'Most chosen',
        price: '$29',
        per: 'per month',
        blurb: 'Full explanations for every result, for researchers who search daily.',
        items: ['Unlimited searches', 'Full explanations with SHAP and LIME', 'Citation graph alerts', 'Export to Zotero and Mendeley'],
        cta: 'Choose Pro',
        primary: true,
    },
    {
        name: 'Institutional',
        price: 'Custom',
        blurb: 'API access and custom indexing for universities and labs.',
        items: ['Bulk API access', 'Private document indexing', 'Single sign-on', 'Dedicated account manager'],
        cta: 'Talk to us',
    },
];

export default function Pricing() {
    return (
        <main id="main">
            <div className="wrap">
                <header className="page-head">
                    <h1>Start free. Upgrade when you need the reasoning.</h1>
                    <p className="lede">Every plan includes semantic search. Paid plans add full explanations and higher limits.</p>
                </header>

                <div className="plans">
                    {plans.map((p) => (
                        <section key={p.name} className={`plan${p.primary ? ' is-featured' : ''}`} aria-labelledby={`plan-${p.name}`}>
                            <div className="plan-head">
                                <h2 id={`plan-${p.name}`}>{p.name}</h2>
                                {p.tag && <span className="plan-tag">{p.tag}</span>}
                            </div>
                            <div className="price">
                                {p.price} {p.per && <span>{p.per}</span>}
                            </div>
                            <p>{p.blurb}</p>
                            <ul>
                                {p.items.map((i) => <li key={i}>{i}</li>)}
                                {p.off?.map((i) => (
                                    <li key={i} className="is-off"><span className="visually-hidden">Not included: </span>{i}</li>
                                ))}
                            </ul>
                            <Link href="/contact" className={`btn${p.primary ? ' btn-primary' : ''}`}>{p.cta}</Link>
                        </section>
                    ))}
                </div>

                <p className="fineprint" style={{ marginBottom: 'clamp(80px, 10vw, 136px)' }}>
                    InsightScholar is in early access. Prices may change before general release; early users keep their rate.
                </p>
            </div>
        </main>
    );
}
