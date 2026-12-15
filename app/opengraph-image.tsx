import { ImageResponse } from 'next/og';

export const alt = 'Shivshankar D. Mali — Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: '#f7f4ee',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 84px',
        color: '#1f1b16',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '14px',
            background: '#161513',
            color: '#f59e0b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            fontWeight: 600,
            letterSpacing: '-0.02em',
          }}
        >
          SM
        </div>
        <span style={{ fontSize: '24px', color: '#5e554a', fontWeight: 500 }}>Portfolio</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <h1
          style={{
            fontSize: '76px',
            fontWeight: 600,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            margin: 0,
          }}
        >
          Shivshankar D. Mali
        </h1>
        <p
          style={{
            fontSize: '34px',
            color: '#b45309',
            fontWeight: 500,
            margin: 0,
          }}
        >
          Software Engineer · AI Systems & Full-Stack Architecture
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(31,27,22,0.12)',
          paddingTop: '28px',
          fontSize: '22px',
          color: '#5e554a',
        }}
      >
        <span>JSPM&apos;s BSIOTR, Pune · Class of 2027</span>
        <span>9.53 CGPA · CodeVita Rank 2143</span>
      </div>
    </div>,
    { ...size }
  );
}
