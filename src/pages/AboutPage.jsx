import SectionEyebrow from '../components/SectionEyebrow'

const teamMembers = [
  { name: '박진한', role: '팀장', detail: '웹 프론트엔드 · AI 모델 개발', emoji: '💻' },
  { name: '최서진', role: '프론트엔드', detail: '지도 시각화 · 대시보드 UI', emoji: '🗺️' },
  { name: '박시훈', role: '데이터/AI', detail: '데이터 수집 · XGBoost · SHAP', emoji: '🤖' },
  { name: '장유민', role: '기획', detail: '기획 · 보고서 · 발표자료', emoji: '📋' },
  { name: '윤은지', role: '기획', detail: '기획 · 보고서 · 발표자료', emoji: '📊' },
]

const dataSources = [
  { id: 'D1', name: '소상공인 상가정보', format: 'CSV', org: '소상공인시장진흥공단' },
  { id: 'D2', name: '건축물대장', format: 'API JSON', org: '국토교통부' },
  { id: 'D3', name: '상업업무용 실거래가', format: 'API XML', org: '국토교통부' },
  { id: 'D4', name: '개별공시지가', format: 'CSV/SHP', org: '국토교통부' },
  { id: 'D5', name: '버스정류장 위치', format: 'CSV', org: '광주광역시' },
  { id: 'D6', name: '광주 빅데이터 플랫폼', format: '보조', org: '광주광역시' },
]

const techStack = [
  { layer: '프레임워크', tech: 'React 18 + Vite' },
  { layer: '스타일링', tech: 'Tailwind CSS + CSS Variables' },
  { layer: '지도', tech: 'Leaflet.js + React-Leaflet' },
  { layer: '차트', tech: 'Recharts (Radar, Bar, Line)' },
  { layer: '상태관리', tech: 'Zustand' },
  { layer: '백엔드 API', tech: 'Python FastAPI' },
  { layer: 'DB', tech: 'PostgreSQL + PostGIS' },
  { layer: '머신러닝', tech: 'XGBoost, LightGBM, scikit-learn, SHAP' },
  { layer: '배포', tech: 'Vercel (프론트) + Railway (백엔드)' },
]

const schedule = [
  { week: '12주차', task: '데이터 수집 및 전처리, React 프로젝트 세팅, 지도 기본 구현' },
  { week: '13주차', task: '모델 학습 및 성능 비교, 분석 API 개발, 카드/차트 컴포넌트 구현' },
  { week: '14주차', task: 'SHAP 분석 및 설명 카드 연동, 비교/인사이트 페이지 구현' },
  { week: '15주차', task: '통합 테스트, 최종 보고서 작성, 발표자료 구성' },
]

export default function AboutPage() {
  return (
    <div style={{ minHeight: 'calc(100vh - 56px)', background: 'var(--surface)' }}>
      {/* Hero */}
      <div style={{ background: 'var(--dark-section)', padding: '64px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionEyebrow>ABOUT</SectionEyebrow>
          <h1 style={{ fontSize: 36, fontWeight: 800, color: '#fff', margin: '0 0 12px', letterSpacing: '-0.8px' }}>
            BizSpot AI
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', maxWidth: 560, lineHeight: 1.65 }}>
            광주광역시 소상공인을 위한 공공데이터 기반 창업 입지 1차 필터링 도구.<br />
            인공지능학부 팀 프로젝트 · 2024
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>

        {/* Team */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 20 }}>팀 구성</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>
            {teamMembers.map((m) => (
              <div
                key={m.name}
                style={{
                  background: '#fff',
                  border: '1px solid var(--hairline)',
                  borderRadius: 16,
                  padding: '24px 16px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 12 }}>{m.emoji}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>{m.name}</div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: 'var(--brand-blue-deep)',
                    background: 'var(--brand-blue-pale)',
                    borderRadius: 9999,
                    padding: '3px 10px',
                    display: 'inline-block',
                    marginBottom: 8,
                  }}
                >
                  {m.role}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.5 }}>{m.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
          {/* Data Sources */}
          <div
            style={{
              background: '#fff',
              borderRadius: 16,
              padding: '24px',
              border: '1px solid var(--hairline)',
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', marginBottom: 16 }}>데이터 소스</div>
            {dataSources.map((d) => (
              <div key={d.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                <div
                  style={{
                    background: 'var(--brand-blue-pale)',
                    color: 'var(--brand-blue-deep)',
                    fontSize: 11,
                    fontWeight: 700,
                    borderRadius: 6,
                    padding: '3px 7px',
                    minWidth: 28,
                    textAlign: 'center',
                  }}
                >
                  {d.id}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-body)' }}>{d.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-meta)' }}>{d.org} · {d.format}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div
            style={{
              background: '#fff',
              borderRadius: 16,
              padding: '24px',
              border: '1px solid var(--hairline)',
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', marginBottom: 16 }}>기술 스택</div>
            {techStack.map((t) => (
              <div
                key={t.layer}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                  borderBottom: '1px solid var(--surface)',
                }}
              >
                <span style={{ fontSize: 12, color: 'var(--ink-meta)', fontWeight: 500, minWidth: 90 }}>{t.layer}</span>
                <span style={{ fontSize: 12, color: 'var(--ink-body)', textAlign: 'right' }}>{t.tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Schedule */}
        <div
          style={{
            background: '#fff',
            borderRadius: 16,
            padding: '24px',
            border: '1px solid var(--hairline)',
            marginBottom: 20,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', marginBottom: 16 }}>개발 일정</div>
          <div>
            {schedule.map((s, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 20,
                  padding: '12px 0',
                  borderBottom: i < schedule.length - 1 ? '1px solid var(--surface)' : 'none',
                  alignItems: 'flex-start',
                }}
              >
                <div
                  style={{
                    background: 'var(--brand-blue-deep)',
                    color: '#fff',
                    fontSize: 11,
                    fontWeight: 700,
                    borderRadius: 9999,
                    padding: '3px 10px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {s.week}
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-body)', lineHeight: 1.5 }}>{s.task}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer
        style={{
          background: '#0f1318',
          padding: '32px 24px',
          textAlign: 'center',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          marginTop: 40,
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
