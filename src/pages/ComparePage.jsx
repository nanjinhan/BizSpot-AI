import { useState } from 'react'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Legend,
} from 'recharts'
import ScoreBadge from '../components/ScoreBadge'
import FootnoteBand from '../components/FootnoteBand'
import SectionEyebrow from '../components/SectionEyebrow'

const candidates = [
  {
    id: 1, name: '서구 화정동', type: '카페', score: 87,
    demand: 78, compete: 91, fit: 83, access: 72, cost: 68,
    color: '#1456f0',
  },
  {
    id: 2, name: '북구 용봉동', type: '카페', score: 72,
    demand: 65, compete: 70, fit: 74, access: 80, cost: 75,
    color: '#f05ec1',
  },
  {
    id: 3, name: '광산구 첨단동', type: '카페', score: 91,
    demand: 88, compete: 93, fit: 89, access: 85, cost: 90,
    color: '#10b981',
  },
]

const categories = ['demand', 'compete', 'fit', 'access', 'cost']
const categoryLabels = { demand: '수요가능성', compete: '경쟁강도', fit: '업종궁합', access: '접근성', cost: '비용부담' }

export default function ComparePage() {
  const [selected, setSelected] = useState([0, 1, 2])

  const active = selected.map((i) => candidates[i])
  const maxScore = Math.max(...active.map((c) => c.score))

  const radarData = categories.map((cat) => ({
    name: categoryLabels[cat],
    ...Object.fromEntries(active.map((c) => [c.name, c[cat]])),
  }))

  return (
    <div style={{ minHeight: 'calc(100vh - 56px)', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>

        <div style={{ marginBottom: 32 }}>
          <SectionEyebrow>후보지 비교</SectionEyebrow>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: 'var(--ink)', margin: '0 0 8px', letterSpacing: '-0.5px' }}>
            후보지를 나란히 비교하세요
          </h1>
          <p style={{ fontSize: 14, color: 'var(--ink-muted)' }}>최대 3개 후보지의 적합도를 한눈에 비교합니다.</p>
        </div>

        {/* Compare Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
          {active.map((cand) => {
            const isBest = cand.score === maxScore
            return (
              <div
                key={cand.id}
                style={{
                  background: isBest ? 'var(--brand-blue-deep)' : '#fff',
                  borderRadius: isBest ? 24 : 16,
                  padding: '28px 24px',
                  border: isBest ? 'none' : '1px solid var(--hairline)',
                  position: 'relative',
                }}
              >
                {isBest && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      background: 'rgba(255,255,255,0.2)',
                      borderRadius: 9999,
                      padding: '3px 10px',
                      fontSize: 11,
                      fontWeight: 700,
                      color: '#fff',
                    }}
                  >
                    ★ 최고점
                  </div>
                )}

                <div style={{ marginBottom: 6 }}>
                  <ScoreBadge score={cand.score} />
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: isBest ? '#fff' : 'var(--ink)', margin: '8px 0 2px' }}>
                  {cand.score}점
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: isBest ? 'rgba(255,255,255,0.85)' : 'var(--ink)', marginBottom: 2 }}>
                  {cand.name}
                </div>
                <div style={{ fontSize: 12, color: isBest ? 'rgba(255,255,255,0.55)' : 'var(--ink-meta)', marginBottom: 20 }}>
                  {cand.type}
                </div>

                <div style={{ borderTop: `1px solid ${isBest ? 'rgba(255,255,255,0.12)' : 'var(--hairline)'}`, paddingTop: 16 }}>
                  {categories.map((cat) => {
                    const val = cand[cat]
                    const allVals = active.map((c) => c[cat])
                    const isCatBest = val === Math.max(...allVals)
                    return (
                      <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, alignItems: 'center' }}>
                        <span style={{ fontSize: 12, color: isBest ? 'rgba(255,255,255,0.65)' : 'var(--ink-meta)' }}>
                          {categoryLabels[cat]}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          {isCatBest && !isBest && (
                            <span
                              style={{
                                fontSize: 10,
                                fontWeight: 700,
                                background: 'var(--brand-blue-pale)',
                                color: 'var(--brand-blue-deep)',
                                borderRadius: 4,
                                padding: '1px 5px',
                              }}
                            >
                              최고
                            </span>
                          )}
                          <span
                            style={{
                              fontSize: 13,
                              fontWeight: 600,
                              color: isBest ? '#fff' : (isCatBest ? 'var(--brand-blue-deep)' : 'var(--ink-body)'),
                            }}
                          >
                            {val}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Comparison Table */}
        <div
          style={{
            background: '#fff',
            borderRadius: 16,
            border: '1px solid var(--hairline)',
            overflow: 'hidden',
            marginBottom: 24,
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--surface)' }}>
                <th style={{ padding: '12px 20px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: 'var(--ink-meta)', letterSpacing: '0.06em' }}>
                  구분
                </th>
                {active.map((c) => (
                  <th key={c.id} style={{ padding: '12px 20px', textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderTop: '1px solid var(--hairline)', background: 'rgba(20,86,240,0.03)' }}>
                <td style={{ padding: '14px 20px', fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>종합 점수</td>
                {active.map((c) => (
                  <td key={c.id} style={{ padding: '14px 20px', textAlign: 'center' }}>
                    <ScoreBadge score={c.score} />
                  </td>
                ))}
              </tr>
              {categories.map((cat) => {
                const allVals = active.map((c) => c[cat])
                const maxVal = Math.max(...allVals)
                return (
                  <tr key={cat} style={{ borderTop: '1px solid var(--hairline)' }}>
                    <td style={{ padding: '12px 20px', fontSize: 12, color: 'var(--ink-meta)' }}>
                      {categoryLabels[cat]}
                    </td>
                    {active.map((c) => (
                      <td key={c.id} style={{ padding: '12px 20px', textAlign: 'center' }}>
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: c[cat] === maxVal ? 700 : 400,
                            color: c[cat] === maxVal ? 'var(--brand-blue-deep)' : 'var(--ink-body)',
                          }}
                        >
                          {c[cat]}
                        </span>
                        {c[cat] === maxVal && (
                          <span
                            style={{
                              marginLeft: 4,
                              fontSize: 10,
                              background: 'var(--brand-blue-pale)',
                              color: 'var(--brand-blue-deep)',
                              borderRadius: 4,
                              padding: '1px 4px',
                              fontWeight: 600,
                            }}
                          >
                            최고
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Radar Chart */}
        <div
          style={{
            background: '#fff',
            borderRadius: 20,
            padding: '32px',
            border: '1px solid var(--hairline)',
            marginBottom: 20,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>
            후보지 비교 레이더 차트
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-meta)', marginBottom: 24 }}>
            3개 후보지 5개 범주 동시 비교
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="var(--hairline)" />
              <PolarAngleAxis dataKey="name" tick={{ fontSize: 13, fill: 'var(--ink-muted)', fontWeight: 500 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              {active.map((cand) => (
                <Radar
                  key={cand.id}
                  name={cand.name}
                  dataKey={cand.name}
                  stroke={cand.color}
                  fill={cand.color}
                  fillOpacity={0.1}
                  strokeWidth={2}
                />
              ))}
              <Legend
                wrapperStyle={{ fontSize: 13, fontWeight: 500 }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <FootnoteBand>
          * 비교 데이터는 소상공인시장진흥공단 상가정보 (2024 Q4) 기준입니다.<br />
          * 최고점 후보지는 파란 배경으로 강조 표시됩니다.
        </FootnoteBand>
      </div>
    </div>
  )
}
