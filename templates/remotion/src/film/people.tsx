// People and foreground fillers for this film: faces at lit windows, and things that fill the bottom of a frame.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { noise, P, rnd } from '../engine/core';
import { Glow, useStage } from '../engine/stage';
import { Barrel, Chair, Crate, Lantern, Plank } from '../engine/sets';
import { Look, Puppet } from '../engine/Puppet';

const LN = '#2a1230';

/** a lit window with a person in it, head and shoulders, centre at x,y */
export const FaceWindow: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; look: Look; pose: P; s?: number; second?: { look: Look; pose: P } }> = ({ id, x, y, w = 200, h = 230, look, pose, s = 0.8, second }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y})`}>
      <Glow x={0} y={0} r={w * 1.15} color="#FFB347" o={0.65 + noise(f / 2.5, 3) * 0.2} />
      <defs><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.32} /></clipPath></defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.32} fill="#FFD27A" />
      <g clipPath={`url(#${id})`}>
        {second && <Puppet look={second.look} pose={second.pose} x={w * 0.24} y={s * 392} s={s * 0.9} frame={f + 7} rim="#FFE0A0" shadow={false} />}
        <Puppet look={look} pose={pose} x={second ? -w * 0.17 : 0} y={s * 356} s={s} frame={f} rim="#FFE0A0" shadow={false} />
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.32} fill="none" stroke="#F6E3C0" strokeWidth={18} />
      <rect x={-w / 2 - 12} y={h / 2 - 4} width={w + 24} height={24} rx={6} fill="#F6E3C0" stroke={LN} strokeWidth={4} />
    </g>
  );
};

/** a house wall with a roof; the windows are passed in; y is the foot of the wall */
export const FamilyHouse: React.FC<{ x: number; y: number; rot?: number; children: React.ReactNode }> = ({ x, y, rot = 0, children }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-270} y={-440} width={540} height={760} fill="#B4645A" stroke={LN} strokeWidth={6} />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M-270,${-410 + i * 46} h540`} stroke="#5A2848" strokeWidth={5} opacity={0.45} />)}
    <rect x={150} y={-700} width={54} height={130} fill="#8A4050" stroke={LN} strokeWidth={6} />
    <path d="M-312,-436 L0,-640 L312,-436 Z" fill="#4B2E5E" stroke={LN} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-312,-436 L0,-640 L312,-436" stroke="#F6E3C0" strokeWidth={14} fill="none" strokeLinejoin="round" />
    {children}
  </g>
);

type Item = 'crate' | 'barrel' | 'chair' | 'plank' | 'lantern' | 'hat' | 'case';
const Thing: React.FC<{ kind: Item }> = ({ kind }) => {
  if (kind === 'crate') return <Crate x={0} y={60} />;
  if (kind === 'barrel') return <g transform="rotate(68)"><Barrel x={0} y={85} /></g>;
  if (kind === 'chair') return <g transform="rotate(-38)"><Chair x={0} y={110} s={0.9} /></g>;
  if (kind === 'lantern') return <Lantern x={0} y={-60} s={1.5} />;
  if (kind === 'hat') return <g><ellipse rx={86} ry={20} fill="#EBCB86" stroke={LN} strokeWidth={5} /><path d="M-46,-4 C-46,-66 46,-66 46,-4Z" fill="#EBCB86" stroke={LN} strokeWidth={5} /><path d="M-45,-18 h90" stroke="#C8324A" strokeWidth={12} /></g>;
  if (kind === 'case') return <g><rect x={-95} y={-58} width={190} height={116} rx={16} fill="#9C5A44" stroke={LN} strokeWidth={6} /><path d="M-40,-58 v-24 h80 v24" fill="none" stroke={LN} strokeWidth={10} /><path d="M-95,-8 h190" stroke="#E8C9A0" strokeWidth={12} /></g>;
  return <Plank x={0} y={0} len={300} w={48} color="#8A5636" />;
};
/** things bobbing in the water across the bottom of the picture, in screen space. [x 0..1, y 0..1, kind, size, tilt] */
export const Float: React.FC<{ items: [number, number, Item, number?, number?][]; speed?: number }> = ({ items, speed = 1 }) => {
  const f = useCurrentFrame(), { W, H } = useStage();
  const k = Math.min(W, H) / 1080;
  return (
    <g>{items.map(([x, y, kind, s = 1, r = 0], i) => (
      <g key={i} transform={`translate(${W * x - f * speed * (1.2 + rnd(i) * 1.6) * 0.5 + Math.sin(f / 17 + i) * 8},${H * y + Math.sin(f / (11 / speed) + i * 2) * 16}) rotate(${r + Math.sin(f / 13 + i) * 7}) scale(${s * k})`}>
        <Thing kind={kind} />
        {kind !== 'lantern' && <path d="M-170,34 q45,-18 90,0 t90,0 t90,0 t70,0 V90 H-170Z" fill="#1E6A7A" opacity={0.85} />}
      </g>
    ))}</g>
  );
};

/** townspeople seen close in the bottom corners, in screen space: depth, and no bare floor */
export const Heads: React.FC<{ people: { x: number; look: Look; pose: P; s?: number; y?: number }[]; tint?: string }> = ({ people, tint = '#3A1840' }) => {
  const f = useCurrentFrame(), { W, H, portrait } = useStage();
  return (
    <g style={{ filter: 'blur(1.5px)' }}>{people.map((p, i) => {
      const s = (p.s ?? 1.3) * (portrait ? 1 : 0.72);
      return <Puppet key={i} look={p.look} pose={p.pose} x={W * p.x} y={H * (p.y ?? 0.785) + s * 450 + Math.sin(f / 19 + i * 2) * 6} s={s} frame={f + i * 11} rim="#FFD07A" tint={tint} tintK={0.22} shadow={false} />;
    })}</g>
  );
};

/** fish under a calm sea, in screen space: [x 0..1, y 0..1, size, direction, colour] */
export const Fish: React.FC<{ items: [number, number, number, 1 | -1, string][] }> = ({ items }) => {
  const f = useCurrentFrame(), { W, H } = useStage();
  const k = Math.min(W, H) / 1080;
  return (
    <g>{items.map(([x, y, s, d, c], i) => {
      const t = Math.sin(f / 3.2 + i * 2) * 14;
      return (
        <g key={i} transform={`translate(${W * x + d * f * (1.6 + rnd(i + 2))},${H * y + Math.sin(f / 14 + i) * 14}) scale(${s * k * d},${s * k})`}>
          <path d={`M-52,0 L-98,${-30 + t} L-98,${30 + t} Z`} fill={c} stroke={LN} strokeWidth={5} strokeLinejoin="round" />
          <ellipse rx={62} ry={32} fill={c} stroke={LN} strokeWidth={5} />
          <path d="M-8,-30 q22,-24 40,2Z" fill={c} stroke={LN} strokeWidth={4} />
          <circle cx={34} cy={-7} r={9} fill="#fff" /><circle cx={37} cy={-7} r={5} fill={LN} />
          <circle cx={84 + (f % 20) * 0.4} cy={-14 - (f % 20) * 2} r={6} fill="none" stroke="#E9FFFB" strokeWidth={3} opacity={1 - (f % 20) / 20} />
        </g>
      );
    })}</g>
  );
};
