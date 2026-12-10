// The film: every shot in order. A shot runs from its start to the next shot's start.
// Starts come from the voice: ps(n) = where part n starts, cue(n, 'word') = where that word is spoken.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { END, Shot, cue, ps } from '../engine/time';
import { Captions } from '../engine/text';
import { Article, Bay, Believed, Date_, Low, Map, Name, NoWall, Proud, SeaIn } from './shots1';
import { Again, Bridge, Cora, Down, Expecting, Inside, Joseph, Lights, Rise, Rolled, Saved, Shelter } from './shots2';
import { Build, Dawn, Never, Raise, Wild } from './shots3';

const F = (s: number) => Math.round(s * 30);
export const LIST: [Shot, number][] = [
  [Bay, 0], [Article, cue(1, 'wrote') - 0.1], [Proud, cue(1, 'hurt') - 0.12],
  [Name, ps(2) - 0.12], [Believed, cue(2, 'and') - 0.1], [NoWall, cue(2, 'so') - 0.1],
  [Map, ps(3) - 0.12], [Low, cue(3, 'under') - 0.12],
  [Date_, ps(4) - 0.15], [SeaIn, cue(4, 'the') - 0.1],
  [Shelter, ps(5) - 0.12], [Inside, cue(5, 'hiding') - 0.08],
  [Rise, ps(6) - 0.12], [Rolled, cue(6, 'rolled') - 0.1], [Bridge, cue(6, 'a', 1) - 0.08], [Again, cue(6, 'again', 0) - 0.12], [Down, cue(6, 'until') - 0.1],
  [Lights, ps(7) - 0.15], [Cora, cue(7, 'one') - 0.12], [Expecting, cue(7, 'she') - 0.1],
  [Saved, ps(8) - 0.12], [Joseph, cue(8, 'his', 1) - 0.1],
  [Dawn, ps(9) - 0.12], [Wild, ps(10) - 0.12], [Build, cue(10, 'it') - 0.1], [Raise, cue(10, 'and') - 0.1], [Never, cue(10, 'the', 1) - 0.1],
];

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: '#101226' }}>
    {LIST.map(([S, a], i) => { const b = i + 1 < LIST.length ? LIST[i + 1][1] : END; return <Sequence key={i} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} name={(S as any).name}><S start={a} end={b} /></Sequence>; })}
    <Captions />
  </AbsoluteFill>
);
