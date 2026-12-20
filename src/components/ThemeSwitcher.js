"use client";

// The theme lives on <html data-theme>, set before paint by the script in layout.js.
// Both icons render; CSS shows the one that matches, so no client state is needed.
export default function ThemeSwitcher() {
    const toggle = () => {
        const root = document.documentElement;
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        try {
            localStorage.setItem('theme', next);
        } catch (e) {
            // Storage can be blocked; the theme still applies for this visit.
        }
    };

    return (
        <button type="button" className="icon-btn theme-btn" onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme">
            <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
            </svg>
            <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" />
                <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
            </svg>
        </button>
    );
}
