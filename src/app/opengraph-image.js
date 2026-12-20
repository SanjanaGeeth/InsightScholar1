import { ImageResponse } from 'next/og'

// Route segment config
export const runtime = 'edge'

// Image metadata
export const alt = 'InsightScholar Open Graph Image'
export const size = {
    width: 1200,
    height: 630,
}
export const contentType = 'image/png'

// Image generation
export default async function Image() {
    return new ImageResponse(
        (
            // ImageResponse JSX element
            <div
                style={{
                    background: '#f2f3ee',
                    color: '#18202b',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '72px 80px',
                    borderTop: '16px solid #2340c8',
                    fontFamily: 'serif',
                }}
            >
                <div style={{ fontSize: 44, display: 'flex' }}>
                    Insight<span style={{ fontStyle: 'italic', color: '#2340c8' }}>Scholar</span>
                </div>
                <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: '-0.02em', maxWidth: 960 }}>
                    Research papers, recommended with their reasons.
                </div>
            </div>
        ),
        // ImageResponse options
        {
            // For convenience, we can set the size here too
            ...size,
        }
    )
}
