"use client";
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function EarlyAccessButton({ className = 'btn btn-primary', children = 'Request early access' }) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open]);

    return (
        <>
            <button type="button" className={className} onClick={() => setOpen(true)}>
                {children}
            </button>

            {open && createPortal(
                <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
                    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="ea-title">
                        <div className="modal-bar">
                            <span id="ea-title">Request early access</span>
                            <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close" autoFocus>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                            </button>
                        </div>
                        <iframe src="https://forms.gle/PPCrc4GJTd3LM2DQA" title="Early access form">Loading…</iframe>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}
