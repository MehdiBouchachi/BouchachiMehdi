import { ImageResponse } from 'next/og';
import { site } from './site';

export const socialImageSize = { width: 1200, height: 630 };

/** Sharing picture: the title on an ink ground, with the two rising strokes of the logo. */
export function socialImage(title: string, line: string) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0c1016', color: '#eef1f5' }}>
        <svg width="96" height="68" viewBox="0 0 50 35.3"><path fill="#7fb0ff" d="M44.6 35.2H12.5L27.4 9.4h5.3L20.2 31.1h16.7l-4.4-7.6 1.3-2.2h5.7L30 4.8 32.7.2 47.4 25.6h-8.3z" /><path fill="#3e7cfd" d="M27 9.3h-6.3L5.8 34.9l-.2.3H0L20.6 0z" /></svg>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: title.length > 24 ? 76 : 104, letterSpacing: -3, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 34, marginTop: 28, color: '#a3adb9' }}>{line}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#a3adb9' }}>{`${site.shortName}, ${site.role}`}</div>
      </div>
    ),
    socialImageSize,
  );
}
