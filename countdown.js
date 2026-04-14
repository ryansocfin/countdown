import { ImageResponse } from '@vercel/og';

export const config = {
  runtime: 'edge',
};

export default function handler() {
  const target = new Date('2026-05-19T08:00:00+07:00').getTime();
  const now = Date.now();
  const diff = target - now;

  let d = 0, h = 0, m = 0, s = 0;

  if (diff > 0) {
    d = Math.floor(diff / 86400000);
    h = Math.floor((diff % 86400000) / 3600000);
    m = Math.floor((diff % 3600000) / 60000);
    s = Math.floor((diff % 60000) / 1000);
  }

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          background: '#e7f0e3',
          width: '600px',
          height: '150px',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '20px',
          fontSize: 32,
          fontWeight: 'bold',
          color: '#355e3b',
        }}
      >
        <Box value={d} label="Hari" />
        <Box value={h} label="Jam" />
        <Box value={m} label="Menit" />
        <Box value={s} label="Detik" />
      </div>
    ),
    { width: 600, height: 150 }
  );
}

function Box({ value, label }) {
  return (
    <div
      style={{
        background: '#ffffff',
        padding: '10px 15px',
        borderRadius: 10,
        textAlign: 'center',
      }}
    >
      <div>{String(value).padStart(2, '0')}</div>
      <div style={{ fontSize: 14 }}>{label}</div>
    </div>
  );
}