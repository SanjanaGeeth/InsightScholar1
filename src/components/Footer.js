import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="wrap">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link href="/" className="wordmark">
                            Insight<em>Scholar</em>
                        </Link>
                        <p>Research paper recommendations that show their reasoning.</p>
                    </div>
                    <ul className="footer-nav">
                        <li><Link href="/features">Features</Link></li>
                        <li><Link href="/about">How it works</Link></li>
                        <li><Link href="/pricing">Pricing</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </div>
                <div className="footer-base">
                    <span>&copy; 2026 InsightScholar</span>
                    <span>Built on ArXiv and OpenAlex open-access data</span>
                </div>
            </div>
        </footer>
    );
}
