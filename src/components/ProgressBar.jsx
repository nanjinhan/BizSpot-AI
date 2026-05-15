import { useEffect, useState } from 'react'

export default function ProgressBar({ label, value, max = 100 }) {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setWidth((value / max) * 100), 80)
    return () => clearTimeout(t)
  }, [value, max])

  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontSize: 12, color: 'var(--ink-meta)', fontWeight: 400 }}>{label}</span>
        <span style={{ fontSize: 12, color: 'var(--ink)', fontWeight: 500 }}>
          {value}/{max}
        </span>
      </div>
      <div
        style={{
          height: 8,
          background: 'var(--surface)',
          borderRadius: 9999,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${width}%`,
            background: 'linear-gradient(to right, var(--brand-blue-deep), var(--brand-blue-soft))',
            borderRadius: 9999,
            transition: 'width 600ms ease-out',
          }}
        />
      </div>
    </div>
  )
}
