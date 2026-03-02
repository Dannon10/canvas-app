import type React from 'react'

export const styles: Record<string, React.CSSProperties> = {
    page: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    card: {
        background: 'var(--surface)',
        border: '1.5px solid var(--border)',
        borderRadius: 16,
        boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
        overflow: 'hidden',
        width: '100%',
        maxWidth: 980,
    },
    header: {
        padding: '18px 28px',
        borderBottom: '1.5px solid var(--border)',
        background: 'var(--surface-secondary)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    logo: {
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: 'var(--accent)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoOuter: {
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: 'var(--accent)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoInner: {
        width: 14,
        height: 14,
        borderRadius: '50%',
        background: '#fff',
    },
    title: {
        fontSize: 18,
        fontWeight: 700,
        letterSpacing: '-0.5px',
        color: 'var(--text-primary)',
    },
    body: {
        display: 'flex',
        minHeight: 520,
    },
}