export const metadata = {
    title: 'Early access | InsightScholar',
    description: 'Request early access to InsightScholar.',
};

export default function Contact() {
    return (
        <main id="main">
            <div className="wrap">
                <header className="page-head">
                    <h1>Request early access.</h1>
                    <p className="lede">Tell us what you research and we will get in touch when a place opens up.</p>
                </header>

                <div className="contact-grid">
                    <div className="contact-copy">
                        <dl>
                            <dt>Who it is for</dt>
                            <dd>Students, researchers, research groups and university libraries.</dd>
                            <dt>What you get</dt>
                            <dd>Semantic search across ArXiv and OpenAlex, with an explanation for every result.</dd>
                            <dt>Institutions</dt>
                            <dd>Mention your organisation in the form to discuss API access and private indexing.</dd>
                        </dl>
                    </div>
                    <div className="form-frame">
                        <iframe src="https://forms.gle/PPCrc4GJTd3LM2DQA" title="Early access form">Loading…</iframe>
                    </div>
                </div>
            </div>
        </main>
    );
}
