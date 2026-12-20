import Link from 'next/link';

export const metadata = {
    title: 'Page not found | InsightScholar',
    description: 'The page you are looking for could not be found.',
};

export default function NotFound() {
    return (
        <main id="main">
            <div className="wrap notfound">
                <p className="big" aria-hidden="true">404</p>
                <h1 style={{ marginTop: 24 }}>This page is not in the index.</h1>
                <p className="lede" style={{ marginTop: 20 }}>The link may be out of date, or the address mistyped.</p>
                <div className="actions">
                    <Link href="/" className="btn btn-primary">Go to the homepage</Link>
                </div>
            </div>
        </main>
    );
}
