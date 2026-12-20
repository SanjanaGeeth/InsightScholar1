import { ImageResponse } from 'next/og'

// Route segment config
export const runtime = 'edge'

// Image metadata
export const size = {
    width: 512,
    height: 512,
}
export const contentType = 'image/png'

// Image generation
export default function Icon() {
    return new ImageResponse(
        (
            // ImageResponse JSX element
            <div
                style={{
                    fontSize: 320,
                    background: '#2340c8',
                    color: '#f2f3ee',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'serif',
                    fontStyle: 'italic',
                }}
            >
                Is.
            </div>
        ),
        // ImageResponse options
        {
            // For convenience, we can set the size here too
            ...size,
        }
    )
}
