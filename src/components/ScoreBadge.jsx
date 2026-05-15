export default function ScoreBadge({ score }) {
  const getStyle = () => {
    if (score >= 80) return { bg: 'var(--success-bg)', color: 'var(--success-text)' }
    if (score >= 60) return { bg: 'var(--brand-blue-pale)', color: 'var(--brand-blue-deep)' }
    if (score >= 40) return { bg: 'var(--warn-bg)', color: 'var(--warn-text)' }
    return { bg: '#fee2e2', color: 'var(--error)' }
  }

  const { bg, color } = getStyle()

  return (
    <span
      style={{
        background: bg,
        color,
        fontSize: 11,
        fontWeight: 600,
        padding: '3px 8px',
        borderRadius: 9999,
        display: 'inline-block',
        letterSpacing: '0.2px',
      }}
    >
      {score}점
    </span>
  )
}
