import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'CU@CAFE Kota Wisata';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 64,
          background: '#1D1D1B',
          color: '#FAF9F6',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
          <div style={{ width: '48px', height: '48px', border: '4px solid #FAF9F6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <div style={{ width: '16px', height: '16px', background: '#FAF9F6' }} />
          </div>
          <div style={{ fontSize: 32, letterSpacing: '0.4em', fontWeight: 'bold' }}>CU@CAFE</div>
        </div>
        <div style={{ fontSize: 72, fontStyle: 'italic', textAlign: 'center', marginBottom: '20px' }}>
          Satu meja, banyak rasa.
        </div>
        <div style={{ fontSize: 32, color: 'rgba(250, 249, 246, 0.7)', textAlign: 'center' }}>
          Kota Wisata Cibubur
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
