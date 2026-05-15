import { useState } from 'react'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
} from 'recharts'
import ScoreBadge from '../components/ScoreBadge'
import ProgressBar from '../components/ProgressBar'
import FootnoteBand from '../components/FootnoteBand'
import SectionEyebrow from '../components/SectionEyebrow'

const districts = ['동구', '서구', '남구', '북구', '광산구']
const dongMap = {
  동구: ['계림동', '서석동', '충장로', '지산동'],
  서구: ['화정동', '풍암동', '쌍촌동', '치평동'],
  남구: ['봉선동', '주월동', '진월동', '방림동'],
  북구: ['용봉동', '신안동', '문흥동', '일곡동'],
  광산구: ['첨단동', '수완동', '운남동', '비아동'],
}
const typeOptions = ['카페', '음식점', '편의점', '베이커리', '분식']

const mockResult = {
  score: 87,
  label: '서구 화정동 · 카페',
  categories: [
    { name: '수요가능성', value: 78 },
    { name: '경쟁강도', value: 91 },
    { name: '업종궁합', value: 83 },
    { name: '접근성', value: 72 },
    { name: '비용부담', value: 68 },
  ],
  shap_up: [
    { text: '반경 300m 내 동일 업종 수 낮음', value: '+12.4' },
    { text: '최근접 버스정류장 85m', value: '+8.1' },
    { text: '유동 배후인구 밀도 상위 30%', value: '+6.8' },
  ],
  shap_down: [
    { text: '공시지가 상위 25% 구간', value: '-9.2' },
    { text: '건물 노후도 18년 이상', value: '-4.7' },
    { text: '반경 500m 내 편의시설 다양성 낮음', value: '-3.1' },
  ],
}

export default function AnalyzePage() {
  const [selectedDistrict, setSelectedDistrict] = useState('')
  const [selectedDong, setSelectedDong] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleAnalyze = () => {
    if (!selectedDistrict || !selectedDong || !selectedType) return
    setLoading(true)
    setTimeout(() => {
      setResult(mockResult)
      setLoading(false)
    }, 900)
  }

  const selectStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: 12,
    border: '1px solid var(--hairline)',
    fontSize: 14,
    background: '#fff',
    color: 'var(--ink-body)',
    cursor: 'pointer',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' fill='none' stroke='%238e8e93' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 12px center',
  }

  return (
    <div style={{ minHeight: 'calc(100vh - 56px)', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>

        {/* INPUT */}
        <div
          style={{
            background: '#fff',
            borderRadius: 20,
            padding: '32px',
            border: '1px solid var(--hairline)',
            marginBottom: 28,
          }}
        >
          <SectionEyebrow>입지 분석</SectionEyebrow>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: 'var(--ink)', margin: '0 0 8px', letterSpacing: '-0.5px' }}>
            분석 조건을 선택하세요
          </h1>
          <p style={{ fontSize: 14, color: 'var(--ink-muted)', marginBottom: 28 }}>
            광주광역시 내 창업을 고려하는 위치와 업종을 선택합니다.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-meta)', display: 'block', marginBottom: 8 }}>
                자치구
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => { setSelectedDistrict(e.target.value); setSelectedDong('') }}
                style={selectStyle}
              >
                <option value="">자치구 선택</option>
                {districts.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>

            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-meta)', display: 'block', marginBottom: 8 }}>
                동/지역
              </label>
              <select
                value={selectedDong}
                onChange={(e) => setSelectedDong(e.target.value)}
                disabled={!selectedDistrict}
                style={{ ...selectStyle, opacity: !selectedDistrict ? 0.5 : 1 }}
              >
                <option value="">동 선택</option>
                {(dongMap[selectedDistrict] || []).map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>

            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-meta)', display: 'block', marginBottom: 8 }}>
                업종
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                style={selectStyle}
              >
                <option value="">업종 선택</option>
                {typeOptions.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              onClick={handleAnalyze}
              disabled={!selectedDistrict || !selectedDong || !selectedType}
              style={{
                background: (!selectedDistrict || !selectedDong || !selectedType) ? 'var(--hairline)' : 'var(--brand-blue-deep)',
                color: (!selectedDistrict || !selectedDong || !selectedType) ? 'var(--ink-meta)' : '#fff',
                border: 'none',
                borderRadius: 9999,
                padding: '12px 32px',
                fontSize: 14,
                fontWeight: 600,
                cursor: (!selectedDistrict || !selectedDong || !selectedType) ? 'not-allowed' : 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {loading ? '분석 중...' : '분석하기 →'}
            </button>
          </div>
        </div>

        {/* RESULT */}
        {result && (
          <div>
            {/* Top row: Score Card + Radar */}
            <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 20, marginBottom: 20 }}>
              {/* Score Card */}
              <div
                style={{
                  background: 'var(--brand-blue-deep)',
                  borderRadius: 24,
                  padding: '36px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.06em', marginBottom: 20 }}>
                  입지 적합도 점수
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, marginBottom: 14 }}>
                  <span style={{ fontSize: 64, fontWeight: 700, color: '#fff', lineHeight: 1 }}>{result.score}</span>
                  <span style={{ fontSize: 20, fontWeight: 600, color: 'rgba(255,255,255,0.55)', paddingBottom: 6 }}>/100</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: 14 }}>
                  {result.label}
                </div>
                <ScoreBadge score={result.score} />

                <div style={{ marginTop: 28, borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 20 }}>
                  {result.categories.map((cat) => (
                    <div key={cat.name} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{cat.name}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 60, height: 4, background: 'rgba(255,255,255,0.15)', borderRadius: 9999, overflow: 'hidden' }}>
                          <div style={{ width: `${cat.value}%`, height: '100%', background: 'rgba(255,255,255,0.7)', borderRadius: 9999 }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600, color: '#fff', minWidth: 24 }}>{cat.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Radar Chart */}
              <div
                style={{
                  background: '#fff',
                  borderRadius: 20,
                  padding: '28px',
                  border: '1px solid var(--hairline)',
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>범주별 점수</div>
                <div style={{ fontSize: 12, color: 'var(--ink-meta)', marginBottom: 16 }}>5개 분석 범주 레이더 차트</div>
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={result.categories}>
                    <PolarGrid stroke="var(--hairline)" />
                    <PolarAngleAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--ink-muted)', fontWeight: 500 }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      dataKey="value"
                      stroke="var(--brand-blue-deep)"
                      fill="var(--brand-blue-deep)"
                      fillOpacity={0.15}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Details */}
            <div
              style={{
                background: '#fff',
                borderRadius: 20,
                padding: '28px',
                border: '1px solid var(--hairline)',
                marginBottom: 20,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', marginBottom: 20 }}>5개 범주 상세</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
                {result.categories.map((cat) => (
                  <div
                    key={cat.name}
                    style={{
                      background: 'var(--surface)',
                      borderRadius: 12,
                      padding: '16px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--brand-blue-deep)', marginBottom: 4, lineHeight: 1 }}>
                      {cat.value}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--ink-meta)', marginBottom: 8 }}>/100</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-body)' }}>{cat.name}</div>
                    <div style={{ marginTop: 10, height: 4, background: 'var(--hairline)', borderRadius: 9999, overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${cat.value}%`,
                          background: 'linear-gradient(to right, var(--brand-blue-deep), var(--brand-blue-soft))',
                          borderRadius: 9999,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SHAP Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
              <div
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  padding: '24px',
                  border: '1px solid var(--hairline)',
                  borderLeft: '4px solid var(--success-text)',
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--success-text)', marginBottom: 16 }}>
                  ✅ 점수 상승 요인
                </div>
                {result.shap_up.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' }}>
                    <span style={{ fontSize: 13, color: 'var(--ink-body)', lineHeight: 1.4 }}>· {item.text}</span>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: 'var(--brand-blue-deep)',
                        whiteSpace: 'nowrap',
                        marginLeft: 12,
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  padding: '24px',
                  border: '1px solid var(--hairline)',
                  borderLeft: '4px solid var(--warn-text)',
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--warn-text)', marginBottom: 16 }}>
                  ⚠️ 점수 하락 요인
                </div>
                {result.shap_down.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' }}>
                    <span style={{ fontSize: 13, color: 'var(--ink-body)', lineHeight: 1.4 }}>· {item.text}</span>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: 'var(--error)',
                        whiteSpace: 'nowrap',
                        marginLeft: 12,
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <FootnoteBand>
              * 분석 데이터 출처: 소상공인시장진흥공단 상가정보 (2024 Q4), 건축물대장, 개별공시지가, 광주광역시 버스정류장 위치 데이터<br />
              * SHAP 값은 XGBoost 모델 기준 각 피처의 점수 기여도를 나타냅니다.
            </FootnoteBand>
          </div>
        )}

        {!result && !loading && (
          <div
            style={{
              textAlign: 'center',
              padding: '80px 24px',
              background: '#fff',
              borderRadius: 20,
              border: '1px solid var(--hairline)',
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink-muted)' }}>
              위에서 자치구, 동, 업종을 선택하고 분석을 시작하세요
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
