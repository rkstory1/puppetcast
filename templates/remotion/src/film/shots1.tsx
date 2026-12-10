// Part 1 to 5: the claim, the man, the island, the storm arrives.
import React from 'react';
import { E, clamp, kf, kfPose, noise, ramp, rnd } from '../engine/core';
import { Shot, cue, ps, useShot } from '../engine/time';
import { Glow, Grad, L, Scene, Wash, useAspect } from '../engine/stage';
import { Cloud, Clouds, Grass, Gull, Lightning, Motes, Palm, Rain, Sea, Sky, Splash, Wave, Wind } from '../engine/nature';
import { Barometer, Barrel, Boards, Crate, Pot, CoastMap, Desk, Frame, Ground, House, Lamppost, Lantern, OilLamp, Plank, Town, Wall, Window } from '../engine/sets';
import { Puppet, REST } from '../engine/Puppet';
import { EMO, G, nod, run, walk } from '../engine/acting';
import { CAST, crowd } from '../engine/cast';
import { Big, CAP, DISP, DateCard, NameCard, SERIF, Stamp, Tag } from '../engine/text';
import { camAt, push } from './common';
import { Fish, Float, Heads } from './people';

const GOLD = '#FFE0A0';

// 1. Galveston, a rich and sunny island city
export const Bay: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const { portrait } = useAspect();
  const cam = camAt(f, [[0, { x: -60, y: -560, w: 1040, h: 1300 }], [len, { x: 50, y: -320, w: 720, h: 900 }, E.soft]]);
  const w = walk(f, { cps: 0.9, dir: 1, stride: 80 }), w2 = walk(f, { cps: 0.95, dir: -1, phase: 0.3 }), w3 = walk(f, { cps: 1.1, dir: 1, phase: 0.6 });
  return (
    <Scene cam={cam}>
      <Sky k="morning" horizon={-250} sun={[330, -1000, 62]} />
      <Clouds k="morning" y={-860} n={6} />
      <L p={0.2}>{[0, 1, 2].map((i) => <Gull key={i} x={330 + i * 130} y={-780 + i * 70} s={0.9 - i * 0.15} seed={i * 2} />)}</L>
      <L p={0.3}><Sea k="morning" y={-330} rows={4} gap={34} amp={5} /></L>
      <L p={0.5}><Ground y={-150} color="#C9A27A" lip="#F5D9A0" /><Town y={-150} s={0.48} tint="#8FC3D6" k={0.34} seed={3} stilts={26} />{[-520, 90, 610].map((x, i) => <Palm key={i} x={x} y={-150} s={0.42} seed={i} wind={0.05} />)}</L>
      <L p={0.8}><Ground y={-40} color="#E2AE72" /><Town y={-40} s={0.86} seed={6} stilts={40} gap={350} /></L>
      <L>
        <Boards y={0} color="#B5724A" />
        <Palm x={-410} y={20} s={1.15} seed={4} wind={0.06} />
        <Palm x={520} y={6} s={0.95} seed={9} wind={0.06} />
        <Lamppost x={300} y={8} s={0.9} />
        <Puppet look={crowd(1)} pose={{ ...w2.pose, ...EMO.happy, open: 0.1 }} x={300 + w2.dx} y={26} s={0.74} frame={f} rim={GOLD} />
        <Puppet look={crowd(2)} pose={{ ...w3.pose, ...EMO.warm }} x={-470 + w3.dx} y={40} s={0.78} frame={f} rim={GOLD} />
        <Puppet look={CAST.isaac} pose={{ ...w.pose, ...EMO.proud, rhx: 36, rhy: -300 }} x={-190 + w.dx} y={90} s={1.1} frame={f} rim={GOLD} handR="fist" holdR={<g transform="rotate(-16)"><rect x={-12} y={-70} width={62} height={86} rx={4} fill="#FFF4DC" stroke="#3a1c22" strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-2,${-56 + i * 17} h42`} stroke="#8a7a86" strokeWidth={4} />)}</g>} />
      </L>
      <L p={1.25} blur={2}><Barrel x={-320} y={330} s={1.15} /><Crate x={-170} y={360} s={0.9} /><Pot x={330} y={340} s={1.25} /></L>
      <Big text="1891" at={at(cue(1, '1891')) - 2} y={0.085} />
      <Tag text="Galveston, Texas" at={at(cue(1, 'galveston')) - 2} x={0.5} y={portrait ? 0.265 : 0.345} />
    </Scene>
  );
};

// 2. insert: the article being written
export const Article: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const wide = useAspect().portrait ? 1 : 1.1;
  const cam = push(f, len, { x: -20, y: -400, w: 860, h: 1040 * wide, r: -2 }, { x: 10, y: -390, w: 720, h: 860 * wide * wide, r: 0.5 });
  const lines = ['No hurricane', 'could ever', 'seriously hurt', 'this city.'];
  const times = [3, at(cue(1, 'hurricane')), at(cue(1, 'could')), at(cue(1, 'ever')) + 3];
  const writing = times.reduce((acc, t, i) => (f >= t ? i : acc), 0);
  const prog = clamp((f - times[writing]) / 11);
  const penX = -250 + prog * (writing === 2 ? 480 : 400), penY = -450 + writing * 96 + noise(f * 0.8, 2) * 9;
  return (
    <Scene cam={cam} vignette={0.55}>
      <L p={0.4}><rect x={-1800} y={-2200} width={3600} height={3000} fill="#5A2E22" />{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M-1800,${-1700 + i * 118} C-600,${-1680 + i * 118} 500,${-1740 + i * 118} 1800,${-1700 + i * 118}`} stroke="#7A422C" strokeWidth={26} fill="none" />)}<Glow x={330} y={-760} r={900} color="#FFB04A" o={0.6} /></L>
      <L>
        <g transform="rotate(-3 0 -380)">
          <rect x={-330} y={-855} width={680} height={950} rx={6} fill="#2a0e12" opacity={0.35} />
          <rect x={-350} y={-880} width={680} height={950} rx={6} fill="#F6E7C4" stroke="#7A4A32" strokeWidth={4} />
          <text x={-10} y={-806} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={60} fill="#2a1420">The Galveston News</text>
          <path d="M-320,-770 h620 M-320,-758 h620" stroke="#2a1420" strokeWidth={4} />
          <text x={-10} y={-712} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={34} fill="#6b3a44">by I. M. Cline, Weather Bureau, 1891</text>
          {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M-300,${-662 + i * 32} h${590 - (i % 2) * 70}`} stroke="#8d7a72" strokeWidth={9} strokeDasharray="38 12 66 10 24 14" opacity={0.6} />)}
          {lines.map((l, i) => {
            const k = clamp((f - times[i]) / 11), y = -466 + i * 96;
            return (
              <g key={i}>
                <defs><clipPath id={`al${i}`}><rect x={-320} y={y - 70} width={k * 640} height={100} /></clipPath></defs>
                {i >= 2 && <rect x={-296} y={y - 40} width={clamp((f - times[3] - 6) / 8) * (i === 2 ? 540 : 360)} height={52} fill="#FFD34E" opacity={0.65} />}
                <text x={-292} y={y} clipPath={`url(#al${i})`} fontFamily={SERIF} fontWeight={900} fontSize={72} fontStyle="italic" fill="#2a1a52">{l}</text>
              </g>
            );
          })}
          {Array.from({ length: 2 }, (_, i) => <path key={i} d={`M-300,${-62 + i * 36} h${560 - i * 120}`} stroke="#8d7a72" strokeWidth={9} strokeDasharray="52 12 30 10" opacity={0.6} />)}
          {/* hand with pen */}
          <g transform={`translate(${penX},${penY}) rotate(30)`}>
            <path d="M4,-4 L112,-148 L146,-126 L30,14 Z" fill="#1F2D5A" stroke="#2a1420" strokeWidth={5} strokeLinejoin="round" />
            <path d="M4,-4 L30,14 L-6,20 Z" fill="#F2C65A" stroke="#2a1420" strokeWidth={4} />
            <path d="M48,-30 C88,-74 150,-62 172,-14 C200,40 168,96 120,100 C80,104 52,78 44,48 C20,40 8,14 24,4 Z" fill="#F2BF98" stroke="#6a2a22" strokeWidth={5} />
            <path d="M48,-26 C30,-22 22,2 36,10 M60,12 q30,4 46,28" stroke="#6a2a22" strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M128,92 L196,42 L420,330 L300,420 Z" fill="#FFF4DC" stroke="#2a1420" strokeWidth={5} />
            <path d="M152,118 L226,66 L560,500 L400,610 Z" fill="#1F4E6B" stroke="#2a1420" strokeWidth={5} />
          </g>
        </g>
        <OilLamp x={430} y={-420} s={1.5} />
      </L>
      <Motes o={0.5} n={18} />
      <Stamp text="NEVER!" at={at(cue(1, 'seriously')) + 6} x={0.4} y={0.61} />
    </Scene>
  );
};

// 3. the proud chief on the roof of the weather office
export const Proud: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tCity = at(cue(1, 'city'));
  const cam = push(f, len, { x: 60, y: -400, w: 760, h: 900 }, { x: -10, y: -440, w: 620, h: 760 });
  const pose = kfPose(f, [
    [0, { ...EMO.proud, ...G.lapel, lhx: -52, lhy: -236, headTilt: -5, turn: 0.15 }],
    [tCity - 9, { turn: 0.5, eyeX: 0.7 }],
    [tCity + 2, { ...G.dismiss, headTilt: 7, smile: 0.9, lids: 0.55, browUp: 9 }, E.back],
    [len, { rhx: 158, rhy: -300 }],
  ]);
  return (
    <Scene cam={cam}>
      <Sky k="noon" horizon={-260} sun={[-350, -880, 70]} />
      <Clouds k="noon" y={-900} n={5} speed={10} />
      <L p={0.25}><Sea k="noon" y={-330} rows={4} gap={30} amp={5} /></L>
      <L p={0.45}><Town y={-40} s={0.42} tint="#8FD0E8" k={0.3} seed={8} stilts={20} /><Ground y={-40} color="#C98E6A" /></L>
      <L p={0.7}><Town y={100} s={0.6} seed={2} stilts={30} /></L>
      <L>
        {/* weather mast with spinning cups */}
        <g transform="translate(-250,-40)"><rect x={-9} y={-640} width={18} height={660} fill="#4A2F4F" /><path d="M-90,-520 h180" stroke="#4A2F4F" strokeWidth={12} />
          {[0, 1, 2].map((i) => { const a = f * 0.17 + i * 2.09; return <ellipse key={i} cx={Math.cos(a) * 76} cy={-650 + Math.sin(a) * 12} rx={21} ry={18} fill="#D9A441" stroke="#2a1230" strokeWidth={4} />; })}
          <path d={`M-70,-560 h${140} M70,-560 l-26,-16 M70,-560 l-26,16`} stroke="#B5303A" strokeWidth={9} transform={`rotate(${noise(f / 12, 3) * 8} 0 -560)`} fill="none" />
        </g>
        <Boards y={0} color="#9C5C42" />
        <Puppet look={CAST.isaac} pose={pose} x={40} y={40} s={1.04} frame={f} rim={GOLD} handR={f > tCity - 4 ? 'open' : 'fist'} />
        {/* roof rail */}
        <g><rect x={-900} y={-92} width={1800} height={22} rx={8} fill="#F6E3C0" stroke="#3a1c22" strokeWidth={4} />{Array.from({ length: 26 }, (_, i) => <g key={i} transform={`translate(${-760 + i * 62},0)`}><rect x={-9} y={-70} width={18} height={100} fill="#E6CBA0" stroke="#3a1c22" strokeWidth={4} /><ellipse cx={0} cy={-14} rx={16} ry={24} fill="#F6E3C0" stroke="#3a1c22" strokeWidth={4} /></g>)}<rect x={-900} y={28} width={1800} height={26} fill="#F6E3C0" stroke="#3a1c22" strokeWidth={4} /></g>
      </L>
    </Scene>
  );
};

// the weather office
const Office: React.FC<{ f: number; storm?: number }> = ({ f }) => (
  <>
    <L p={0.75}>
      <Wall color="#2F7D7A" stripe="#4E9C8E" floorY={20} />
      <Window x={250} y={-570} w={290} h={420}>
        <Grad x={-200} y={-260} w={400} h={520} stops={[[0, '#2C7FC4'], [0.6, '#9BDCE4'], [1, '#FFE2A8']]} />
        <Cloud k="morning" x={-40 + (f % 600) * 0.12} y={-90} s={0.42} />
        <rect x={-200} y={80} width={400} height={200} fill="#1C9AA8" />
        {[0, 1, 2].map((i) => <path key={i} d={`M-150,${108 + i * 34} q30,-9 60,0 t60,0 t60,0 t60,0`} stroke="#CFF6EE" strokeWidth={4} fill="none" transform={`translate(${Math.sin(f / 18 + i) * 14},0)`} />)}
      </Window>
      <Frame x={-250} y={-650} w={250} h={190}><path d="M-125,-95 H125 V-10 C70,0 40,30 -10,34 C-60,40 -90,70 -125,95 Z" fill="#E9C98A" /><path d="M-125,95 C-90,70 -60,40 -10,34 C40,30 70,0 125,-10 V95 Z" fill="#7DC8C8" />{[30, 52, 74].map((r) => <ellipse key={r} cx={40} cy={36} rx={r} ry={r * 0.55} fill="none" stroke="#8A4B2E" strokeWidth={3} />)}</Frame>
      <Barometer x={-300} y={-410} needle={-30 + Math.sin(f / 20) * 3} />
    </L>
    <L><Ground y={20} color="#8A4F36" lip="#C98A5A" /></L>
  </>
);

// 4. His name was Isaac Cline
export const Name: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tI = at(cue(2, 'isaac'));
  const cam = push(f, len, { x: 0, y: -420, w: 580, h: 740 }, { x: 0, y: -440, w: 460, h: 600 });
  const pose = kfPose(f, [
    [0, { ...EMO.warm, rhx: 18, rhy: -352, lhx: -62, lhy: -210, turn: -0.3, headTilt: 6, eyeX: -0.4 }],
    [10, { rhy: -340, rhx: 8 }], [tI - 6, { turn: 0, eyeX: 0, headTilt: 0 }],
    [tI + 3, { ...EMO.proud, ...G.lapel, lhx: -52, lhy: -236, headTilt: -6 }, E.back],
    [len, { headTilt: -3, smile: 0.8 }],
  ]);
  return (
    <Scene cam={cam}>
      <Office f={f} />
      <L><Puppet look={CAST.isaac} pose={pose} x={0} y={30} s={1.06} frame={f} rim={GOLD} handR="fist" /></L>
      <Motes n={22} o={0.55} />
      <Heads people={[{ x: 0.1, look: crowd(1), pose: { ...EMO.warm, turn: 0.8, eyeX: 0.9, eyeY: -0.6 }, y: 0.83 }, { x: 0.92, look: crowd(4), pose: { ...EMO.happy, turn: -0.8, eyeX: -0.9, eyeY: -0.6 }, y: 0.84 }]} />
      <NameCard name="ISAAC CLINE" sub="Weather chief, Galveston" at={tI - 2} />
    </Scene>
  );
};

// 5. and people believed him
export const Believed: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tB = at(cue(2, 'believed'));
  const cam = push(f, len, { x: 0, y: -380, w: 940, h: 1100 }, { x: -20, y: -360, w: 800, h: 960 });
  const front = [[-300, 150, 1.0, 0], [250, 175, 1.04, 1], [-60, 260, 1.08, 4]];
  const back = [[-390, 20, 0.84, 3], [-190, -10, 0.82, 6], [350, 14, 0.86, 8]];
  return (
    <Scene cam={cam}>
      <Sky k="gold" horizon={-260} sun={[-330, -900, 66]} />
      <Clouds k="gold" y={-960} n={5} />
      <L p={0.45}><Town y={-130} s={0.55} tint="#FFC98A" k={0.3} seed={12} stilts={30} /><Ground y={-130} color="#C98E6A" /></L>
      <L p={0.75}><Town y={-30} s={0.8} seed={4} stilts={50} gap={360} /><Palm x={-450} y={-30} s={0.8} seed={3} /></L>
      <L>
        <Boards y={0} color="#B5724A" />
        {back.map(([x, y, s, i]) => <Puppet key={i} look={crowd(i)} pose={{ ...EMO.warm, turn: x < 60 ? 0.55 : -0.55, eyeX: x < 60 ? 0.8 : -0.8, eyeY: -0.4, ...nod(f, tB + (i % 4) * 3, 2) }} x={x} y={y} s={s} frame={f} rim={GOLD} />)}
        <g transform="translate(60,0)"><rect x={-100} y={-92} width={200} height={104} rx={8} fill="#8A4B2E" stroke="#3a1c22" strokeWidth={5} /><path d="M-100,-56 h200 M-100,-22 h200" stroke="#5A2E24" strokeWidth={5} /></g>
        <Puppet look={CAST.isaac} pose={{ ...EMO.proud, rhx: 118, rhy: -372, lhx: -52, lhy: -240, talk: f < tB + 10 ? 1 : 0, headTilt: Math.sin(f / 9) * 3 }} x={60} y={-90} s={0.92} frame={f} rim={GOLD} handR="open" shadow={false} />
        <Crate x={-420} y={330} s={1.1} /><Barrel x={420} y={350} s={1.1} />
        {front.map(([x, y, s, i]) => <Puppet key={i} look={crowd(i)} pose={{ ...(f > tB + 6 ? EMO.happy : EMO.warm), open: 0, turn: x < 0 ? 0.7 : -0.7, eyeX: x < 0 ? 0.9 : -0.9, eyeY: -0.7, headTilt: x < 0 ? -4 : 4, ...nod(f, tB + (i % 4) * 4, 3, 12), ...(i === 4 ? G.chest : {}) }} x={x} y={y} s={s} frame={f} rim={GOLD} />)}
      </L>
    </Scene>
  );
};

// 6. the wall some of them wanted, never built
export const NoWall: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tWall = at(cue(2, 'sea')), tWant = at(cue(2, 'wanted')), tNever = at(cue(2, 'never'));
  const cam = push(f, len, { x: -80, y: -330, w: 760, h: 950 }, { x: 20, y: -320, w: 800, h: 960 });
  const draw = ramp(f, tWall - 4, tWant + 4, E.out), gone = ramp(f, tNever, tNever + 14, E.in);
  const woman = kfPose(f, [[0, { ...EMO.worried, turn: 0.6, ...REST, smile: -0.2, browIn: 6 }], [tWall, { ...EMO.determined, turn: 0.75, rhx: 168, rhy: -366, eyeX: 0.8 }, E.back], [tNever, { rhx: 160 }], [tNever + 12, { ...EMO.worried, turn: 0.2, eyeX: 0, rhx: 70, rhy: -204, headTilt: 10, headY: 8 }]]);
  const man = kfPose(f, [[0, { ...EMO.determined, ...G.paper, turn: 0.5, eyeY: 0.7, headTilt: 6 }], [tWant, { turn: 0.7, eyeY: 0, eyeX: 0.8, headTilt: 0 }], [tNever + 12, { ...EMO.grieving, tear: 0, lhy: -230, rhy: -230, headY: 10 }]]);
  return (
    <Scene cam={cam}>
      <Sky k="peach" horizon={-250} sun={[250, -420, 80]} />
      <Clouds k="peach" y={-900} n={6} />
      <L p={0.35}><Sea k="peach" y={-290} rows={5} gap={40} amp={8} /></L>
      <L p={0.85}><Ground y={-80} color="#D79A6E" lip="#FFD9A0" /></L>
      <L>
        {/* the wall that is only a drawing */}
        <g opacity={(1 - gone) * (draw > 0 ? 1 : 0)} transform={`translate(0,${gone * 60})`}>
          <defs><clipPath id="ghost"><rect x={-200} y={-500} width={900 * draw} height={600} /></clipPath></defs>
          <g clipPath="url(#ghost)">
            <path d="M-40,-60 C60,-90 100,-170 110,-290 H700 V-60 Z" fill="#CFF3FF" opacity={0.3} />
            <path d="M-40,-60 C60,-90 100,-170 110,-290 H700 M-40,-60 H700 M60,-130 H700 M96,-210 H700 M200,-290 V-210 M340,-290 V-210 M480,-290 V-210 M150,-210 V-130 M290,-210 V-130 M430,-210 V-130 M220,-130 V-60 M370,-130 V-60 M520,-130 V-60" stroke="#F4FEFF" strokeWidth={7} strokeDasharray="22 13" fill="none" strokeLinecap="round" />
          </g>
        </g>
        <Ground y={0} color="#EDB377" lip="#FFE0A0" />
        <Palm x={-420} y={10} s={0.9} seed={7} wind={0.2} />
        <Puppet look={crowd(2)} pose={man} x={-270} y={70} s={0.94} frame={f} rim="#FFC06A" handL="fist" handR="fist" holdR={<g transform="translate(-94,-6)" opacity={f < tNever + 10 ? 1 : 0}><rect x={-2} y={-62} width={106} height={78} rx={5} fill="#2C6FB0" stroke="#10304f" strokeWidth={4} /><path d="M12,-8 C40,-14 48,-30 52,-48 H92 V-8 Z" fill="none" stroke="#DDF3FF" strokeWidth={4} /></g>} />
        <Puppet look={crowd(5)} pose={woman} x={-70} y={100} s={0.98} frame={f} rim="#FFC06A" handR="point" />
      </L>
      <L p={1.3} blur={3}><Grass x={440} y={290} color="#4A2350" h={190} w={460} wind={0.25} /><Barrel x={300} y={330} s={1.2} tint="#6A3F6E" k={0.35} /><Grass x={-500} y={320} color="#4A2350" h={170} w={340} seed={22} wind={0.25} /></L>
      <Heads people={[{ x: 0.8, look: CAST.isaac, pose: { ...EMO.proud, turn: -0.8, eyeX: -0.9 }, y: 0.8 }, { x: 0.12, look: crowd(7), pose: { ...EMO.worried, turn: 0.6 }, y: 0.84 }]} />
      <Tag text="Sea wall" at={tWall + 2} out={tNever} x={0.72} y={0.22} bg="#CFF3FF" />
      <Stamp text="NEVER BUILT" at={tNever + 8} x={0.5} y={0.22} />
    </Scene>
  );
};

// 7. the map
export const Map: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const near = useAspect().portrait ? 1 : 0.82;
  const tIs = at(cue(3, 'island'));
  const cam = camAt(f, [[0, { x: 0, y: -330, w: 1500 * near * 1, h: 1800 * near, r: -3 }], [len, { x: -40, y: -10, w: 880 * near, h: 1000 * near, r: 0 }, E.soft]]);
  return (
    <Scene cam={cam} vignette={0.5}>
      <L><CoastMap glow={ramp(f, tIs - 8, tIs + 6)} />
        <text x={-560} y={-640} fontFamily={SERIF} fontWeight={900} fontSize={150} fill="#8A3F46" letterSpacing={20} opacity={0.85}>TEXAS</text>
        <text x={-170} y={360} fontFamily={SERIF} fontWeight={600} fontStyle="italic" fontSize={76} fill="#EFFFF9" letterSpacing={8}>Gulf of Mexico</text>
        <g transform={`translate(${160 - f * 1.4},230) rotate(${Math.sin(f / 10) * 3})`}><path d="M-70,0 H70 L48,30 H-50 Z" fill="#7A3F34" stroke="#3a1c22" strokeWidth={4} /><path d="M0,0 V-92 M6,-86 L58,-14 H6 Z M-8,-70 L-46,-14 H-8 Z" fill="#FFF4DC" stroke="#3a1c22" strokeWidth={4} /></g>
        {f > tIs && <circle cx={20} cy={-90} r={40 + ((f - tIs) % 24) * 12} fill="none" stroke="#FFF2B0" strokeWidth={10} opacity={1 - ((f - tIs) % 24) / 24} />}
      </L>
      <L p={1.25}><Cloud k="morning" x={-620 - f * 3} y={-380} s={1.3} o={0.85} /><Cloud k="morning" x={640 + f * 3} y={380} s={1.5} o={0.85} /></L>
      <Fish items={[[0.16, 0.85, 1, 1, '#FFB347'], [0.8, 0.9, 1.2, -1, '#FF7A59'], [0.4, 0.95, 0.75, 1, '#FFD36B']]} />
      <Tag text="Galveston Island" at={tIs - 3} x={0.5} y={0.17} />
    </Scene>
  );
};

// 8. how low it sits: a slice through the island
export const Low: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const { portrait } = useAspect();
  const tNine = at(cue(3, 'nine'));
  const cam = push(f, len, { x: -10, y: -330, w: 780, h: 980 }, { x: 0, y: -310, w: 700, h: 880 });
  const grow = ramp(f, tNine - 8, tNine + 8, E.out);
  const pose = kfPose(f, [[0, { ...EMO.neutral, turn: -0.5, eyeX: -0.7, eyeY: 0.4 }], [tNine - 4, { turn: 0, eyeX: 0, eyeY: 0 }], [tNine + 8, { ...EMO.worried, shrug: 1, lhx: -128, lhy: -282, rhx: 128, rhy: -282 }, E.back]]);
  return (
    <Scene cam={cam}>
      <Sky k="gold" horizon={-120} sun={[300, -760, 60]} />
      <Clouds k="gold" y={-720} n={4} />
      <L>
        <path d="M-300,120 C-240,-20 -140,-150 -40,-165 C80,-182 200,-160 290,-100 C380,-36 420,60 470,120 Z" fill="#EDB377" stroke="#7a3a3a" strokeWidth={5} />
        <path d="M-210,10 C-130,-100 -30,-160 60,-160 C180,-160 270,-110 330,-60" fill="none" stroke="#7FB05A" strokeWidth={22} strokeLinecap="round" />
        <House x={130} y={-148} s={0.5} stilts={34} color="#4FA89E" />
        <Palm x={290} y={-95} s={0.36} seed={5} />
        <Puppet look={CAST.isaac} pose={pose} x={-70} y={-166} s={0.52} frame={f} rim={GOLD} handL="open" handR="open" />
        <Sea k="morning" y={40} rows={5} gap={90} amp={9} w={1600} />
        <g transform="translate(-250,40)">
          <rect x={-18} y={-208 * grow} width={36} height={208 * grow + 4} fill="#FFF4DC" stroke="#3a1c22" strokeWidth={5} />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-18,${-i * 23.2} h${i % 2 ? 16 : 26}`} stroke="#B5303A" strokeWidth={5} opacity={grow * 9 > i ? 1 : 0} />)}
          <path d={`M-46,${-208 * grow} h92 M-46,0 h92`} stroke="#B5303A" strokeWidth={9} strokeLinecap="round" />
        </g>
        <path d={`M-250,${-168} H${-250 + 160 * grow}`} stroke="#B5303A" strokeWidth={6} strokeDasharray="14 12" />
        <text x={-112} y={-8} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={46} fill="#E9FFFB">sea level</text>
      </L>
      <Fish items={[[0.14, 0.84, 1.1, 1, '#FFB347'], [0.8, 0.9, 1.3, -1, '#FF7A59'], [0.38, 0.95, 0.8, 1, '#FFD36B']]} />
      <Big text="9 FT" sub="highest spot: under" at={tNine - 3} y={0.09} x={portrait ? 0.5 : 0.19} />
    </Scene>
  );
};

// 9. September 8th: the weather turns
export const Date_: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const t8 = at(cue(4, '8th')), t19 = at(cue(4, '1900'));
  const dark = ramp(f, 6, t19 + 6, E.inOut), wind = 0.15 + dark * 0.85;
  const cam = push(f, len, { x: 0, y: -420, w: 940, h: 1150 }, { x: -30, y: -380, w: 820, h: 1020 });
  const look = kfPose(f, [[0, { ...EMO.warm, turn: 0.2 }], [t19 - 12, { ...EMO.worried, turn: 0.75, eyeX: 0.7, eyeY: -0.8, headTilt: -9 }], [len, { ...EMO.scared, turn: 0.75, eyeX: 0.8, eyeY: -0.8, ...G.face, lhx: -70, rhx: 66, rhy: -470 }]]);
  const sky = (k: 'peach' | 'storm') => <><Sky k={k} horizon={-250} /><Clouds k={k} y={-880} n={7} speed={10 + dark * 90} s={1.15} /></>;
  return (
    <Scene cam={cam} shake={dark * 3}>
      {sky('peach')}
      <g opacity={dark}>{sky('storm')}</g>
      <L p={0.35}><Sea k="peach" y={-290} rows={4} gap={36} amp={8 + dark * 20} speed={1 + dark * 2} /><g opacity={dark}><Sea k="storm" y={-290} rows={4} gap={36} amp={8 + dark * 20} speed={1 + dark * 2} foam={0.95} /></g></L>
      <L p={0.7}><Town y={-70} s={0.6} seed={9} stilts={40} tint="#1B2A55" k={dark * 0.45} lit={dark * 0.6} /><Ground y={-70} color="#B07A68" /></L>
      <L>
        <Ground y={0} color="#C98E6A" lip="#E9B987" />
        <Palm x={-370} y={10} s={1.1} seed={2} wind={wind} dir={-1} />
        <Palm x={410} y={4} s={0.9} seed={6} wind={wind} dir={-1} />
        <Puppet look={{ ...crowd(5), hat: 'none' }} pose={look} x={-60} y={80} s={1} frame={f} rim={dark > 0.5 ? '#8FE8E0' : GOLD} tint="#1B2A55" tintK={dark * 0.28} />
        <Puppet look={CAST.girlB} pose={{ ...(f > t19 - 6 ? EMO.scared : EMO.happy), turn: 0.6, eyeX: 0.8, eyeY: -0.8 }} x={110} y={90} s={0.92} frame={f} rim={dark > 0.5 ? '#8FE8E0' : GOLD} tint="#1B2A55" tintK={dark * 0.28} />
        <Crate x={310} y={250} s={1.1} tint="#1B2A55" k={dark * 0.3} /><Barrel x={-330} y={270} s={1.1} tint="#1B2A55" k={dark * 0.3} />
        {/* her hat takes off */}
        {f > t19 - 10 && <g transform={`translate(${-60 - (f - t19 + 10) * 17},${-440 - Math.sin((f - t19 + 10) / 6) * 90}) rotate(${-(f - t19) * 21})`}><ellipse rx={78} ry={15} fill="#EBCB86" stroke="#3a1c22" strokeWidth={4} /><path d="M-40,-4 C-40,-56 40,-56 40,-4Z" fill="#EBCB86" stroke="#3a1c22" strokeWidth={4} /><path d="M-40,-14 h80" stroke="#C8324A" strokeWidth={10} /></g>}
      </L>
      <Wind amount={dark} o={dark} />
      <Heads people={[{ x: 0.82, look: crowd(2), pose: { ...(dark > 0.5 ? EMO.scared : EMO.worried), turn: -0.5, eyeY: -0.9 }, y: 0.82 }, { x: 0.14, look: crowd(1), pose: { ...(dark > 0.5 ? EMO.shocked : EMO.warm), turn: 0.5, eyeY: -0.9 }, y: 0.85 }]} />
      <Lightning at={[t19 + 4]} x={0.82} />
      <DateCard month="SEPT" day="8" year="1900" at={t8 - 12} />
    </Scene>
  );
};

// 10. the sea came in
export const SeaIn: Shot = ({ start, end }) => {
  const { f, at, len } = useShot(start, end);
  const tIn = at(cue(4, 'in'));
  const cam = push(f, len, { x: 0, y: -400, w: 900, h: 1150, r: 1.5 }, { x: 40, y: -420, w: 820, h: 1050, r: -2 });
  const wx = kf(f, [[0, 250], [tIn, -40, E.lin], [len + 6, -380, E.in]]), wh = kf(f, [[0, 640], [len, 820, E.out]]);
  const r1 = run(f, { cps: 1.8 }), r2 = run(f, { cps: 1.9, phase: 0.4 }), r3 = run(f, { cps: 2, phase: 0.7 });
  return (
    <Scene cam={cam} shake={7 + (f > tIn ? 9 : 0)}>
      <Sky k="storm" horizon={-250} />
      <Clouds k="storm" y={-960} n={8} speed={110} s={1.35} />
      <L p={0.35}><Sea k="storm" y={-300} rows={4} gap={40} amp={34} speed={3} foam={0.9} /></L>
      <L p={0.7}><Town y={-40} s={0.72} seed={5} tint="#1B2A55" k={0.45} lit={0.7} /></L>
      <L>
        <Ground y={0} color="#6E5266" lip="#9C7E8E" />
        <Palm x={-390} y={10} s={1.05} seed={2} wind={1} />
        <Wave x={wx} y={140} h={wh} k="storm" dir={-1} />
        <Puppet look={crowd(2)} pose={{ ...r1.pose, ...EMO.scared, turn: -0.9, lean: -15, lfx: -r1.pose.lfx, rfx: -r1.pose.rfx, lhx: -r1.pose.lhx, rhx: -r1.pose.rhx, lBend: -1, rBend: -1 }} x={60 - f * 8} y={50} s={0.86} frame={f} rim="#8FE8E0" tint="#1B2A55" tintK={0.2} />
        <Puppet look={crowd(5)} pose={{ ...r2.pose, ...EMO.shocked, turn: -0.9, lean: -13, lfx: -r2.pose.lfx, rfx: -r2.pose.rfx, lhx: -r2.pose.lhx, rhx: -r2.pose.rhx, lBend: -1, rBend: -1 }} x={-170 - f * 7} y={120} s={0.96} frame={f} rim="#8FE8E0" tint="#1B2A55" tintK={0.15} />
        <Puppet look={CAST.girlA} pose={{ ...r3.pose, ...EMO.scared, turn: -0.9, lean: -14, lfx: -r3.pose.lfx * 0.7, rfx: -r3.pose.rfx * 0.7, lfy: r3.pose.lfy * 0.6, rfy: r3.pose.rfy * 0.6, lhx: -90, lhy: -300, rhx: 40, rhy: -300 }} x={-20 - f * 7.5} y={170} s={0.94} frame={f} rim="#8FE8E0" tint="#1B2A55" tintK={0.12} />
        <Sea k="storm" y={190 - ramp(f, tIn - 4, len, E.in) * 110} rows={4} gap={70} amp={30} speed={3.4} foam={0.9} o={0.95} />
        <Splash x={-20} y={110} at={tIn} s={1.2} />
        <Splash x={300} y={0} at={tIn + 5} s={0.9} />
      </L>
      <Float items={[[0.78, 0.87, 'barrel', 1.2], [0.22, 0.91, 'hat', 1.2]]} speed={4} />
      <Wind amount={1.3} />
      <Rain amount={0.75} slant={0.55} />
      <Lightning at={[tIn - 1]} x={0.2} />
    </Scene>
  );
};
