import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts'
import SectionEyebrow from '../components/SectionEyebrow'
import FootnoteBand from '../components/FootnoteBand'

const districtData = [
  { name: '동구', score: 71, color: '#3b82f6' },
  { name: '서구', score: 83, color: '#1456f0' },
  { name: '남구', score: 78, color: '#60a5fa' },
  { name: '북구', score: 75, color: '#93c5fd' },
  { name: '광산구', score: 88, color: '#1456f0' },
]

const industryData = [
  { name: '카페', score: 81 },
  { name: '음식점', score: 73 },
  { name: '편의점', score: 76 },
  { name: '베이커리', score: 78 },
  { name: '분식', score: 70 },
  { name: '기타 생활밀착', score: 68 },
]

const modelData = [
  { name: 'Logistic Regression', auroc: 0.72, f1: 0.68, precision: 0.70, recall: 0.66 },
  { name: 'Random Forest', auroc: 0.81, f1: 0.77, precision: 0.79, recall: 0.75 },
  { name: 'XGBoost', auroc: 0.87, f1: 0.84, precision: 0.86, recall: 0.82 },
  { name: 'LightGBM', auroc: 0.85, f1: 0.82, precision: 0.84, recall: 0.80 },
]

const insights = [
  {
    tag: '핵심 인사이트',
    title: '좋은 상권 ≠ 창업하기 좋은 상권',
    desc: '유동인구가 높을수록 경쟁강도와 임대료가 올라, 실제 적합도 점수는 오히려 낮아지는 역설적 패턴이 데이터에서 반복됩니다.',
    featured: true,
  },
  {
    tag: '경쟁 분석',
    title: '경쟁도 임계점',
    desc: '반경 300m 내 동일 업종이 5개 이상이면 적합도가 평균 22점 하락합니다.',
    featured: false,
  },
  {
    tag: '지역 인사이트',
    title: '광산구 생활권 잠재력',
    desc: '주거 확장 지역 특성상 생활밀착형 업종에서 가장 높은 평균 적합도(88점)를 기록합니다.',
    featured: false,
  },
]

export default function InsightsPage() {
  return (
    <div style={{ minHeight: 'calc(100vh - 56px)', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>

        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <SectionEyebrow>DISTRICT INSIGHTS</SectionEyebrow>
          <h1 style={{ fontSize: 32, fontWeight: 700, color: 'var(--ink)', margin: '0 0 10px', letterSpacing: '-0.5px' }}>
            광주 5개 구별 창업 적합도 현황
          </h1>
          <p style={{ fontSize: 15, color: 'var(--ink-muted)' }}>공공데이터 기반 분석 결과</p>
        </div>

        {/* District KPI 5-up */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14, marginBottom: 28 }}>
          {districtData.map((d) => (
            <div
              key={d.name}
              style={{
                background: '#fff',
                border: '1px solid var(--hairline)',
                borderRadius: 16,
                padding: '24px 16px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-meta)', marginBottom: 10 }}>{d.name}</div>
              <div style={{ fontSize: 36, fontWeight: 700, color: d.color, lineHeight: 1 }}>{d.score}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-meta)', marginBottom: 12 }}>/100</div>
              <div style={{ height: 6, background: 'var(--surface)', borderRadius: 9999, overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${d.score}%`,
                    background: d.color,
                    borderRadius: 9999,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Industry Bar Chart */}
        <div
          style={{
            background: '#fff',
            borderRadius: 20,
            padding: '28px',
            border: '1px solid var(--hairline)',
            marginBottom: 28,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>업종별 평균 적합도</div>
          <div style={{ fontSize: 12, color: 'var(--ink-meta)', marginBottom: 24 }}>광주 전체 기준 업종별 평균 입지 적합도 점수</div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={industryData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--hairline)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 13, fill: 'var(--ink-muted)', fontWeight: 500 }} axisLine={false} tickLine={false} />
              <YAxis domain={[50, 100]} tick={{ fontSize: 12, fill: 'var(--ink-meta)' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: 10,
                  border: '1px solid var(--hairline)',
                  fontSize: 13,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                }}
                formatter={(v) => [`${v}점`, '평균 적합도']}
              />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {industryData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.score >= 80 ? 'var(--brand-blue-deep)' : 'var(--brand-blue-soft)'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Key Insights */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 16 }}>주요 인사이트</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            {insights.map((ins, i) => (
              <div
                key={i}
                style={{
                  background: ins.featured ? 'var(--dark-section)' : '#fff',
                  border: ins.featured ? 'none' : '1px solid var(--hairline)',
                  borderRadius: ins.featured ? 20 : 16,
                  padding: '24px',
                  boxShadow: ins.featured ? '0 0 0 1px rgba(44,30,116,0.08), 0 8px 24px rgba(44,30,116,0.16)' : 'none',
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: ins.featured ? 'var(--brand-blue-soft)' : 'var(--brand-blue-deep)',
                    letterSpacing: '0.06em',
                    display: 'block',
                    marginBottom: 10,
                    textTransform: 'uppercase',
                  }}
                >
                  {ins.tag}
                </span>
                <h3
                  style={{
                    fontSize: 17,
                    fontWeight: 700,
                    color: ins.featured ? '#fff' : 'var(--ink)',
                    margin: '0 0 10px',
                    lineHeight: 1.35,
                  }}
                >
                  {ins.title}
                </h3>
                <p style={{ fontSize: 13, color: ins.featured ? 'rgba(255,255,255,0.65)' : 'var(--ink-muted)', lineHeight: 1.65, margin: 0 }}>
                  {ins.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Model Performance */}
        <div
          style={{
            background: 'var(--surface)',
            borderRadius: 20,
            padding: '28px',
            border: '1px solid var(--hairline)',
            marginBottom: 20,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>모델 성능 비교</div>
          <div style={{ fontSize: 12, color: 'var(--ink-meta)', marginBottom: 20 }}>
            4개 머신러닝 모델 분류 성능 지표 (XGBoost 최고 성능)
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: 'var(--ink-meta)', letterSpacing: '0.06em', borderBottom: '1px solid var(--hairline)' }}>
                    모델
                  </th>
                  {['AUROC', 'F1-Score', 'Precision', 'Recall'].map((col) => (
                    <th key={col} style={{ padding: '10px 16px', textAlign: 'center', fontSize: 11, fontWeight: 600, color: 'var(--ink-meta)', letterSpacing: '0.06em', borderBottom: '1px solid var(--hairline)' }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {modelData.map((row, i) => {
                  const isBest = row.name === 'XGBoost'
                  return (
                    <tr
                      key={i}
                      style={{
                        borderBottom: '1px solid var(--hairline)',
                        background: isBest ? 'rgba(20,86,240,0.04)' : 'transparent',
                      }}
                    >
                      <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: isBest ? 700 : 500, color: isBest ? 'var(--brand-blue-deep)' : 'var(--ink-body)' }}>
                        {row.name}
                        {isBest && (
                          <span
                            style={{
                              marginLeft: 8,
                              fontSize: 10,
                              background: 'var(--brand-blue-pale)',
                              color: 'var(--brand-blue-deep)',
                              borderRadius: 4,
                              padding: '2px 6px',
                              fontWeight: 700,
                            }}
                          >
                            주력 모델
                          </span>
                        )}
                      </td>
                      {[row.auroc, row.f1, row.precision, row.recall].map((val, j) => (
                        <td key={j} style={{ padding: '12px 16px', textAlign: 'center', fontSize: 13, fontWeight: isBest ? 700 : 400, color: isBest ? 'var(--brand-blue-deep)' : 'var(--ink-body)' }}>
                          {val.toFixed(2)}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        <FootnoteBand>
          * 분석 데이터 출처: 소상공인시장진흥공단 상가정보 (2024 Q4), 건축물대장, 개별공시지가<br />
          * 모델 평가: 광주광역시 2022–2024 분기별 생존 레이블 기준, 5-fold 교차검증
        </FootnoteBand>
      </div>
    </div>
  )
}
