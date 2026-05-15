export default function FootnoteBand({ children }) {
  return (
    <div
      style={{
        background: 'var(--surface-soft)',
        padding: '12px 18px',
        borderRadius: 8,
        fontSize: 11,
        color: 'var(--ink-meta)',
        fontWeight: 400,
        marginTop: 16,
      }}
    >
      {children}
    </div>
  )
}
