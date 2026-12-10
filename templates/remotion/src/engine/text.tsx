// Screen text (HTML over the picture): word-by-word captions, name cards, big numbers, stamps, date cards.
// All sizes assume the short side of the frame is 1080 px, which is true for 1080x1920 and 1920x1080.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadCap } from '@remotion/google-fonts/Baloo2';
import { loadFont as loadDisp } from '@remotion/google-fonts/AlfaSlabOne';
import { loadFont as loadSerif } from '@remotion/google-fonts/Fraunces';
import { clamp, pop } from './core';
import { PARTS, Word } from './time';
import theme from '../theme.json';

export const CAP = loadCap('normal', { weights: ['700', '800'], subsets: ['latin'] }).fontFamily;
export const DISP = loadDisp('normal', { weights: ['400'], subsets: ['latin'] }).fontFamily;
export const SERIF = loadSerif('normal', { weights: ['600', '900'], subsets: ['latin'] }).fontFamily;
const T = theme as any;
const INK = '#1E0C2E';

export type Chunk = { words: Word[]; s: number; e: number };
// short phrases: at most 3 words / 18 letters, never across punctuation
export const chunks = (maxWords = T.captionWords ?? 3, maxLen = T.captionChars ?? 17): Chunk[] => {
  const out: Chunk[] = [];
  let cur: Word[] = [];
  const all = PARTS.flatMap((p) => p.words);
  all.forEach((w, i) => {
    cur.push(w);
    const next = all[i + 1];
    const len = cur.map((x) => x.t).join(' ').length;
    const end = /[.,!?;:]$/.test(w.t);
    const over = next && (len + 1 + next.t.length > maxLen || cur.length >= maxWords);
    const gap = next && next.s - w.e > 0.35;
    if (!next || end || over || gap) { out.push({ words: cur, s: cur[0].s, e: w.e }); cur = []; }
  });
  out.forEach((c, i) => { c.e = i + 1 < out.length ? Math.min(out[i + 1].s, c.e + 0.7) : c.e + 0.7; });
  return out;
};
const CHUNKS = chunks();

export const Captions: React.FC = () => {
  const f = useCurrentFrame(), { width: W, height: H } = useVideoConfig();
  const t = f / 30, portrait = H > W;
  const c = CHUNKS.find((x) => t >= x.s - 0.05 && t < x.e);
  if (!c) return null;
  const k = pop(f, Math.round((c.s - 0.05) * 30), 6);
  const size = portrait ? 88 : 72;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 40, right: 40, top: H * (portrait ? 0.725 : 0.815), display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '0 8px', transform: `scale(${0.86 + 0.14 * k})`, fontFamily: CAP, fontWeight: 800, fontSize: size, lineHeight: 1.18, textTransform: 'uppercase' }}>
        {c.words.map((w, i) => {
          const on = t >= w.s - 0.04 && (i === c.words.length - 1 || t < c.words[i + 1].s - 0.04);
          const text = w.t.replace(/[.,;:]+$/, '');
          return (
            <span key={i} style={{ display: 'inline-block', padding: '0 14px', borderRadius: 22, background: on ? (T.highlight || '#FFC93C') : 'transparent', color: on ? INK : '#FFFFFF', WebkitTextStroke: on ? '0px' : `${size * 0.17}px ${INK}`, paintOrder: 'stroke fill', textShadow: on ? 'none' : `0 ${size * 0.09}px 0 rgba(30,12,46,0.55)`, boxShadow: on ? `0 ${size * 0.1}px 0 rgba(30,12,46,0.45)` : 'none', transform: on ? 'rotate(-1.6deg) scale(1.04)' : 'none' }}>{text}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const useBox = () => { const f = useCurrentFrame(), { width: W, height: H } = useVideoConfig(); return { f, W, H, portrait: H > W }; };

/** a name card: who this is. at / out in shot frames */
export const NameCard: React.FC<{ name: string; sub?: string; at: number; out?: number; x?: number; y?: number; color?: string }> = ({ name, sub, at, out = 1e9, x, y, color = '#FFC93C' }) => {
  const { f, W, H, portrait } = useBox();
  const k = pop(f, at, 9) * (1 - clamp((f - out) / 6));
  if (k <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: W * (x ?? 0.5), top: H * (y ?? (portrait ? 0.105 : 0.07)), transform: `translate(-50%,0) scale(${k}) rotate(-1.5deg)`, textAlign: 'center', whiteSpace: 'nowrap' }}>
      <div style={{ background: '#FFF4DC', border: `6px solid ${INK}`, borderRadius: 20, padding: '10px 40px 14px', boxShadow: `0 12px 0 rgba(30,12,46,0.4)` }}>
        <div style={{ fontFamily: DISP, fontSize: portrait ? 68 : 56, color: INK, letterSpacing: 1 }}>{name}</div>
        {sub && <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: portrait ? 36 : 30, color: '#7A3550', marginTop: -2 }}>{sub}</div>}
      </div>
      <div style={{ width: 130, height: 14, borderRadius: 7, background: color, margin: '10px auto 0', border: `4px solid ${INK}` }} />
    </div>
  );
};

/** a huge number or word with a small line under it */
export const Big: React.FC<{ text: string; sub?: string; at: number; out?: number; y?: number; x?: number; color?: string; size?: number; count?: [number, number, number?]; suffix?: string; prefix?: string }> = ({ text, sub, at, out = 1e9, x, y, color = '#FFD34E', size, count, suffix = '', prefix = '' }) => {
  const { f, W, H, portrait } = useBox();
  const k = pop(f, at, 9) * (1 - clamp((f - out) / 6));
  if (k <= 0) return null;
  // never wider or lower than the frame: shrink long text, then pull the centre in
  const longest = count ? (prefix + Math.round(count[1]).toLocaleString('en-US') + suffix) : text;
  const sz = Math.min(size ?? (portrait ? 250 : 210), (W * 0.94) / (longest.length * 0.62 + 0.12));
  const half = (longest.length * 0.62 + 0.12) * sz / 2;
  const cx = Math.min(W - half - 20, Math.max(half + 20, W * (x ?? 0.5)));
  const top = Math.min(H * (y ?? 0.08), H - sz * 1.7);
  const shown = count ? prefix + Math.round(count[0] + (count[1] - count[0]) * (1 - Math.pow(1 - clamp((f - at) / (count[2] ?? 22)), 3))).toLocaleString('en-US') + suffix : text;
  return (
    <div style={{ position: 'absolute', left: cx, top, transform: `translate(-50%,0) scale(${k})`, textAlign: 'center', whiteSpace: 'nowrap' }}>
      <div style={{ fontFamily: DISP, fontSize: sz, lineHeight: 1.1, color, WebkitTextStroke: `${sz * 0.12}px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 ${sz * 0.07}px 0 rgba(30,12,46,0.55)` }}>{shown}</div>
      {sub && <div style={{ display: 'inline-block', fontFamily: CAP, fontWeight: 800, fontSize: portrait ? 52 : 44, color: '#FFF4DC', background: INK, borderRadius: 16, padding: '0 30px', marginTop: 4, textTransform: 'uppercase', letterSpacing: 3 }}>{sub}</div>}
    </div>
  );
};

/** a rubber stamp that slams down */
export const Stamp: React.FC<{ text: string; at: number; out?: number; x?: number; y?: number; color?: string; rot?: number; size?: number }> = ({ text, at, out = 1e9, x = 0.5, y = 0.3, color = '#D7263D', rot = -9, size }) => {
  const { f, W, H, portrait } = useBox();
  if (f < at || f >= out) return null;
  const d = f - at, k = d < 5 ? 2.4 - 1.4 * (d / 5) : 1;
  const wide = text.length * 0.68 + 0.8;   // width in font sizes: letters, padding, border
  const sz = Math.min(size ?? (portrait ? 128 : 112), (W * 0.92) / wide);
  const half = wide * sz / 2 + sz * 0.2;   // room for the tilt
  const tall = sz * 0.9 + half * Math.abs(Math.sin((rot * Math.PI) / 180));
  const cx = Math.min(W - half, Math.max(half, W * x)), cy = Math.min(H - tall, Math.max(tall, H * y));
  return (
    <div style={{ position: 'absolute', left: cx, top: cy, transform: `translate(-50%,-50%) scale(${k}) rotate(${rot}deg)`, opacity: clamp(d / 3), whiteSpace: 'nowrap' }}>
      <div style={{ fontFamily: DISP, fontSize: sz, color, border: `${sz * 0.1}px solid ${color}`, borderRadius: 24, padding: `0 ${sz * 0.3}px`, background: 'rgba(255,244,220,0.95)', boxShadow: `0 14px 0 rgba(30,12,46,0.35)` }}>{text}</div>
    </div>
  );
};

/** a tear-off calendar leaf for dates */
export const DateCard: React.FC<{ month: string; day: string; year: string; at: number; out?: number; x?: number; y?: number }> = ({ month, day, year, at, out = 1e9, x = 0.5, y }) => {
  const { f, W, H, portrait } = useBox();
  const k = pop(f, at, 10) * (1 - clamp((f - out) / 6));
  if (k <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: W * x, top: H * (y ?? (portrait ? 0.1 : 0.08)), transform: `translate(-50%,0) scale(${k}) rotate(3deg)`, width: portrait ? 390 : 330, textAlign: 'center', background: '#FFF4DC', border: `7px solid ${INK}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 16px 0 rgba(30,12,46,0.4)' }}>
      <div style={{ background: '#C8324A', color: '#FFF4DC', fontFamily: CAP, fontWeight: 800, fontSize: 52, letterSpacing: 4 }}>{month}</div>
      <div style={{ fontFamily: DISP, fontSize: portrait ? 190 : 160, lineHeight: 1.08, color: INK }}>{day}</div>
      <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 54, color: '#7A3550', paddingBottom: 10 }}>{year}</div>
    </div>
  );
};

/** a tag pinned to a point of the screen (labels on things) */
export const Tag: React.FC<{ text: string; at: number; out?: number; x: number; y: number; bg?: string; color?: string; size?: number }> = ({ text, at, out = 1e9, x, y, bg = '#FFF4DC', color = INK, size }) => {
  const { f, W, H, portrait } = useBox();
  const k = pop(f, at, 9) * (1 - clamp((f - out) / 6));
  if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: W * x, top: H * y, transform: `translate(-50%,-50%) scale(${k})`, fontFamily: CAP, fontWeight: 800, fontSize: size ?? (portrait ? 54 : 46), color, background: bg, border: `5px solid ${INK}`, borderRadius: 18, padding: '0 28px', boxShadow: '0 9px 0 rgba(30,12,46,0.4)', whiteSpace: 'nowrap', textTransform: 'uppercase' }}>{text}</div>;
};

// drawn over the picture, not inside the SVG (see Scene)
for (const c of [NameCard, Big, Stamp, DateCard, Tag]) (c as any).hud = true;
