export default function SectionEyebrow({ children }) {
  return (
    <span
      style={{
        fontSize: 12,
        fontWeight: 600,
        color: 'var(--brand-blue-deep)',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        display: 'block',
        marginBottom: 10,
      }}
    >
      {children}
    </span>
  )
}
