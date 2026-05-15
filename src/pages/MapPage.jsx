import { useState } from 'react'
import { Link } from 'react-router-dom'
import ScoreBadge from '../components/ScoreBadge'
import ProgressBar from '../components/ProgressBar'

const mockResults = [
  { id: 1, name: '서구 화정동 A지점', type: '카페', score: 87, demand: 78, compete: 91, fit: 83, access: 72, cost: 68, district: '서구' },
  { id: 2, name: '광산구 첨단동 B지점', type: '카페', score: 91, demand: 88, compete: 93, fit: 89, access: 85, cost: 90, district: '광산구' },
  { id: 3, name: '북구 용봉동 C지점', type: '음식점', score: 72, demand: 65, compete: 70, fit: 74, access: 80, cost: 75, district: '북구' },
  { id: 4, name: '남구 봉선동 D지점', type: '편의점', score: 78, demand: 80, compete: 75, fit: 78, access: 70, cost: 72, district: '남구' },
  { id: 5, name: '동구 계림동 E지점', type: '음식점', score: 65, demand: 60, compete: 68, fit: 66, access: 62, cost: 58, district: '동구' },
  { id: 6, name: '서구 풍암동 F지점', type: '카페', score: 82, demand: 79, compete: 85, fit: 80, access: 76, cost: 71, district: '서구' },
]

const districtOptions = ['전체', '동구', '서구', '남구', '북구', '광산구']
const typeOptions = ['전체', '카페', '음식점', '편의점']
const radiusOptions = ['300m', '500m']

const mapPoints = [
  { name: '서구 화정동', score: 87, x: 32, y: 55 },
  { name: '광산구 첨단동', score: 91, x: 18, y: 40 },
  { name: '북구 용봉동', score: 72, x: 48, y: 25 },
  { name: '남구 봉선동', score: 78, x: 44, y: 70 },
  { name: '동구 계림동', score: 65, x: 58, y: 48 },
  { name: '서구 풍암동', score: 82, x: 28, y: 65 },
  { name: '북구 매곡동', score: 68, x: 38, y: 18 },
  { name: '광산구 수완동', score: 85, x: 12, y: 55 },
]

const getColor = (score) => {
  if (score >= 80) return '#166534'
  if (score >= 60) return '#1456f0'
  if (score >= 40) return '#d97706'
  return '#dc2626'
}

export default function MapPage() {
  const [district, setDistrict] = useState('전체')
  const [type, setType] = useState('전체')
  const [radius, setRadius] = useState('500m')
  const [selected, setSelected] = useState(null)

  const filtered = mockResults.filter(
    (r) =>
      (district === '전체' || r.district === district) &&
      (type === '전체' || r.type === type)
  )

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 56px)', overflow: 'hidden' }}>
      {/* LEFT PANEL */}
      <div
        style={{
          width: 320,
          background: 'var(--surface)',
          borderRight: '1px solid var(--hairline)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Filter */}
        <div style={{ padding: '20px 16px', borderBottom: '1px solid var(--hairline)', background: '#fff' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)', marginBottom: 16 }}>필터</div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-meta)', display: 'block', marginBottom: 6 }}>자치구</label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: 9999,
                border: '1px solid var(--hairline)',
                fontSize: 13,
                background: '#fff',
                color: 'var(--ink-body)',
                cursor: 'pointer',
              }}
            >
              {districtOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-meta)', display: 'block', marginBottom: 6 }}>업종</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: 9999,
                border: '1px solid var(--hairline)',
                fontSize: 13,
                background: '#fff',
                color: 'var(--ink-body)',
                cursor: 'pointer',
              }}
            >
              {typeOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-meta)', display: 'block', marginBottom: 6 }}>분석 반경</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {radiusOptions.map((r) => (
                <button
                  key={r}
                  onClick={() => setRadius(r)}
                  style={{
                    flex: 1,
                    padding: '7px 0',
                    borderRadius: 9999,
                    border: radius === r ? 'none' : '1px solid var(--hairline)',
                    background: radius === r ? 'var(--brand-blue-deep)' : '#fff',
                    color: radius === r ? '#fff' : 'var(--ink-body)',
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              style={{
                flex: 1,
                padding: '9px 0',
                borderRadius: 9999,
                background: 'var(--brand-blue-deep)',
                color: '#fff',
                border: 'none',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              필터 적용
            </button>
            <button
              onClick={() => { setDistrict('전체'); setType('전체'); setRadius('500m') }}
              style={{
                padding: '9px 16px',
                borderRadius: 9999,
                background: '#fff',
                color: 'var(--ink-body)',
                border: '1px solid var(--hairline)',
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              초기화
            </button>
          </div>
        </div>

        {/* Result List */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '12px 12px' }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-meta)', marginBottom: 10, padding: '0 4px' }}>
            {filtered.length}개 결과
          </div>
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item)}
              style={{
                background: selected?.id === item.id ? '#f0f6ff' : '#fff',
                border: selected?.id === item.id ? '1px solid var(--brand-blue-deep)' : '1px solid var(--hairline)',
                borderRadius: 12,
                padding: '14px',
                marginBottom: 8,
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)', marginBottom: 2 }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-meta)' }}>{item.type}</div>
                </div>
                <ScoreBadge score={item.score} />
              </div>
              <div>
                {[
                  { label: '경쟁강도', value: item.compete },
                  { label: '접근성', value: item.access },
                  { label: '비용부담', value: item.cost },
                ].map((row) => (
                  <ProgressBar key={row.label} label={row.label} value={row.value} />
                ))}
              </div>
              <Link to={`/analyze?id=${item.id}`} style={{ textDecoration: 'none' }}>
                <div style={{ marginTop: 10, fontSize: 12, fontWeight: 600, color: 'var(--brand-blue-deep)' }}>
                  상세 분석 →
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* MAP AREA */}
      <div style={{ flex: 1, position: 'relative', background: '#e8f0fe', overflow: 'hidden' }}>
        {/* Placeholder map */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
          }}
        >
          <div style={{ fontSize: 48 }}>🗺️</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink-muted)' }}>광주광역시 지도 (Leaflet.js)</div>
          <div style={{ fontSize: 13, color: 'var(--ink-meta)' }}>실제 구현 시 react-leaflet 연동</div>
        </div>

        {/* Score markers */}
        {mapPoints.map((pt) => (
          <div
            key={pt.name}
            style={{
              position: 'absolute',
              left: `${pt.x}%`,
              top: `${pt.y}%`,
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              cursor: 'pointer',
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: getColor(pt.score),
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                fontWeight: 700,
                margin: '0 auto 4px',
                boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
                border: '3px solid #fff',
              }}
            >
              {pt.score}
            </div>
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: 'var(--ink)',
                background: 'rgba(255,255,255,0.95)',
                padding: '2px 6px',
                borderRadius: 4,
                whiteSpace: 'nowrap',
              }}
            >
              {pt.name.split(' ')[1]}
            </span>
          </div>
        ))}

        {/* Legend */}
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            right: 24,
            background: 'rgba(255,255,255,0.96)',
            borderRadius: 12,
            padding: '14px 16px',
            border: '1px solid var(--hairline)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-meta)', marginBottom: 8, letterSpacing: '0.06em' }}>
            적합도 범례
          </div>
          {[
            { color: '#166534', label: '80+ 적합' },
            { color: '#1456f0', label: '60–79 양호' },
            { color: '#d97706', label: '40–59 보통' },
            { color: '#dc2626', label: '~39 주의' },
          ].map((item) => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: item.color }} />
              <span style={{ fontSize: 12, color: 'var(--ink-body)' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
