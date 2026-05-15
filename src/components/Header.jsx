import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/map', label: '지도' },
  { to: '/analyze', label: '분석' },
  { to: '/compare', label: '비교' },
  { to: '/insights', label: '인사이트' },
  { to: '/about', label: '팀' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(255,255,255,0.92)' : 'var(--canvas)',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: '1px solid var(--hairline)',
        transition: 'background 0.2s, backdrop-filter 0.2s',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link to="/" style={{ textDecoration: 'none' }}>
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: 'var(--brand-blue-deep)',
              letterSpacing: '-0.3px',
            }}
          >
            BizSpot AI
          </span>
        </Link>

        <nav style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: location.pathname === link.to ? 'var(--brand-blue-deep)' : 'var(--ink-body)',
                textDecoration: 'none',
                transition: 'color 0.15s',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/analyze">
            <button
              style={{
                background: 'var(--brand-blue-deep)',
                color: '#fff',
                border: 'none',
                borderRadius: 9999,
                padding: '8px 18px',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'opacity 0.15s',
              }}
              onMouseOver={(e) => (e.target.style.opacity = 0.85)}
              onMouseOut={(e) => (e.target.style.opacity = 1)}
            >
              분석 시작
            </button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
