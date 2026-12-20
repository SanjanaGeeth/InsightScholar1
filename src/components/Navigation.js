"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeSwitcher from './ThemeSwitcher';

export const links = [
    { href: '/', label: 'Home' },
    { href: '/features', label: 'Features' },
    { href: '/about', label: 'How it works' },
    { href: '/pricing', label: 'Pricing' },
];

export default function Navigation() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    return (
        <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
            <div className="wrap">
                <Link href="/" className="wordmark" aria-label="InsightScholar home">
                    Insight<em>Scholar</em>
                </Link>

                <nav aria-label="Main">
                    <ul className="nav-links">
                        {links.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} aria-current={pathname === l.href ? 'page' : undefined}>
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="nav-tools">
                    <ThemeSwitcher />
                    <Link href="/contact" className="btn btn-primary">Request early access</Link>
                    <button
                        type="button"
                        className="icon-btn menu-btn"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
                        </svg>
                    </button>
                </div>
            </div>

            <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
                <ul>
                    {[...links, { href: '/contact', label: 'Contact' }].map((l) => (
                        <li key={l.href}>
                            <Link href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} aria-current={pathname === l.href ? 'page' : undefined}>
                                {l.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link href="/contact" className="btn btn-primary" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Request early access</Link>
            </div>
        </header>
    );
}
