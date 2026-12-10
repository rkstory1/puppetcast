// Part 5 to 8: the house, the flood, the train bridge, the family.
import React from 'react';
import { E, clamp, kf, kfPose, noise, ramp, rnd } from '../engine/core';
import { Shot, cue, ps, useShot } from '../engine/time';
import { Glow, Grad, L, Scene, Wash, useAspect } from '../engine/stage';
import { Clouds, Lightning, Motes, Palm, Rain, Sea, Sky, Splash, Wave, Wind } from '../engine/nature';
import { Frame, Ground, House, Lamppost, Lantern, Plank, Town, Trestle, Wall, Window, Chair, bob, drift } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, run } from '../engine/acting';
import { CAST, crowd } from '../engine/cast';
import { Big, CAP, NameCard, Tag } from '../engine/text';
import { camAt, push } from './common';
import { FaceWindow, FamilyHouse, Float, Heads } from './people';

const SEAFOAM = '#8FE8E0';
const NIGHT = '#16204E';

const StormSky: React.FC<{ speed?: number; horizon?: number }> = ({ speed = 70, horizon = -250 }) => <><Sky k="storm" horizon={horizon} /><Clouds k="storm" y={-940} n={8} speed={speed} s={1.35} /></>;
const Debris: React.FC<{ f: number; y: number; n?: number; speed?: number; seed?: number; span?: number }> = ({ f, y, n = 7, speed = 90, seed = 1, span = 1500 }) => (
  <g>{Array.from({ length: n }, (_, i) => <Plank key={i} x={-drift(f, speed * (0.7 + rnd(seed + i) * 0.6), span, seed + i * 7)} y={y + rnd(i + seed) * 130 + bob(f, i, 12, 9)} len={90 + rnd(i * 3 + seed) * 170} w={20 + rnd(i) * 16} rot={bob(f, i + 2, 14, 17) + (rnd(i + 9) - 0.5) * 30} color={['#9C6B45', '#B98A5C', '#6E4A38', '#C97B5A'][i % 4]} />)}</g>
);

// 11. Cline's own house takes in his neighbours
export const Shelter: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tFifty = at(cue(5, 'fifty'));
  const cam = push(f, len, { x: 30, y: -460, w: 980, h: 1200 }, { x: 70, y: -400, w: 800, h: 1000 });
  const runners = [[-560, 0, 0, 2], [-760, 24, 0.4, 5], [-950, 10, 0.7, 4]];
  return (
    <Scene cam={cam} shake={2.5}>
      <StormSky />
      <L p={0.3}><Sea k="storm" y={-290} rows={4} gap={34} amp={22} speed={2.4} foam={0.9} /></L>
      <L p={0.6}><Town y={-70} s={0.5} tint={NIGHT} k={0.55} lit={0.5} seed={14} /></L>
      <L>
        <Ground y={0} color="#4A3A5E" lip="#7A6A9E" />
        <Palm x={-340} y={0} s={1} seed={3} wind={0.9} />
        <House x={190} y={0} w={420} h={400} stilts={130} color="#D9785C" roof="#4B2E5E" lit={0.9} people tint={NIGHT} k={0.2} seed={4} />
        {runners.map(([x, y, ph, i], k) => {
          const r = run(f, { cps: 1.5, phase: ph });
          const px = x + f * 9.5 + 200;
          return <Puppet key={k} look={k === 1 ? CAST.girlC : crowd(i)} pose={{ ...r.pose, ...EMO.worried, ...(k === 0 ? { rhx: 96, rhy: -330, rBend: 0 } : {}) }} x={px} y={44 + y} s={0.7} frame={f} rim={SEAFOAM} tint={NIGHT} tintK={0.3} holdR={k === 0 ? <Lantern x={0} y={6} s={0.9} swing={14} /> : undefined} />;
        })}
        <Sea k="storm" y={52} rows={3} gap={70} amp={14} speed={2.6} foam={0.85} o={0.9} />
      </L>
      <Wind amount={0.8} leaves={false} />
      <Float items={[[0.2, 0.86, 'crate', 1.1, -12], [0.78, 0.9, 'barrel', 1.1]]} speed={0.8} />
      <Rain amount={0.9} slant={0.45} />
      <Lightning at={[6]} x={0.18} />
      <Big text="~50" sub="people inside" at={tFifty - 2} y={0.075} />
    </Scene>
  );
};

// 12. inside: fifty frightened people
export const Inside: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tCline = at(cue(5, "cline's")), tOwn = at(cue(5, 'own'));
  const cam = push(f, len, { x: 0, y: -370, w: 920, h: 1100 }, { x: -30, y: -370, w: 740, h: 920 });
  const LIT = '#FFC06A';
  const T = { tint: '#3A1E4E', tintK: 0.18, rim: LIT };
  const jolt = Math.sin(f / 11) * 1.2;
  return (
    <Scene cam={cam} shake={2} vignette={0.62}>
      <L p={0.8}>
        <Wall color="#9A4B52" stripe="#B8645C" floorY={30} wain="#5E3040" />
        <Window x={40} y={-600} w={300} h={380} curtain="#3E6F6A">
          <Grad x={-200} y={-230} w={400} h={460} stops={[[0, '#0B1030'], [0.7, '#23566A'], [1, '#4E9A8C']]} />
          <Sea k="storm" y={110 - ramp(f, 0, len) * 90} rows={3} gap={34} amp={16} speed={3} w={300} bottom={300} />
          {Array.from({ length: 28 }, (_, i) => { const y = ((rnd(i) * 460 + f * 34) % 460) - 230; return <path key={i} d={`M${rnd(i + 5) * 360 - 180},${y} l-22,50`} stroke="#CFEBFF" strokeWidth={3} opacity={0.6} />; })}
          {f % 52 < 14 && <rect x={-200} y={-230} width={400} height={460} fill="#DDF0FF" opacity={Math.sin(((f % 52) / 14) * Math.PI) * 0.45} />}
        </Window>
        <g transform={`rotate(${jolt} -300 -600)`}><Frame x={-290} y={-580} w={110} h={140}><circle cx={0} cy={-18} r={26} fill="#C99B7A" /><path d="M-44,70 C-40,10 40,10 44,70Z" fill="#6B3F63" /></Frame></g>
      </L>
      <L>
        <Ground y={30} color="#6E3F3A" lip="#B8744E" />
        {[[-370, 0, 6], [-160, -12, 3], [230, -8, 8], [390, 6, 7]].map(([x, y, i]) => <Puppet key={i} look={crowd(i)} pose={{ ...EMO.worried, eyeX: noise(f / 18, i) * 0.9, eyeY: -0.5, ...(i % 2 ? G.clasp : G.chest), headTilt: noise(f / 25, i + 3) * 8 }} x={x} y={y} s={0.84} frame={f} {...T} />)}
        <Puppet look={CAST.isaac} pose={{ ...EMO.determined, turn: f < tOwn ? 0.3 : -0.55, eyeX: f < tOwn ? 0.4 : -0.7, eyeY: f < tOwn ? -0.4 : 0.2, lhx: -64, lhy: -214 }} x={70} y={26} s={0.94} frame={f} {...T} handR="fist" />
        <Puppet look={CAST.cora} pose={{ ...EMO.scared, sweat: 0, open: 0.1, tremble: 0.5, turn: 0.35, eyeX: 0.6, eyeY: -0.2, lhx: -112, lhy: -210, rhx: 16, rhy: -262 }} x={-200} y={106} s={0.96} frame={f} {...T} handL="open" />
        <Puppet look={CAST.girlC} pose={{ ...EMO.scared, sweat: 0, turn: -0.2, eyeY: -0.6, ...G.protect }} x={-340} y={150} s={0.94} frame={f} {...T} />
        <Puppet look={CAST.girlB} pose={{ ...EMO.worried, turn: 0.3, eyeX: 0.5, eyeY: -0.7, ...G.clasp, lhy: -220, rhy: -220 }} x={-76} y={170} s={0.96} frame={f} {...T} />
        <Puppet look={CAST.girlA} pose={{ ...EMO.grieving, tear: 0.5, turn: -0.3, ...G.chest }} x={250} y={150} s={0.98} frame={f} {...T} />
        {/* water creeping in */}
        <g opacity={0.92}><Sea k="storm" y={250 - ramp(f, tCline, len + 30) * 150} rows={3} gap={60} amp={8} speed={1.8} foam={0.7} o={0.85} /></g>
      </L>
      <L p={1.1}><path d="M120,-1800 V-830" stroke="#2a1a28" strokeWidth={7} /><Lantern x={120} y={-832} s={1.35} swing={13} /></L>
    </Scene>
  );
};

// 13. over fifteen feet
export const Rise: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const { portrait } = useAspect();
  const t15 = at(cue(6, 'fifteen'));
  const cam = push(f, len, { x: -30, y: -340, w: 840, h: 1050 }, { x: -30, y: -420, w: 800, h: 1000 });
  const wl = kf(f, [[0, -40], [t15 + 14, -455, E.inOut], [len, -475]]);
  const FT = 30;
  return (
    <Scene cam={cam} shake={2.5}>
      <StormSky />
      <L p={0.55}><Town y={80} s={0.7} tint={NIGHT} k={0.55} lit={0.45} seed={21} /><Sea k="storm" y={wl * 0.62 + 20} rows={3} gap={60} amp={18} speed={2} /></L>
      <L>
        <Ground y={0} color="#4A3A5E" />
        <House x={140} y={0} w={380} h={380} stilts={110} color="#D9785C" roof="#4B2E5E" lit={0.9} people tint={NIGHT} k={0.2} seed={4} />
        <Lamppost x={-190} y={0} s={1} on />
        <Sea k="storm" y={wl} rows={5} gap={105} amp={20} speed={2.6} foam={0.9} o={0.93} />
        <g transform="translate(-340,0)">
          <rect x={-16} y={-570} width={32} height={580} fill="#FFF4DC" stroke="#2a1230" strokeWidth={5} />
          {Array.from({ length: 19 }, (_, i) => <g key={i}><path d={`M-16,${-i * FT} h${i % 5 ? 18 : 32}`} stroke="#B5303A" strokeWidth={5} />{i % 5 === 0 && i > 0 && <text x={-30} y={-i * FT + 14} textAnchor="end" fontFamily={CAP} fontWeight={800} fontSize={44} fill="#FFF4DC" stroke="#1E0C2E" strokeWidth={8} paintOrder="stroke">{i}</text>}</g>)}
          <path d={`M16,${wl} l46,-30 v60 Z`} fill="#FFD34E" stroke="#1E0C2E" strokeWidth={5} />
        </g>
        {/* two on the ridge of the house, holding on */}
        <g>
          <Puppet look={crowd(2)} pose={{ ...EMO.scared, turn: -0.5, eyeY: 0.6, lhx: -96, lhy: -300, rhx: 40, rhy: -250 }} x={95} y={-440} s={0.39} frame={f} rim={SEAFOAM} tint={NIGHT} tintK={0.14} shadow={false} legs={false} />
          <Puppet look={crowd(5)} pose={{ ...EMO.shocked, turn: -0.3, eyeY: 0.7, lhx: -40, lhy: -250, rhx: 100, rhy: -330 }} x={200} y={-440} s={0.39} frame={f + 5} rim={SEAFOAM} tint={NIGHT} tintK={0.14} shadow={false} legs={false} />
        </g>
        {/* a father lifts his girl above the water */}
        <g transform={`translate(0,${wl + 205 + Math.sin(f / 8) * 12})`}>
          <Puppet look={{ ...crowd(4), hat: 'none' }} pose={{ ...EMO.determined, open: 0.35, turn: 0.25, eyeY: -0.5, lhx: -150, lhy: -300 + Math.sin(f / 6) * 40, rhx: 50, rhy: -330 }} x={-70} y={0} s={0.74} frame={f} rim={SEAFOAM} tint={NIGHT} tintK={0.14} shadow={false} legs={false} />
          <Puppet look={CAST.girlB} pose={{ ...EMO.scared, sweat: 0, turn: -0.4, headTilt: -10, lhx: -70, lhy: -290, rhx: 20, rhy: -300 }} x={0} y={-130} s={0.55} frame={f} rim={SEAFOAM} shadow={false} legs={false} />
        </g>
        <Sea k="storm" y={wl + 62} rows={4} gap={100} amp={18} speed={2.8} foam={0.9} o={0.97} />
        <Debris f={f} y={wl + 150} n={5} speed={120} seed={3} />
      </L>
      <Float items={[[0.18, 0.87, 'chair', 1], [0.74, 0.84, 'crate', 1, 14], [0.55, 0.94, 'barrel', 1.2]]} speed={1.2} />
      <Rain amount={0.9} slant={0.5} />
      <Big text="15 FT" sub="of flood water" at={t15 - 6} y={0.045} x={portrait ? 0.5 : 0.78} count={[3, 15, 20]} suffix=" FT" />
      <Lightning at={[t15 + 16]} x={0.85} />
    </Scene>
  );
};

// 14. it rolls across the island
export const Rolled: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const cam = push(f, len, { x: -80, y: -470, w: 1250, h: 1500, r: -2.5 }, { x: 80, y: -420, w: 1100, h: 1350, r: 1.5 });
  const x = kf(f, [[0, 560], [len, -380, E.lin]]);
  return (
    <Scene cam={cam} shake={8}>
      <StormSky speed={130} horizon={-420} />
      <L p={0.35}><Sea k="storm" y={-520} rows={4} gap={50} amp={30} speed={3} foam={0.9} /></L>
      <L p={0.6}><Town y={-210} s={0.45} tint={NIGHT} k={0.45} lit={0.7} seed={31} /><Sea k="storm" y={-250} rows={2} gap={50} amp={30} speed={3.5} bottom={0} /></L>
      <L p={0.85}><g transform={`rotate(${bob(f, 2, 5, 9)} 0 -60)`}><Town y={20} s={0.66} tint={NIGHT} k={0.28} lit={0.6} seed={33} porch={false} /></g></L>
      <L>
        <Sea k="storm" y={-80} rows={3} gap={80} amp={32} speed={3.4} foam={0.9} />
        <Wave x={x} y={120} h={560} k="storm" dir={-1} />
        <Palm x={-330} y={140} s={0.9} seed={2} wind={1.2} />
        <Sea k="storm" y={150} rows={4} gap={90} amp={36} speed={3.8} foam={0.95} />
        <Debris f={f} y={150} n={8} speed={420} seed={11} />
        <g transform={`translate(${-60 - f * 3},${Math.sin(f / 6) * 20}) rotate(${Math.sin(f / 8) * 4} 0 150)`}>
          <Puppet look={{ ...crowd(2), hat: 'none' }} pose={{ ...EMO.shocked, turn: 0.55, eyeX: 0.8, eyeY: -0.6, lhx: 10, lhy: -250, rhx: 150, rhy: -380 }} x={-110} y={330} s={0.94} frame={f} rim={SEAFOAM} tint={NIGHT} tintK={0.1} shadow={false} legs={false} />
          <Puppet look={CAST.cora} pose={{ ...EMO.scared, turn: 0.45, eyeX: 0.7, eyeY: -0.5, lhx: 60, lhy: -270, rhx: 110, rhy: -280 }} x={-290} y={360} s={0.9} frame={f + 4} rim={SEAFOAM} tint={NIGHT} tintK={0.1} shadow={false} legs={false} />
          <Puppet look={CAST.girlA} pose={{ ...EMO.scared, sweat: 0, tear: 0.6, turn: 0.3, eyeY: -0.7, lhx: -60, lhy: -300, rhx: 50, rhy: -300 }} x={90} y={350} s={0.86} frame={f + 9} rim={SEAFOAM} shadow={false} legs={false} />
          <path d="M-480,150 L-370,78 L240,70 L330,160 L260,190 L-440,196Z" fill="#6A3A66" stroke="#2a1230" strokeWidth={7} strokeLinejoin="round" />
          {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-420 + i * 55},128 q27,36 54,0`} fill="#8A4E7E" stroke="#2a1230" strokeWidth={4} />)}
        </g>
        <Sea k="storm" y={205} rows={3} gap={90} amp={30} speed={3.8} foam={0.95} />
      </L>
      <Float items={[[0.82, 0.88, 'barrel', 1.2], [0.3, 0.92, 'case', 1.1, -14]]} speed={5} />
      <Wind amount={1.4} />
      <Rain amount={1} slant={0.65} />
      <Lightning at={[3, 24]} x={0.7} />
    </Scene>
  );
};

// 15. the broken train bridge hits the house
export const Bridge: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const hit = at(cue(6, 'slammed')) + 2;
  const cam = camAt(f, [[0, { x: -90, y: -340, w: 920, h: 1150 }], [hit, { x: 20, y: -340, w: 720, h: 900 }, E.in], [len, { x: 50, y: -330, w: 680, h: 850 }]]);
  const x = kf(f, [[0, -720], [hit, -150, E.in], [hit + 7, -225, E.out], [len + 8, -170]]);
  const lean = f >= hit ? kf(f, [[hit, 0], [hit + 4, 5.5, E.out], [hit + 18, 2, E.inOut]]) : 0;
  return (
    <Scene cam={cam} shake={f >= hit ? Math.max(3, 30 - (f - hit) * 1.8) : 3}>
      <StormSky />
      <L p={0.45}><Town y={-120} s={0.55} tint={NIGHT} k={0.55} lit={0.4} seed={41} /><Sea k="storm" y={-210} rows={3} gap={50} amp={26} speed={2.6} /></L>
      <L>
        <FamilyHouse x={160} y={20} rot={lean}>
          <FaceWindow id="br1" x={-120} y={-285} look={CAST.cora} pose={f < hit ? { ...EMO.scared, turn: -0.7, eyeX: -0.9, open: 0.3 } : { ...EMO.shocked, turn: -0.3, headTilt: 12 }} />
          <FaceWindow id="br2" x={125} y={-285} look={CAST.girlB} pose={f < hit ? { ...EMO.worried, turn: -0.7, eyeX: -0.9 } : { ...EMO.shocked, turn: -0.2, headTilt: 10 }} s={0.86} />
        </FamilyHouse>
        <g transform={`translate(0,${bob(f, 1, 10, 6)})`}><Trestle x={x} y={-170} s={1.25} rot={kf(f, [[0, -12], [hit, 2], [hit + 8, -7]])} /></g>
        <Sea k="storm" y={-96} rows={4} gap={100} amp={26} speed={3} foam={0.95} o={0.96} />
        <Splash x={40} y={-90} at={hit} s={0.9} />
        {f >= hit && Array.from({ length: 12 }, (_, i) => { const t = (f - hit) / 30; return <Plank key={i} x={20 + (rnd(i) - 0.62) * 800 * t} y={-250 - (200 + rnd(i + 3) * 600) * t + 900 * t * t} len={50 + rnd(i + 7) * 90} w={14} rot={rnd(i + 1) * 360 + t * 500 * (i % 2 ? 1 : -1)} color={i % 2 ? '#D9785C' : '#B98A5C'} nails={false} />; })}
      </L>
      <Float items={[[0.2, 0.85, 'case', 1, 10], [0.8, 0.92, 'chair', 1.1]]} speed={2} />
      <Rain amount={0.9} slant={0.5} />
      <Lightning at={[hit]} x={0.25} />
      <Tag text="Broken train bridge" at={4} out={len} x={0.5} y={0.16} />
    </Scene>
  );
};

// 16. again, and again
export const Again: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const h1 = at(cue(6, 'again', 0)) + 4, h2 = at(cue(6, 'again', 1)) + 4;
  const cam = push(f, len, { x: 0, y: -400, w: 760, h: 950 }, { x: 20, y: -400, w: 640, h: 800 });
  const dist = (h: number) => (f < h ? clamp((h - f) / 9) : clamp((f - h) / 9) * 0.7);
  const x = -190 - Math.min(dist(h1), dist(h2)) * 360;
  const since = f >= h2 ? f - h2 : f >= h1 ? f - h1 : 99;
  const crack = (f >= h1 ? 1 : 0) + (f >= h2 ? 1 : 0);
  return (
    <Scene cam={cam} shake={Math.max(2, 34 - since * 2.6)} vignette={0.6}>
      <StormSky />
      <L p={0.7}><Sea k="storm" y={-250} rows={3} gap={80} amp={30} speed={3} /></L>
      <L>
        {/* the wall of the house, close */}
        <rect x={-110} y={-1900} width={1500} height={2500} fill="#9E5A5A" />
        {Array.from({ length: 36 }, (_, i) => <path key={i} d={`M-110,${-1700 + i * 62} h1500`} stroke="#4A2440" strokeWidth={6} opacity={0.5} />)}
        <rect x={-130} y={-1900} width={52} height={2500} fill="#F0D9B8" stroke="#2a1230" strokeWidth={5} />
        <FaceWindow id="ag1" x={190} y={-505} w={320} h={390} s={1.12} look={CAST.cora} second={{ look: CAST.girlC, pose: { ...EMO.scared, sweat: 0, tear: 0.7, turn: -0.5, eyeX: -0.7 } }}
          pose={crack > 0 ? { ...EMO.shocked, turn: -0.5, eyeX: -0.8, headTilt: since < 8 ? -12 : -4, tremble: 0.8 } : { ...EMO.scared, turn: -0.6, eyeX: -0.9 }} />
        {crack > 0 && <path d="M32,-565 L92,-540 L76,-494 L128,-470 L108,-420 M92,-540 L140,-590 L134,-640" stroke="#fff" strokeWidth={6} fill="none" strokeLinejoin="round" opacity={0.85} />}
        {crack > 0 && <path d="M-80,-300 L20,-262 L-6,-190 L104,-150 L60,-96 M20,-262 L110,-300" stroke="#2a0c20" strokeWidth={13} fill="none" strokeLinejoin="round" />}
        {crack > 1 && <path d="M-80,-210 L70,-110 L30,-50 L170,30 L120,90 M30,-50 L-60,20" stroke="#2a0c20" strokeWidth={15} fill="none" strokeLinejoin="round" />}
        <g transform={`translate(${x},-250) rotate(-8)`}><Plank x={-230} y={0} len={600} w={78} color="#8A5636" /><Plank x={-260} y={70} len={500} w={44} rot={6} color="#6E4430" /><path d="M-540,-34 L60,-34" stroke="#3B2A38" strokeWidth={16} /></g>
        {[h1, h2].map((h, k) => f >= h && f < h + 22 && Array.from({ length: 10 }, (_, i) => { const t = (f - h) / 30; return <Plank key={`${k}${i}`} x={-90 + (rnd(i + k * 20) - 0.8) * 800 * t} y={-260 + (rnd(i + 3) - 0.7) * 900 * t + 1300 * t * t} len={40 + rnd(i + 7) * 80} w={13} rot={rnd(i) * 360 + t * 600} color="#B98A5C" nails={false} />; }))}
        <Sea k="storm" y={-80} rows={4} gap={100} amp={30} speed={3} foam={0.9} />
        <Splash x={-120} y={-100} at={h1} s={0.9} />
        <Splash x={-120} y={-100} at={h2} s={1.2} />
      </L>
      <Float items={[[0.76, 0.86, 'plank', 1.2, 18], [0.3, 0.92, 'crate', 1.1, -16]]} speed={2} />
      <Rain amount={0.8} slant={0.5} />
    </Scene>
  );
};

// 17. the house goes down
export const Down: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tDown = at(cue(6, 'went'));
  const cam = push(f, len, { x: 0, y: -380, w: 920, h: 1150 }, { x: 0, y: -330, w: 1000, h: 1250 });
  const rot = kf(f, [[0, 3], [tDown, 11, E.in], [len, 34, E.in]]), sink = kf(f, [[0, 0], [tDown, 90, E.in], [len, 520, E.in]]);
  const lit = f < tDown ? 0.8 - (f % 9 < 3 ? 0.25 : 0) : Math.max(0, 0.7 - (f - tDown) / 16);
  return (
    <Scene cam={cam} shake={5} vignette={0.65}>
      <StormSky />
      <L p={0.45}><Town y={-100} s={0.5} tint={NIGHT} k={0.65} seed={51} /><Sea k="storm" y={-190} rows={3} gap={50} amp={24} speed={2.4} /></L>
      <L>
        <House x={40} y={60 + sink} w={430} h={410} stilts={60} color="#D9785C" roof="#4B2E5E" lit={lit} tint={NIGHT} k={0.28} seed={4} rot={rot} />
        <Sea k="storm" y={-110} rows={5} gap={96} amp={30} speed={2.8} foam={0.95} />
        <Splash x={170} y={-110} at={tDown + 4} s={1.5} />
        <Splash x={-150} y={-100} at={tDown + 10} s={1.1} />
        <Debris f={f} y={-70} n={8} speed={200} seed={7} />
        <g transform={`translate(0,${-170 + Math.sin(f / 9) * 14})`}>
          <Puppet look={{ ...CAST.joseph }} pose={{ ...EMO.shocked, turn: 0.6, eyeX: 0.8, eyeY: -0.5, lhx: -40, lhy: -240, rhx: 100, rhy: -250 }} x={-250} y={330} s={0.9} frame={f} rim={SEAFOAM} tint={NIGHT} tintK={0.18} shadow={false} legs={false} />
          <Puppet look={CAST.girlA} pose={{ ...EMO.grieving, tear: 1, turn: 0.5, eyeY: -0.5, lhx: -20, lhy: -270, rhx: 60, rhy: -270 }} x={-90} y={330} s={0.8} frame={f + 5} rim={SEAFOAM} shadow={false} legs={false} />
          <Puppet look={CAST.girlB} pose={{ ...EMO.scared, sweat: 0, tear: 0.8, turn: 0.7, eyeX: 0.8, eyeY: -0.6 }} x={-390} y={345} s={0.8} frame={f + 9} rim={SEAFOAM} shadow={false} legs={false} />
          <Plank x={-220} y={150} len={560} w={58} rot={-3} color="#8A5636" />
        </g>
        <Sea k="storm" y={40} rows={4} gap={110} amp={22} speed={2.6} foam={0.9} />
      </L>
      <Float items={[[0.8, 0.86, 'barrel', 1.1], [0.62, 0.93, 'hat', 1.1]]} speed={1.6} />
      <Rain amount={1} slant={0.45} />
      <Lightning at={[2]} x={0.8} />
      <Wash color="#0A0E2A" o={ramp(f, len - 8, len + 6) * 0.7} mode="normal" />
    </Scene>
  );
};

// 18. thirty-two: a quiet frame, one small light for each person
export const Lights: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const { portrait } = useAspect();
  const t0 = at(cue(7, 'thirty-two'));
  const cam = push(f, len, { x: 0, y: -400, w: 900, h: 1150 }, { x: 0, y: -440, w: 900, h: 1150 });
  return (
    <Scene cam={cam} vignette={0.6}>
      <Sky k="night" horizon={-200} stars moon={[250, -930]} />
      <Clouds k="night" y={-900} n={4} speed={8} o={0.7} />
      <L p={0.5}><Sea k="night" y={-240} rows={3} gap={50} amp={6} speed={0.5} /></L>
      <L>
        <Sea k="night" y={-80} rows={5} gap={100} amp={9} speed={0.55} foam={0.4} />
        <Plank x={-250 + f * 0.5} y={40 + bob(f, 1, 7)} len={250} rot={-5} color="#5E4650" />
        <Plank x={240 - f * 0.4} y={170 + bob(f, 3, 7)} len={190} rot={9} color="#5E4650" />
        <Lantern x={130} y={-30 + bob(f, 5, 5)} s={0.8} swing={2} />
        {Array.from({ length: 32 }, (_, i) => {
          // a loose sunflower spread, so thirty-two reads as people, not a table
          const ang = i * 2.39996, rad = Math.sqrt((i + 0.5) / 32);
          const born = t0 + ((i * 13) % 32) * 0.85;
          const k = ramp(f, born, born + 16, E.out);
          if (k <= 0) return null;
          const sz = 0.85 + rnd(i + 3) * 0.55;
          const x = Math.cos(ang) * rad * 365 + (rnd(i) - 0.5) * 30 + Math.sin(f / 22 + i) * 7;
          const y = -405 + Math.sin(ang) * rad * 255 + (rnd(i + 8) - 0.5) * 30 + (1 - k) * 160 + bob(f, i, 7, 18) - (f - born) * 0.45;
          const flick = 0.85 + noise(f / 5, i) * 0.15;
          return <g key={i} opacity={k} transform={`translate(${x},${y}) scale(${sz})`}><Glow x={0} y={0} r={62} color="#FFB347" o={0.9 * flick} /><path d={`M0,${-23 * flick} C15,-4 13,12 0,13 C-13,12 -15,-4 0,${-23 * flick}Z`} fill="#FFD36B" /><ellipse cx={0} cy={3} rx={5} ry={8} fill="#FFF8DE" /></g>;
        })}
      </L>
      <Float items={[[0.5, 0.9, 'lantern', 1]]} speed={0.35} />
      <Heads tint="#16204E" people={[{ x: 0.17, look: { ...CAST.isaac, hat: 'none' }, pose: { ...EMO.grieving, tear: 1, turn: 0.5, headTilt: 12, eyeY: 0.4 }, y: 0.8 }, { x: 0.83, look: CAST.girlA, pose: { ...EMO.grieving, tear: 1, turn: -0.5, headTilt: -10, eyeY: -0.6 }, y: 0.84, s: 1.2 }]} />
      <Rain amount={0.18} slant={0.15} o={0.7} />
      <Big text="32" sub="never came out" at={t0 - 2} y={0.07} x={portrait ? 0.5 : 0.2} color="#FFE3A8" />
    </Scene>
  );
};

// a warm memory backdrop
const Memory: React.FC<{ f: number }> = ({ f }) => (
  <>
    <L p={0.3}><Grad x={-2000} y={-2000} w={4000} h={3000} stops={[[0, '#4A2A6A'], [0.45, '#B04E74'], [0.68, '#F29A62'], [1, '#FFD98A']]} />
      <Glow x={0} y={-520} r={620} color="#FFE9A8" o={0.85} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0,-520 L-46,-1900 L46,-1900Z" fill="#FFF2C4" opacity={0.09} transform={`rotate(${i * 22.5 + f * 0.12} 0 -520)`} />)}
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 1300 + Math.sin(f / 30 + i) * 20} cy={-1100 + rnd(i + 9) * 1100} r={18 + rnd(i + 3) * 52} fill="#FFF2D0" opacity={0.1 + rnd(i + 5) * 0.12} />)}
    </L>
  </>
);
const Flowers: React.FC<{ f: number; x: number; y: number; seed: number }> = ({ f, x, y, seed }) => (
  <g transform={`translate(${x},${y})`}>{Array.from({ length: 16 }, (_, i) => { const fx = (rnd(seed + i) - 0.5) * 420, fy = -rnd(seed + i * 3) * 190, sw = Math.sin(f / 20 + i) * 6; return <g key={i}><path d={`M${fx * 0.5},120 Q${fx},40 ${fx + sw},${fy}`} stroke="#3E6B4A" strokeWidth={8} fill="none" />{[0, 1, 2, 3, 4].map((p) => <ellipse key={p} cx={fx + sw} cy={fy - 18} rx={11} ry={21} transform={`rotate(${p * 72 + i * 20} ${fx + sw} ${fy})`} fill={['#FFF2D0', '#F58CA8', '#FFB86B'][i % 3]} />)}<circle cx={fx + sw} cy={fy} r={10} fill="#F2C14E" /></g>; })}</g>
);
const Petals: React.FC<{ f: number }> = ({ f }) => <L p={1.25} blur={1.5}>{Array.from({ length: 16 }, (_, i) => { const u = ((f / 30) * (0.07 + rnd(i) * 0.07) + rnd(i + 4)) % 1; return <path key={i} d="M-14,0 Q0,-14 14,0 Q0,14 -14,0Z" transform={`translate(${(rnd(i + 2) - 0.5) * 1100 + Math.sin(u * 9 + i) * 60},${-1100 + u * 1300}) rotate(${f * 3 + i * 50}) scale(${0.8 + rnd(i) * 0.8})`} fill={i % 2 ? '#FFC6D0' : '#FFF2D0'} opacity={0.85} />; })}</L>;

// 19. one of them was his wife, Cora
export const Cora: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tC = at(cue(7, 'cora'));
  const cam = push(f, len, { x: 0, y: -420, w: 700, h: 880 }, { x: 0, y: -440, w: 600, h: 760 });
  const pose = kfPose(f, [[0, { ...EMO.tender, ...G.clasp, lids: 0.9, headTilt: 7 }], [14, { lids: 0.2 }], [tC, { smile: 0.75, headTilt: -4 }, E.inOut]]);
  return (
    <Scene cam={cam} vignette={0.45}>
      <Memory f={f} />
      <L><Puppet look={CAST.cora} pose={pose} x={0} y={50} s={1.05} frame={f} rim="#FFE9A8" /><Flowers f={f} x={-270} y={30} seed={2} /><Flowers f={f} x={280} y={50} seed={8} /></L>
      <Petals f={f} />
      <NameCard name="CORA CLINE" sub="Isaac's wife" at={tC - 3} color="#F58CA8" />
    </Scene>
  );
};

// 20. she was pregnant
export const Expecting: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tP = at(cue(7, 'pregnant'));
  const cam = push(f, len, { x: 60, y: -330, w: 520, h: 650 }, { x: 40, y: -345, w: 440, h: 560 });
  const pose = kfPose(f, [[0, { ...EMO.tender, ...G.belly, turn: 0.75, eyeY: 0.8, headTilt: 10, headY: 4, lids: 0.45 }], [tP, { lids: 0.92, smile: 0.7, rhx: 34, rhy: -262 }, E.inOut]]);
  return (
    <Scene cam={cam} vignette={0.45}>
      <Memory f={f + 60} />
      <L><Puppet look={CAST.cora} pose={pose} x={0} y={50} s={1.05} frame={f} rim="#FFE9A8" handL="open" handR="open" /></L>
      <Petals f={f + 50} />
    </Scene>
  );
};

// 21. Isaac saves his youngest daughter
export const Saved: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tS = at(cue(8, 'saved', 0));
  const cam = push(f, len, { x: 0, y: -390, w: 780, h: 980, r: 2 }, { x: -10, y: -420, w: 640, h: 820, r: -1.5 });
  const rock = Math.sin(f / 9) * 4, lift = Math.sin(f / 9 + 1) * 14;
  const isaac = kfPose(f, [[0, { ...EMO.determined, open: 0.2, lhx: -150, lhy: -280, rhx: 58, rhy: -332, turn: -0.3, lean: -6 }], [tS, { lhx: -176, lhy: -344, turn: 0.1, lean: 3 }, E.back], [len, { lhx: -130, lhy: -262 }]]);
  const T = { tint: NIGHT, tintK: 0.16, rim: SEAFOAM };
  return (
    <Scene cam={cam} shake={4}>
      <StormSky />
      <L p={0.4}><Sea k="storm" y={-290} rows={4} gap={44} amp={30} speed={2.6} foam={0.9} /></L>
      <L p={0.8}><g transform="rotate(14 -380 -150)"><House x={-390} y={40} w={250} h={230} stilts={0} color="#D96C84" tint={NIGHT} k={0.45} porch={false} /></g></L>
      <L>
        <g transform={`translate(0,${lift}) rotate(${rock} 0 -100)`}>
          <Puppet look={{ ...CAST.isaac, hat: 'none' }} pose={isaac} x={-20} y={110} s={1.06} frame={f} {...T} handL="open" handR="open" legs={false} />
          <Puppet look={CAST.girlC} pose={{ ...EMO.scared, sweat: 0, tear: 0.7, turn: -0.45, headTilt: -14, lhx: -78, lhy: -292, rhx: 14, rhy: -300 }} x={108} y={-66} s={0.72} frame={f} {...T} shadow={false} legs={false} />
          <path d="M36,-262 C80,-228 130,-224 164,-256" stroke="#1F4E6B" strokeWidth={40} fill="none" strokeLinecap="round" />
          <g transform="translate(168,-256) rotate(28)" fill="#E9B08C" stroke="#6a2a22" strokeWidth={4}><path d="M-12,-17 C10,-24 30,-14 32,-4 C24,-2 18,-4 12,-3 C28,-1 34,6 30,10 C20,12 14,8 8,8 C20,12 22,20 16,22 C2,26 -14,18 -16,6 C-18,-6 -18,-14 -12,-17Z" /></g>
        </g>
        <g transform={`translate(0,${bob(f, 2, 12, 8)})`}><Plank x={-140} y={-100} len={430} w={52} rot={-5} color="#8A5636" /></g>
        <Sea k="storm" y={-76} rows={5} gap={100} amp={26} speed={2.8} foam={0.95} />
        <Debris f={f} y={0} n={5} speed={230} seed={19} />
      </L>
      <Float items={[[0.2, 0.87, 'chair', 1.1], [0.8, 0.91, 'crate', 1, 20]]} speed={2.4} />
      <Rain amount={1} slant={0.42} />
      <Lightning at={[tS - 1]} x={0.78} />
      <NameCard name="ISAAC" sub="saves his youngest" at={tS - 2} />
    </Scene>
  );
};

// 22. Joseph saves the other two
export const Joseph: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tJ = at(cue(8, 'joseph')), tO = at(cue(8, 'other'));
  const cam = push(f, len, { x: -20, y: -330, w: 900, h: 1100, r: -2 }, { x: 0, y: -340, w: 760, h: 940, r: 1 });
  const rock = Math.sin(f / 10 + 2) * 3.4, lift = Math.sin(f / 10) * 13;
  const T = { tint: NIGHT, tintK: 0.16, rim: SEAFOAM, shadow: false };
  const jo = kfPose(f, [[0, { ...EMO.determined, open: 0.25, lhx: -150, lhy: -250, rhx: 150, rhy: -296, lfx: -70, rfx: 70, lean: 7, turn: 0.2 }], [tO, { lhx: -128, lhy: -226, rhx: 132, rhy: -232, lean: -2, hipY: 16 }, E.back]]);
  return (
    <Scene cam={cam} shake={3.5}>
      <StormSky />
      <L p={0.4}><Sea k="storm" y={-290} rows={4} gap={44} amp={28} speed={2.4} foam={0.9} /></L>
      <L p={0.75}><Town y={30} s={0.5} tint={NIGHT} k={0.55} seed={61} porch={false} /><Sea k="storm" y={-80} rows={2} gap={50} amp={24} speed={2.4} /></L>
      <L>
        <g transform={`translate(0,${lift}) rotate(${rock} 0 0)`}>
          <path d="M-390,30 L-262,-104 L248,-104 L392,24 L350,52 L300,30 L250,56 L-340,50 Z" fill="#6A3A66" stroke="#2a1230" strokeWidth={6} strokeLinejoin="round" />
          {[0, 1, 2, 3, 4].map((r) => <g key={r}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-250 - r * 24 + i * (36 + r * 3.6) + (r % 2) * 18},${-102 + r * 28} q${18 + r},30 ${36 + r * 3},0`} fill={(i + r) % 3 ? '#8A4E7E' : '#7A4272'} stroke="#2a1230" strokeWidth={3} />)}</g>)}
          <Plank x={0} y={-108} len={540} w={30} color="#E8C9A0" />
          <Plank x={310} y={34} len={190} w={26} rot={-24} color="#B98A5C" />
          <Puppet look={CAST.joseph} pose={jo} x={0} y={-60} s={0.98} frame={f} {...T} handL="open" handR="open" />
          <Puppet look={CAST.girlA} pose={{ ...EMO.scared, sweat: 0, turn: 0.5, eyeX: 0.6, eyeY: -0.7, lhx: 20, lhy: -268, rhx: 96, rhy: -262 }} x={-150} y={-20} s={0.84} frame={f} {...T} />
          <Puppet look={CAST.girlB} pose={{ ...EMO.worried, tear: 0.8, turn: -0.5, eyeX: -0.6, eyeY: -0.5, lhx: -96, lhy: -262, rhx: -20, rhy: -268 }} x={150} y={-16} s={0.84} frame={f} {...T} />
        </g>
        <Sea k="storm" y={16} rows={4} gap={95} amp={24} speed={2.6} foam={0.95} />
        <Debris f={f} y={80} n={5} speed={200} seed={23} />
      </L>
      <Float items={[[0.24, 0.9, 'case', 1.1, -8], [0.78, 0.86, 'barrel', 1.1]]} speed={2} />
      <Rain amount={0.85} slant={0.36} />
      <Lightning at={[len - 20]} x={0.2} />
      <NameCard name="JOSEPH CLINE" sub="Isaac's brother" at={tJ - 3} color="#8FE8E0" />
    </Scene>
  );
};
