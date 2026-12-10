// Part 9 and 10: the morning after, and the wall.
import React from 'react';
import { E, clamp, kf, kfPose, noise, ramp, rnd } from '../engine/core';
import { Shot, cue, useShot } from '../engine/time';
import { Glow, L, Scene, useAspect } from '../engine/stage';
import { Clouds, Gull, Motes, Palm, Sea, Sky, Splash, Wave, Grass } from '../engine/nature';
import { Barrel, Boards, Crate, Ground, House, Jack, Lantern, Plank, Seawall, Town, bob } from '../engine/sets';
import { Puppet } from '../engine/Puppet';
import { EMO, G, walk } from '../engine/acting';
import { CAST, crowd } from '../engine/cast';
import { Big, CAP, Stamp, Tag } from '../engine/text';
import { camAt, push } from './common';
import { Fish, Heads } from './people';

const GOLD = '#FFD07A';

// broken timber heaped along the ground
const Wreck: React.FC<{ y: number; n?: number; seed?: number; spread?: number; s?: number; color?: string[] }> = ({ y, n = 40, seed = 1, spread = 1300, s = 1, color = ['#7A4E48', '#9C6B55', '#5E3F4E', '#B07E62'] }) => (
  <g>{Array.from({ length: n }, (_, i) => <Plank key={i} x={(rnd(seed + i) - 0.5) * spread} y={y - rnd(seed + i * 3) * 80 * s} len={(80 + rnd(seed + i * 5) * 220) * s} w={(14 + rnd(i) * 22) * s} rot={(rnd(seed + i * 7) - 0.5) * 100} color={color[i % color.length]} />)}</g>
);

// 23. by morning
export const Dawn: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const t6 = at(cue(9, 'six'));
  const cam = camAt(f, [[0, { x: 0, y: -300, w: 800, h: 1000 }], [len + 8, { x: 0, y: -450, w: 1150, h: 1450 }, E.soft]]);
  const mourn = (i: number) => ({ ...EMO.grieving, tear: i % 2 ? 1 : 0, lids: 0.75, headTilt: 10 + (i % 3) * 3, headY: 14, ...(i % 3 === 0 ? G.clasp : i % 3 === 1 ? G.chest : {}) });
  const T = { tint: '#6A3F6E', tintK: 0.3, rim: '#FFC995' };
  return (
    <Scene cam={cam} vignette={0.5}>
      <Sky k="dawn" horizon={-220} sun={[0, -260, 84]} />
      <Clouds k="dawn" y={-840} n={6} speed={5} />
      <L p={0.2}>{[0, 1, 2].map((i) => <Gull key={i} x={200 + i * 160} y={-700 - i * 60} s={0.7} seed={i} speed={30} color="#5A3A66" />)}</L>
      <L p={0.4}><Sea k="dawn" y={-240} rows={4} gap={34} amp={5} speed={0.5} /></L>
      <L p={0.7}>
        <Ground y={-90} color="#9A6A6E" lip="#E7B08E" />
        {[[-460, 18], [-170, -26], [260, 34], [520, -20]].map(([x, r], i) => <g key={i} transform={`rotate(${r} ${x} -90)`} opacity={0.97}><House x={x} y={-50} s={0.45} stilts={0} h={190} color={['#C97B6A', '#6E8E9A', '#B89066'][i % 3]} porch={false} tint="#8A5A7E" k={0.4} seed={i} /></g>)}
        <Wreck y={-70} n={46} seed={4} s={0.7} />
      </L>
      <L>
        <Ground y={10} color="#7E5260" lip="#D9967A" />
        <Wreck y={0} n={26} seed={9} s={0.85} />
        <Puppet look={CAST.isaac} pose={{ ...mourn(0), turn: -0.2, tear: 1 }} x={-70} y={70} s={0.9} frame={f} {...T} />
        <Puppet look={CAST.girlC} pose={{ ...mourn(2), turn: -0.3 }} x={70} y={80} s={0.84} frame={f} {...T} />
        <Puppet look={crowd(1)} pose={mourn(1)} x={-300} y={36} s={0.78} frame={f} {...T} />
        <Puppet look={crowd(4)} pose={mourn(5)} x={300} y={30} s={0.76} frame={f} {...T} />
        <Wreck y={150} n={14} seed={15} spread={1100} />
      </L>
      <L p={1.3} blur={4}><Plank x={-440} y={170} len={520} w={60} rot={-24} color="#3E2342" /><Plank x={470} y={210} len={460} w={54} rot={31} color="#3E2342" /></L>
      <Heads tint="#4A2458" people={[{ x: 0.17, look: crowd(3), pose: { ...EMO.grieving, tear: 1, headTilt: 12, turn: 0.4 }, y: 0.82, s: 1.35 }, { x: 0.52, look: CAST.girlB, pose: { ...EMO.grieving, tear: 1, headTilt: -8 }, y: 0.86, s: 1.4 }, { x: 0.86, look: { ...crowd(6), hat: 'none' }, pose: { ...EMO.grieving, headTilt: -14, turn: -0.4 }, y: 0.81, s: 1.35 }]} />
      <Motes n={20} color="#FFD9B0" o={0.6} />
      <Big text="6,000+" sub="people dead" at={t6 - 3} y={0.08} count={[3000, 6000, 12]} suffix="+" color="#FFE3C0" />
    </Scene>
  );
};

// 24. so the city did something wild
export const Wild: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tW = at(cue(10, 'wild'));
  const cam = camAt(f, [[0, { x: -40, y: -400, w: 700, h: 880 }], [tW - 4, { x: -10, y: -420, w: 760, h: 940 }], [tW + 6, { x: 0, y: -440, w: 900, h: 1100 }, E.back]]);
  const raise = ramp(f, tW - 6, tW + 4, E.back);
  const people = [[-260, 40, 0.92, 2], [250, 46, 0.9, 5], [-390, -10, 0.82, 8], [380, -4, 0.82, 4]];
  return (
    <Scene cam={cam}>
      <Sky k="clear" horizon={-240} sun={[0, -560, 96]} />
      <L p={0.15}>{Array.from({ length: 18 }, (_, i) => <path key={i} d="M0,-560 L-60,-2000 L60,-2000Z" fill="#FFF2B0" opacity={0.14} transform={`rotate(${i * 20 + f * 0.35} 0 -560)`} />)}</L>
      <Clouds k="clear" y={-960} n={5} />
      <L p={0.4}><Sea k="clear" y={-270} rows={3} gap={40} amp={7} /></L>
      <L p={0.7}><Town y={-40} s={0.55} seed={71} tint="#FFB070" k={0.2} /><Ground y={-40} color="#B87A5E" /></L>
      <L>
        <Ground y={0} color="#D79A6A" lip="#FFD9A0" />
        {people.map(([x, y, s, i]) => <Puppet key={i} look={crowd(i)} pose={{ ...EMO.determined, turn: x < 0 ? 0.4 : -0.4, eyeX: x < 0 ? 0.6 : -0.6, ...(f > tW + (i % 4) ? { rhx: 96, rhy: -498, eyeY: -0.6, smile: 0.6, open: 0.35 } : G.hips) }} x={x} y={y} s={s} frame={f} rim={GOLD} handR={f > tW + 4 ? 'fist' : 'relaxed'} />)}
        <Puppet look={{ ...CAST.joseph }} pose={{ ...EMO.determined, turn: 0.35, ...G.hips }} x={-130} y={80} s={0.96} frame={f} rim={GOLD} />
        <Puppet look={CAST.isaac} pose={{ ...EMO.determined, lhx: -52, lhy: -236, rhx: 66 + 40 * raise, rhy: -204 - 300 * raise, headTilt: -4 * raise, eyeY: -0.5 * raise, open: 0.25 * raise }} x={90} y={90} s={1.02} frame={f} rim={GOLD} handR={raise > 0.5 ? 'point' : 'relaxed'} />
      </L>
      <Heads people={[{ x: 0.14, look: crowd(1), pose: { ...EMO.determined, turn: 0.6, eyeY: -0.6, open: 0.3 }, y: 0.8 }, { x: 0.53, look: crowd(8), pose: { ...EMO.determined, eyeY: -0.7 }, y: 0.86 }, { x: 0.88, look: crowd(5), pose: { ...EMO.proud, turn: -0.6, eyeY: -0.6 }, y: 0.81 }]} />
      <Motes n={20} />
    </Scene>
  );
};

// 25. a seventeen foot wall
export const Build: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const t17 = at(cue(10, 'seventeen')), tWall = at(cue(10, 'wall'));
  const cam = push(f, len, { x: -90, y: -310, w: 900, h: 1120 }, { x: -50, y: -360, w: 840, h: 1060 });
  const built = ramp(f, 0, tWall + 8, E.lin);
  const H = 440;
  const ruler = ramp(f, t17 - 4, t17 + 10, E.out);
  return (
    <Scene cam={cam} shake={f % 9 < 2 && f < tWall ? 3 : 0}>
      <Sky k="gold" horizon={-250} sun={[-330, -880, 66]} />
      <Clouds k="gold" y={-900} n={5} />
      <L p={0.35}><Sea k="gold" y={-300} rows={5} gap={46} amp={10} /></L>
      <L p={0.7}><Ground y={-60} color="#C98E6A" /></L>
      <L>
        <Ground y={20} color="#DDA46E" lip="#FFE0A0" />
        <Seawall x={-150} y={30} w={900} h={H} face={-1} blocks={0.12 + built * 0.88} />
        {/* crane lowering the next block */}
        <g transform="translate(330,-420)">
          <path d="M60,440 L0,-340 L36,-340 L130,440 Z" fill="#7A3F34" stroke="#2a1230" strokeWidth={5} />
          <path d="M18,-330 L-330,-250" stroke="#7A3F34" strokeWidth={22} />
          <path d={`M-318,-252 V${-170 + (1 - clamp((f % 22) / 16)) * 40 + (1 - built) * 130}`} stroke="#2a1230" strokeWidth={6} />
          {built < 0.98 && <rect x={-386} y={-170 + (1 - clamp((f % 22) / 16)) * 40 + (1 - built) * 130} width={140} height={62} rx={5} fill="#CDB7A4" stroke="#2a1230" strokeWidth={4} />}
        </g>
        {[[-250, 50, 3], [-365, 90, 0]].map(([x, y, i]) => {
          const swing = Math.sin(f / 3.4 + i);
          return <Puppet key={i} look={{ ...crowd(i), hat: 'flatcap', hatColor: '#6A3A4A' }} pose={{ ...EMO.determined, turn: 0.6, lean: 8 + swing * 6, rhx: 108 + swing * 20, rhy: -300 - swing * 110, lhx: 64, lhy: -262, lfx: -50, rfx: 40 }} x={x} y={y + 20} s={0.84} frame={f} rim={GOLD} handR="fist" holdR={<g transform={`rotate(${-40 + swing * 40})`}><rect x={-5} y={-92} width={11} height={96} rx={4} fill="#8A5636" stroke="#2a1230" strokeWidth={3} /><rect x={-28} y={-112} width={56} height={30} rx={5} fill="#5B6680" stroke="#2a1230" strokeWidth={4} /></g>} />;
        })}
        <g opacity={ruler}>
          <g transform="translate(410,0)"><path d={`M-340,30 V${30 - H * ruler}`} stroke="#FFF4DC" strokeWidth={14} strokeLinecap="round" />
          <path d={`M-380,30 H-300 M-380,${30 - H * ruler} H-300 M-340,${30 - H * ruler} l-22,30 M-340,${30 - H * ruler} l22,30`} stroke="#FFF4DC" strokeWidth={10} strokeLinecap="round" fill="none" /></g>
        </g>
      </L>
      <Heads people={[{ x: 0.8, look: CAST.isaac, pose: { ...EMO.determined, turn: -0.7, eyeX: -0.8, eyeY: -0.7 }, y: 0.8 }, { x: 0.2, look: CAST.girlA, pose: { ...EMO.happy, turn: 0.6, eyeY: -0.8 }, y: 0.85 }]} />
      <Big text="17 FT" sub="sea wall" at={t17 - 3} y={0.08} count={[1, 17, 18]} suffix=" FT" />
    </Scene>
  );
};

// 26. and whole neighbourhoods go up on sand
export const Raise: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tL = at(cue(10, 'lifted')), tS = at(cue(10, 'sand'));
  const cam = push(f, len, { x: -30, y: -360, w: 940, h: 1180 }, { x: 30, y: -430, w: 900, h: 1140 });
  const up = ramp(f, tL - 3, tS + 6, E.inOut), lift = up * 190, sand = ramp(f, tL + 8, len, E.inOut) * 160;
  return (
    <Scene cam={cam} shake={f > tL && f < tS && f % 8 < 2 ? 2.5 : 0}>
      <Sky k="noon" horizon={-250} sun={[330, -900, 60]} />
      <Clouds k="noon" y={-940} n={6} speed={9} />
      <L p={0.55}><Town y={-160} s={0.46} tint="#8FD0E8" k={0.3} seed={81} /><Ground y={-160} color="#C98E6A" /></L>
      <L p={0.8}><g transform={`translate(0,${-lift * 0.5})`}><Town y={-30} s={0.55} seed={83} stilts={20} porch={false} /></g><Ground y={-30 - sand * 0.4} color="#EBC184" lip="#FFE9B0" h={400} /></L>
      <L>
        <Ground y={30} color="#B87A5E" />
        {[[-250, '#E98C6B', 4], [170, '#4FA89E', 7]].map(([x, c, sd], i) => <g key={i}>
          {[-90, 90].map((d) => <Jack key={d} x={(x as number) + d} y={34} h={46 + lift} />)}
          <House x={x as number} y={34 - 46 - lift - 14} w={300} h={270} s={0.94} stilts={0} color={c as string} seed={sd as number} />
        </g>)}
        {/* sand pumped in as slurry */}
        <path d="M560,-330 C440,-360 380,-330 366,-290" stroke="#5B6680" strokeWidth={44} fill="none" strokeLinecap="round" />
        <path d="M560,-336 C440,-366 380,-336 366,-296" stroke="#A9B6CE" strokeWidth={10} fill="none" strokeLinecap="round" />
        {f > tL + 6 && Array.from({ length: 46 }, (_, i) => { const u = (f / 17 + rnd(i)) % 1; return <circle key={i} cx={366 - u * 80 + (rnd(i + 3) - 0.5) * 40} cy={-285 + u * u * (330 - sand)} r={7 + rnd(i) * 9} fill={i % 3 ? '#F2C874' : '#D99E55'} />; })}
        <path d={`M-900,${60 - sand} Q-450,${34 - sand} 0,${56 - sand} T900,${40 - sand} V900 H-900 Z`} fill="#F2C874" />
        <path d={`M-900,${60 - sand} Q-450,${34 - sand} 0,${56 - sand} T900,${40 - sand}`} stroke="#FFE9B0" strokeWidth={10} fill="none" />
        {Array.from({ length: 80 }, (_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 1500} cy={90 - sand + rnd(i + 5) * 380} r={3 + rnd(i + 9) * 6} fill="#B8783E" opacity={0.5} />)}
        <Puppet look={{ ...crowd(6), hat: 'flatcap' }} pose={{ ...EMO.determined, turn: 0.4, lhx: 24, lhy: -256 + Math.sin(f / 4) * 26, rhx: 82, rhy: -256 - Math.sin(f / 4) * 26, lean: 7 }} x={-400} y={130 - sand * 0.7} s={0.7} frame={f} rim={GOLD} handL="fist" handR="fist" />
        <Puppet look={CAST.girlB} pose={{ ...EMO.happy, turn: 0.3, eyeY: -0.8, rhx: 80, rhy: -420 }} x={10} y={150 - sand * 0.7} s={0.62} frame={f} rim={GOLD} />
        {[-210, 215].map((x) => [0, 1].map((k) => f > tL && <path key={`${x}${k}`} d={`M${x + k * 46 - 23},${-440 - lift - ((f * 4 + k * 20) % 50)} l-26,32 h16 v38 h20 v-38 h16z`} fill="#FFD34E" stroke="#1E0C2E" strokeWidth={5} opacity={up < 0.98 ? 1 : 0} />))}
      </L>
      <Heads people={[{ x: 0.84, look: crowd(3), pose: { ...EMO.happy, turn: -0.6, eyeY: -0.8 }, y: 0.82 }, { x: 0.16, look: CAST.girlC, pose: { ...EMO.happy, turn: 0.6, eyeY: -0.8, open: 0.4 }, y: 0.85 }]} />
      <Tag text="Raised on sand" at={tS - 4} x={0.5} y={0.15} />
    </Scene>
  );
};

// 27. the wall they once said they would never need
export const Never: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tNever = at(cue(10, 'never')), tNeed = at(cue(10, 'need'));
  const cam = camAt(f, [[0, { x: -20, y: -460, w: 820, h: 1000 }], [tNever, { x: -40, y: -480, w: 880, h: 1080 }], [len, { x: 10, y: -540, w: 1100, h: 1350 }, E.soft]]);
  const hit = at(cue(10, 'once')) + 4;
  const wx = kf(f, [[0, -760], [hit, -330, E.in], [hit + 22, -440, E.out], [tNeed - 4, -700], [tNeed + 18, -340, E.in], [len + 20, -460]]);
  const H = 400;
  return (
    <Scene cam={cam} shake={f > hit && f < hit + 14 ? 11 - (f - hit) * 0.7 : 0}>
      <Sky k="clear" horizon={-250} sun={[-300, -430, 92]} />
      <Clouds k="clear" y={-930} n={7} speed={9} />
      <L p={0.25}>{[0, 1, 2, 3].map((i) => <Gull key={i} x={100 + i * 150} y={-820 - (i % 2) * 90} s={0.75} seed={i} speed={46} color="#FFF4DC" />)}</L>
      <L p={0.4}><Sea k="clear" y={-270} rows={4} gap={42} amp={10} /></L>
      <L p={0.8}>
        <Town y={-H + 30} s={0.52} seed={91} stilts={30} x0={-30} x1={1300} />
        <Palm x={90} y={-H + 40} s={0.5} seed={2} />
        <Palm x={430} y={-H + 40} s={0.6} seed={4} />
      </L>
      <L>
        <Seawall x={20} y={40} w={1300} h={H} face={-1} />
        <Puppet look={{ ...CAST.isaac, hat: 'bowler' }} pose={{ ...(f > tNeed ? EMO.proud : EMO.warm), turn: f > tNeed + 10 ? 0 : -0.7, eyeX: f > tNeed + 10 ? 0 : -0.8, ...G.behind }} x={120} y={-H + 16} s={0.62} frame={f} rim={GOLD} />
        <Puppet look={CAST.girlA} pose={{ ...EMO.happy, turn: -0.6, eyeX: -0.7, ...(f > tNeed ? { lhx: -120, lhy: -330 } : {}) }} x={235} y={-H + 16} s={0.5} frame={f + 5} rim={GOLD} />
        <Puppet look={crowd(3)} pose={{ ...EMO.warm, turn: -0.5, eyeX: -0.6 }} x={335} y={-H + 16} s={0.56} frame={f + 9} rim={GOLD} />
        <Wave x={wx} y={40} h={330} k="clear" dir={1} len={1000} />
        <Splash x={-120} y={-170} at={hit} s={1.25} n={60} />
        <Splash x={-130} y={-150} at={tNeed + 18} s={0.8} />
        <Sea k="clear" y={20} rows={4} gap={90} amp={18} speed={1.4} foam={0.9} />
      </L>
      <Fish items={[[0.18, 0.85, 1.1, 1, '#FFB347'], [0.82, 0.89, 1.35, -1, '#FF7A59'], [0.42, 0.945, 0.8, 1, '#FFD36B']]} />
      <Stamp text="NEEDED." at={tNeed + 2} x={0.5} y={0.17} rot={-6} />
    </Scene>
  );
};
