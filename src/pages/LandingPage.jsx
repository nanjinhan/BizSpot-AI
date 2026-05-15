import { Link } from 'react-router-dom'
import SectionEyebrow from '../components/SectionEyebrow'

const howItWorks = [
  {
    num: '01',
    title: '위치 선택',
    desc: '광주광역시 5개 자치구 중 창업을 고려하는 지역을 지도에서 직접 선택하세요.',
    icon: '📍',
  },
  {
    num: '02',
    title: '업종 선택',
    desc: '카페, 음식점, 편의점 등 생활밀착형 업종 중 창업할 업종을 선택합니다.',
    icon: '🏪',
  },
  {
    num: '03',
    title: '점수 확인',
    desc: '5개 범주 가중합 알고리즘이 0~100점 입지 적합도 점수와 근거를 제공합니다.',
    icon: '📊',
  },
]

const scoreCategories = [
  { label: '수요가능성', weight: 35, color: '#1456f0' },
  { label: '경쟁강도', weight: 25, color: '#3b82f6' },
  { label: '업종궁합', weight: 20, color: '#60a5fa' },
  { label: '접근성', weight: 10, color: '#93c5fd' },
  { label: '비용부담', weight: 10, color: '#bfdbfe' },
]

const previewInsights = [
  {
    tag: '인사이트',
    title: '좋은 상권 ≠ 창업하기 좋은 상권',
    desc: '유동인구가 높을수록 경쟁강도와 임대료가 올라 실제 적합도는 낮아지는 역설적 패턴이 관찰됩니다.',
    dark: true,
  },
  {
    tag: '경쟁 분석',
    title: '경쟁도 임계점',
    desc: '반경 300m 내 동일 업종이 5개 이상이면 적합도가 평균 22점 하락합니다.',
    dark: false,
  },
  {
    tag: '지역 인사이트',
    title: '광산구 생활권 잠재력',
    desc: '주거 확장 지역 특성상 생활밀착형 업종에서 가장 높은 평균 적합도(88점)를 기록합니다.',
    dark: false,
  },
]

const teamMembers = [
  { name: '박진한', role: '팀장', detail: '웹 프론트엔드 · AI 모델' },
  { name: '최서진', role: '프론트엔드', detail: '지도 시각화 · 대시보드 UI' },
  { name: '박시훈', role: '데이터/AI', detail: '데이터 수집 · XGBoost · SHAP' },
  { name: '장유민', role: '기획', detail: '기획 · 보고서 · 발표' },
  { name: '윤은지', role: '기획', detail: '기획 · 보고서 · 발표' },
]

const districts = [
  { name: '동구', score: 71, x: 52, y: 48 },
  { name: '서구', score: 83, x: 32, y: 52 },
  { name: '남구', score: 78, x: 42, y: 68 },
  { name: '북구', score: 75, x: 44, y: 28 },
  { name: '광산구', score: 88, x: 18, y: 44 },
]

const getScoreColor = (score) => {
  if (score >= 80) return '#166534'
  if (score >= 60) return '#1456f0'
  if (score >= 40) return '#d97706'
  return '#dc2626'
}

export default function LandingPage() {
  return (
    <div>
      {/* HERO */}
      <section
        style={{
          background: 'var(--dark-section)',
          padding: '100px 24px 80px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-block',
              background: 'rgba(20,86,240,0.2)',
              border: '1px solid rgba(20,86,240,0.4)',
              borderRadius: 9999,
              padding: '4px 14px',
              marginBottom: 24,
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand-blue-soft)', letterSpacing: '0.06em' }}>
              광주광역시 · 공공데이터 기반 분석
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(36px, 6vw, 60px)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.1,
              letterSpacing: '-1.5px',
              margin: '0 0 20px',
            }}
          >
            BizSpot AI
          </h1>

          <p
            style={{
              fontSize: 'clamp(16px, 2.5vw, 22px)',
              fontWeight: 500,
              color: 'rgba(255,255,255,0.72)',
              marginBottom: 40,
              lineHeight: 1.5,
            }}
          >
            창업 입지를 데이터로 결정하다<br />
            <span style={{ fontSize: 15, fontWeight: 400, color: 'rgba(255,255,255,0.5)' }}>
              감이 아닌 공공데이터로 소상공인 창업 입지를 분석합니다
            </span>
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64 }}>
            <Link to="/map">
              <button
                style={{
                  background: 'var(--brand-blue-deep)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 9999,
                  padding: '12px 28px',
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                지도에서 시작하기
              </button>
            </Link>
            <Link to="/analyze">
              <button
                style={{
                  background: 'transparent',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: 9999,
                  padding: '12px 28px',
                  fontSize: 15,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                분석 방법 보기
              </button>
            </Link>
          </div>

          {/* KPI Strip */}
          <div
            style={{
              background: 'var(--brand-blue-deep)',
              borderRadius: 16,
              padding: '28px 16px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 0,
            }}
          >
            {[
              { num: '5', label: '개 자치구' },
              { num: '30만+', label: '점포 데이터' },
              { num: '6개', label: '데이터 소스' },
            ].map((kpi, i) => (
              <div
                key={i}
                style={{
                  textAlign: 'center',
                  borderRight: i < 2 ? '1px solid rgba(255,255,255,0.15)' : 'none',
                  padding: '0 16px',
                }}
              >
                <div style={{ fontSize: 34, fontWeight: 700, color: '#fff', lineHeight: 1 }}>{kpi.num}</div>
                <div style={{ fontSize: 12, fontWeight: 400, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: 'var(--canvas)', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionEyebrow>HOW IT WORKS</SectionEyebrow>
            <h2 style={{ fontSize: 32, fontWeight: 700, color: 'var(--ink)', margin: '0 0 10px', letterSpacing: '-0.5px' }}>
              3단계로 완성되는 입지 분석
            </h2>
            <p style={{ fontSize: 15, color: 'var(--ink-muted)', margin: 0 }}>
              복잡한 데이터를 쉽고 직관적으로
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {howItWorks.map((item) => (
              <div
                key={item.num}
                style={{
                  background: '#fff',
                  border: '1px solid var(--hairline)',
                  borderRadius: 16,
                  padding: '28px 24px',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'var(--brand-blue-deep)',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                    width: 32,
                    height: 32,
                    borderRadius: 9999,
                    marginBottom: 16,
                  }}
                >
                  {item.num}
                </div>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: 'var(--ink)', margin: '0 0 8px' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 14, color: 'var(--ink-body)', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCORE STRUCTURE */}
      <section style={{ background: 'var(--surface)', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
            <div>
              <SectionEyebrow>SCORING MODEL</SectionEyebrow>
              <h2 style={{ fontSize: 32, fontWeight: 700, color: 'var(--ink)', margin: '0 0 12px', letterSpacing: '-0.5px' }}>
                5개 범주 가중합 점수 구조
              </h2>
              <p style={{ fontSize: 15, color: 'var(--ink-muted)', marginBottom: 32, lineHeight: 1.6 }}>
                공공데이터 기반 6개 데이터 소스를 분석해<br />
                XGBoost + SHAP 모델로 점수와 근거를 함께 제공합니다.
              </p>

              <div>
                {scoreCategories.map((cat) => (
                  <div key={cat.label} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink-body)' }}>{cat.label}</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: cat.color }}>{cat.weight}%</span>
                    </div>
                    <div
                      style={{
                        height: 8,
                        background: 'var(--hairline)',
                        borderRadius: 9999,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${cat.weight}%`,
                          background: cat.color,
                          borderRadius: 9999,
                          maxWidth: '100%',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'var(--dark-section)',
                borderRadius: 24,
                padding: '36px 32px',
                color: '#fff',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand-blue-soft)', marginBottom: 20, letterSpacing: '0.06em' }}>
                SCORE FORMULA
              </div>
              <div style={{ fontFamily: 'monospace', fontSize: 13, lineHeight: 2, color: 'rgba(255,255,255,0.85)' }}>
                <div><span style={{ color: '#60a5fa' }}>S</span> = 0.35 × 수요가능성</div>
                <div style={{ paddingLeft: 24 }}>+ 0.25 × <span style={{ color: '#f87171' }}>(1 - 경쟁강도)</span></div>
                <div style={{ paddingLeft: 24 }}>+ 0.20 × 업종궁합</div>
                <div style={{ paddingLeft: 24 }}>+ 0.10 × 접근성</div>
                <div style={{ paddingLeft: 24 }}>+ 0.10 × <span style={{ color: '#f87171' }}>(1 - 비용부담)</span></div>
                <div style={{ marginTop: 12, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 12, color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>
                  ← 역방향 지표: 낮을수록 유리
                </div>
              </div>
              <div
                style={{
                  marginTop: 24,
                  background: 'rgba(20,86,240,0.25)',
                  borderRadius: 10,
                  padding: '12px 16px',
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.7)',
                  lineHeight: 1.6,
                }}
              >
                최종 점수 = LinearScale(S, 0→100)<br />
                모델: XGBoost (주력) · SHAP 설명 연동
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSIGHT PREVIEW */}
      <section style={{ background: 'var(--canvas)', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionEyebrow>DISTRICT INSIGHTS</SectionEyebrow>
            <h2 style={{ fontSize: 32, fontWeight: 700, color: 'var(--ink)', margin: '0 0 10px', letterSpacing: '-0.5px' }}>
              광주 5개 구 미리보기
            </h2>
          </div>

          {/* District Map Preview */}
          <div
            style={{
              background: 'var(--surface)',
              borderRadius: 20,
              padding: '32px',
              marginBottom: 32,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 32,
              alignItems: 'center',
            }}
          >
            {/* Simple visual map */}
            <div
              style={{
                position: 'relative',
                height: 260,
                background: '#e8f0fe',
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 13, color: 'var(--ink-meta)' }}>광주광역시 지도 영역</span>
              </div>
              {districts.map((d) => (
                <div
                  key={d.name}
                  style={{
                    position: 'absolute',
                    left: `${d.x}%`,
                    top: `${d.y}%`,
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: getScoreColor(d.score),
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 12,
                      fontWeight: 700,
                      margin: '0 auto 4px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                    }}
                  >
                    {d.score}
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink)', background: 'rgba(255,255,255,0.9)', padding: '1px 5px', borderRadius: 4 }}>
                    {d.name}
                  </span>
                </div>
              ))}
            </div>

            <div>
              {districts.map((d) => (
                <div
                  key={d.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 0',
                    borderBottom: '1px solid var(--hairline)',
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink-body)' }}>{d.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div
                      style={{
                        height: 6,
                        width: 80,
                        background: 'var(--hairline)',
                        borderRadius: 9999,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${d.score}%`,
                          background: getScoreColor(d.score),
                          borderRadius: 9999,
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: getScoreColor(d.score),
                        minWidth: 32,
                        textAlign: 'right',
                      }}
                    >
                      {d.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insight Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            {previewInsights.map((ins, i) => (
              <div
                key={i}
                style={{
                  background: ins.dark ? 'var(--dark-section)' : '#fff',
                  border: ins.dark ? 'none' : '1px solid var(--hairline)',
                  borderRadius: ins.dark ? 20 : 16,
                  padding: '24px',
                  boxShadow: i === 0 ? '0 0 0 1px rgba(44,30,116,0.08), 0 8px 24px rgba(44,30,116,0.16)' : 'none',
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: ins.dark ? 'var(--brand-blue-soft)' : 'var(--brand-blue-deep)',
                    letterSpacing: '0.06em',
                    display: 'block',
                    marginBottom: 10,
                  }}
                >
                  {ins.tag}
                </span>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: ins.dark ? '#fff' : 'var(--ink)',
                    margin: '0 0 8px',
                    lineHeight: 1.35,
                  }}
                >
                  {ins.title}
                </h3>
                <p style={{ fontSize: 13, color: ins.dark ? 'rgba(255,255,255,0.65)' : 'var(--ink-muted)', lineHeight: 1.6, margin: 0 }}>
                  {ins.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section style={{ background: 'var(--dark-section)', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionEyebrow>TEAM</SectionEyebrow>
            <h2 style={{ fontSize: 32, fontWeight: 700, color: '#fff', margin: '0 0 10px', letterSpacing: '-0.5px' }}>
              프로젝트 팀
            </h2>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>인공지능학부 팀 프로젝트</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
            {teamMembers.map((member, i) => (
              <div
                key={i}
                style={{
                  background: '#1e2730',
                  borderRadius: 20,
                  padding: '24px 16px',
                  textAlign: 'center',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: 'var(--brand-blue-deep)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 14px',
                    fontSize: 16,
                    fontWeight: 700,
                    color: '#fff',
                  }}
                >
                  {member.name[0]}
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 4 }}>{member.name}</div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: 'var(--brand-blue-soft)',
                    marginBottom: 6,
                    letterSpacing: '0.04em',
                  }}
                >
                  {member.role}
                </div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>{member.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: '#0f1318',
          padding: '32px 24px',
          textAlign: 'center',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)', margin: 0 }}>
          BizSpot AI — 공공데이터 기반 창업 입지 1차 필터링 도구<br />
          광주광역시 소상공인 AI 분석 서비스 · 인공지능학부 팀 프로젝트
        </p>
      </footer>
    </div>
  )
}
