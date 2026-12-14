// Emotional Shorts · Day 5 ("SCARS") · shots. Pack: D:\shorts\Day05_Scars\1_script\Day05_Scars_ProductionPack.md
// PLACEHOLDER TIMING (38 s). The owner will give the Skyfall lyric moments later; every shot's t0/t1 is in seconds in
// DAY05 below, so re-timing = editing that table only. Authored in 30 fps units, rendered at 60 fps (motion.ts).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { BOLD, W, H } from "./kit";
import { INKC } from "./day01-sets";
import { Stick } from "./day01-cast";
import { ClipCtx, useClip, win, clamp01, ease, lerp, walk } from "./people";
import type { LegSet } from "./people";
import { Bubble, Defs, Plate } from "./day01";
import { LifeCtx, OUT_FPS, authorF, camEase, secF } from "./motion";
import { runCycle } from "./day04-cast";
import { F_STR, SetRunStreet } from "./day04-sets";
import { ARM_X, F_LIV, SOFA_X, SetFactoryStreet } from "./shelf-years-sets";
import { BANK_Y, BED_TOP, F_CEM, F_CHURCH, F_FAC5, F_FROOM, F_HROOM, F_MUD, FAC_GATE5, FIRE, GRAVE_X, RIVER_Y, ROOF_Y, SetCemetery, SetChurch, SetFactoryFire, SetFloodRoof, SetFloodRoom, SetHospitalRoom, SetHouseBuild, SetLivingNow, SetMudDawn, SetRiver, Water, floodY } from "./day05-sets";
import { Newborn, Bouquet, Brick, EasyCaption, FamilyPhoto, HandSmoke, JobsSign, Phone, ScarHands, SleepCar, Trowel, Umbrella } from "./day05-props";
import { DAUGHTER, FRIEND, CARRY_ARM, FriendCarry, GP_BOY, GP_FATHER, GP_OLD, GP_YOUNG, HAIR_LONG, MOTHER56, SITFLOOR, TEEN, WIFE, WIFE_OLD, WORKERS } from "./day05-cast";

/* ---------- posing helpers (same maths as Day 4) ---------- */
type Pt = [number, number];
type Arm = [Pt, Pt];
const elb = (h: Pt, k = 1): Pt => {
  const S: Pt = [0, -368], dx = h[0] - S[0], dy = h[1] - S[1], L = Math.hypot(dx, dy) || 1;
  const b = Math.sqrt(Math.max(0, 80 * 80 - (L / 2) ** 2)) * k;
  return [(S[0] + h[0]) / 2 - (dy / L) * b, (S[1] + h[1]) / 2 + (dx / L) * b];
};
const armTo = (h: Pt, k = 1): Arm => [elb(h, k), h];
const toL = (x: number, G: number, s: number, flip: boolean, lean: number, w: Pt, off = 0): Pt => {
  const lx = ((w[0] - x) / s) * (flip ? -1 : 1), ly = (w[1] - G) / s - off;
  const a = (-lean * Math.PI) / 180, dx = lx, dy = ly + 214;
  return [dx * Math.cos(a) - dy * Math.sin(a), -214 + dx * Math.sin(a) + dy * Math.cos(a)];
};
const toW = (x: number, G: number, s: number, flip: boolean, lean: number, p: Pt, off = 0): Pt => {
  const a = (lean * Math.PI) / 180, dx = p[0], dy = p[1] + 214;
  const rx = dx * Math.cos(a) - dy * Math.sin(a), ry = -214 + dx * Math.sin(a) + dy * Math.cos(a);
  return [x + (flip ? -1 : 1) * rx * s, G + (ry + off) * s];
};
/** Arm reaching a world point. */
const reach = (x: number, G: number, s: number, flip: boolean, lean: number, w: Pt, k = 0.8, off = 0): Arm => armTo(toL(x, G, s, flip, lean, w, off), k);
const mouthW = (x: number, G: number, s: number, lean = 0, flip = false, off = 0): Pt => toW(x, G, s, flip, lean, [50, -425], off);
const la = (a: Arm, b: Arm, t: number): Arm => [[lerp(a[0][0], b[0][0], t), lerp(a[0][1], b[0][1], t)], [lerp(a[1][0], b[1][0], t), lerp(a[1][1], b[1][1], t)]];
const REST_F: Arm = [[6, -290], [8, -212]], REST_B: Arm = [[-6, -290], [-4, -212]];
/** Sitting on a seat `h` px above the feet (local units). Hip on the seat, shin vertical. */
const seat = (h: number): LegSet => {
  const off = 214 - h, kneeY = -108, kx = Math.sqrt(Math.max(0, 108 * 108 - (h - 108) ** 2)) + 8;
  return { B: [[kx - 6, kneeY - off], [kx - 4, -off]], F: [[kx, kneeY - off], [kx + 4, -off]], off };
};
/** Down on one knee: front foot planted, back knee on the ground. */
const KNEEL: LegSet = { F: [[90, -209], [95, -104]], B: [[20, -114], [-88, -108]], off: 104 };
const lerpLegs = (a: LegSet, b: LegSet, t: number): LegSet => ({
  B: [[lerp(a.B[0][0], b.B[0][0], t), lerp(a.B[0][1], b.B[0][1], t)], [lerp(a.B[1][0], b.B[1][0], t), lerp(a.B[1][1], b.B[1][1], t)]],
  F: [[lerp(a.F[0][0], b.F[0][0], t), lerp(a.F[0][1], b.F[0][1], t)], [lerp(a.F[1][0], b.F[1][0], t), lerp(a.F[1][1], b.F[1][1], t)]],
  off: lerp(a.off, b.off, t),
});
const STAND: LegSet = { B: [[-4, -108], [-6, 0]], F: [[6, -108], [8, 0]], off: 0 };
const HOLD_UP = { armF: [[40, -420], [56, -500]] as Arm, armB: [[20, -424], [36, -504]] as Arm };
/** Cradle hold: far arm under the baby's head, near forearm wrapping round the front of the blanket. Baby goes in holdM. */
const CRADLE2 = { armB: [[18, -292], [58, -300]] as Arm, armF: [[34, -280], [122, -296]] as Arm };
const cradled = (f: number, kind?: "knit" | "hospital") => <Newborn x={88} y={-316} s={0.52} r={27} f={f} kind={kind} />;
const CRADLE = { armF: [[46, -300], [70, -330]] as Arm, armB: [[40, -306], [86, -320]] as Arm };
const GRAVE_LOOK = { ...GP_OLD, top: "#3a3f45", bottom: "#2a2e33", shoe: "#2a2e33" };
/** A figure standing in water: dim under the surface, full above it, a ripple at the waterline. */
const Wading: React.FC<{ id: string; y: number; f: number; x0?: number; x1?: number; children: React.ReactNode }> = ({ id, y, f, x0 = 0, x1 = W, children }) => (
  <g>
    <defs><clipPath id={`${id}up`}><rect x={-200} y={-400} width={W + 400} height={y + 400} /></clipPath><clipPath id={`${id}dn`}><rect x={-200} y={y} width={W + 400} height={H} /></clipPath></defs>
    <g clipPath={`url(#${id}dn)`} opacity={0.1}>{children}</g>
    <g clipPath={`url(#${id}up)`}>{children}</g>
    <path d={`M${x0},${y} q30,-8 60,0 t60,0 t60,0 t60,0`} transform={`translate(${Math.sin(f * 0.2) * 6} 0)`} stroke="#9fb4c4" strokeWidth={4} fill="none" opacity={0.7} />
  </g>
);
const Flash: React.FC<{ o: number; c?: string }> = ({ o, c = "#fff" }) => <rect width={W} height={H} fill={c} opacity={o} />;

/* ================= 1 · HOOK (living room, night) ================= */
const G_LIV = 1740, S_LIV = 1.6;
const TEEN_X = 790, GP_X = ARM_X - 6;
const STOOL = 120;                                   // footstool height in front of the armchair
const GP_SEAT = seat((300 - STOOL) / S_LIV);
const Living: React.FC<{ f: number; id: string }> = ({ f, id }) => <Plate dark={0.06}><SetLivingNow f={f} id={id} /></Plate>;
const Hook: React.FC = () => {
  const { f } = useClip();
  const dark = win(f, 18, 26), say = win(f, 34, 44), look = win(f, 106, 122);
  const m = mouthW(TEEN_X, G_LIV, 1.42, 6, true, SITFLOOR.off);
  return (
    <g>
      <Defs /><Living f={f} id="h1" />
      <Grandpa0 f={f} eye={look > 0.5 ? "down" : "soft"} brow={0.3 + 0.7 * look} tilt={6 * look} />
      <Stick x={TEEN_X} y={G_LIV} s={1.42} flip look={TEEN} hood legsCustom={SITFLOOR} lean={6} tilt={-4 + 8 * say} eye={say > 0.4 ? "open" : "down"} brow={1} tear={f > 60 ? clamp01((f - 60) / 70) : 0}
        armF={[[50, -300], [92, -248]]} armB={[[40, -304], [80, -254]]} holdF={<Phone x={96} y={-262} s={0.5} r={-20} on={1 - dark} />} />
      {say > 0 && f < 112 && <g opacity={say * (1 - win(f, 104, 112))}><Bubble x={300} y={560} w={720} lines={["YOU WOULDN'T GET IT,", "GRANDPA.", "YOUR LIFE WAS EASY."]} tail={[m[0] - 10, m[1] - 40]} fs={52} /></g>}
    </g>
  );
};
/** Grandpa in the armchair (hook, montage 2026). Left hand tucked into the sleeve: no scar showing. */
const Grandpa0: React.FC<{ f: number; eye?: any; brow?: number; tilt?: number }> = ({ eye = "soft", brow = 0.3, tilt = 0 }) => (
  <g>
  <g transform={`translate(${GP_X + 150} ${F_LIV + 30})`}><rect x={-90} y={-STOOL - 30} width={180} height={44} rx={16} fill="#6b5a4e" stroke={INKC} strokeWidth={8} />{[-70, 56].map((k) => <rect key={k} x={k} y={-STOOL + 14} width={14} height={STOOL - 14} fill="#2a2420" />)}</g>
  <Stick x={GP_X} y={F_LIV + 30 - STOOL - 30} s={S_LIV} look={GP_OLD} cardigan glasses legsCustom={GP_SEAT} lean={2} tilt={tilt} eye={eye} brow={brow}
    armF={[[40, -296], [96, -250]]} armB={[[30, -300], [86, -254]]} />
  </g>
);

/* ================= 2 · 1956 the river ================= */
const G_RIV = 1560;
const RiverA: React.FC = () => {
  const { f } = useClip();
  // they wade left -> right; at f 66 she slips under, he grabs her arm (both hands) and pulls her up by f 104
  const x = lerp(260, 560, clamp01(f / 120)), down = win(f, 62, 72), rise = win(f, 92, 112), slip = down * (1 - rise), grab = win(f, 66, 74);
  const mx = x + 170, my = G_RIV + 260 * slip, ml = 34 * slip;
  const wk = walk(f * 0.12, 0.5);
  // her hand comes up out of the water; he grabs the wrist and, as she rises, pulls it in to his chest
  const handLow: Pt = toW(x + 170, G_RIV + 260, 1.3, false, 34, [-60, -440]);
  const grip: Pt = rise > 0 ? [lerp(handLow[0], x + 95, rise), lerp(handLow[1], G_RIV - 290, rise)] : toW(mx, my, 1.3, false, ml, [-60, -440]);
  const hand = grip;
  const herArm: Arm = down > 0.3 ? reach(mx, my, 1.3, false, ml, grip, -0.4) : [[30, -300], [50, -350]];
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetRiver f={f} id="r1" /></Plate>
      <Wading id="r1w" y={RIVER_Y} f={f} x0={x - 120} >
        <Stick x={mx} y={my} s={1.3} look={MOTHER56} shawl="#5c6268" lean={ml} legsCustom={wk.legs} eye={slip > 0.3 ? "shut" : "wide"} brow={1}
          armF={herArm} armB={[[20, -300], [60, -340]]} />
        <Stick x={x} y={G_RIV} s={0.95} look={GP_BOY} lean={10 + 14 * grab} legsCustom={wk.legs} eye="wide" brow={1}
          armF={grab > 0 ? la([[30, -300], [40, -260]], reach(x, G_RIV, 0.95, false, 10 + 14 * grab, hand, 0.6), grab) : [[30, -300], [40, -260]]}
          armB={grab > 0 ? la([[20, -300], [30, -260]], reach(x, G_RIV, 0.95, false, 10 + 14 * grab, [hand[0] - 10, hand[1] + 10], 0.6), grab) : [[20, -300], [30, -260]]} />
      </Wading>
      {slip > 0.2 && slip < 0.98 && <g opacity={slip}>{[0, 1, 2].map((i) => <circle key={i} cx={mx - 20 + i * 24} cy={RIVER_Y - 10 - ((f * 3 + i * 17) % 40)} r={6 + i * 2} fill="none" stroke="#cfe0ec" strokeWidth={3} />)}</g>}
    </g>
  );
};
const RiverB: React.FC = () => {
  const { f } = useClip();
  const G = BANK_Y + 40;
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetRiver f={f + 120} id="r2" /></Plate>
      <Stick x={620} y={G} s={1.3} flip look={MOTHER56} shawl="#5c6268" legsCustom={KNEEL} lean={-14} eye="shut" brow={1} armF={[[56, -330], [96, -350]]} armB={[[50, -338], [92, -362]]} />
      <Stick x={480} y={G} s={0.95} look={GP_BOY} legsCustom={KNEEL} lean={2} tilt={-10 - 6 * win(f, 10, 40)} eye="open" brow={1} armF={[[20, -300], [10, -240]]} />
    </g>
  );
};

/* ================= 3 · 1971 the fire ================= */
const S_FAC = 1.05;
const FireA: React.FC = () => {
  const { f } = useClip();
  // workers pour out of the gate (right -> left); he stands left, counts them, then runs back in at f ~62
  const runIn = clamp01((f - 64) / 26), gx = lerp(250, FAC_GATE5 + 20, ease(runIn));
  const me = runIn > 0 ? runCycle(f / 9, 0.95) : null;
  return (
    <g>
      <Defs /><Plate dark={0.02}><SetFactoryFire f={f} id="fa" /></Plate>
      <g opacity={1 - win(f, 84, 94)}>
        <Stick x={gx} y={F_FAC5 + 10 + 30 * runIn} s={S_FAC * (0.94 - 0.1 * runIn)} look={GP_YOUNG} cap eye={runIn > 0 ? "open" : "wide"} brow={runIn > 0 ? -1 : 1}
          tilt={runIn > 0 ? 0 : -6 + 10 * Math.sin(f * 0.3) * (1 - win(f, 44, 54))}
          {...(me ? { legsCustom: me.legs, armF: me.armF, armB: me.armB, lean: me.lean } : { armF: f > 48 ? [[30, -300], [20, -230]] : [[40, -320], [90, -360]] as Arm })} />
      </g>
      {WORKERS.concat([FRIEND, WORKERS[0]]).slice(0, 4).map((L, i) => {
        const t = f - i * 8, wx = FAC_GATE5 - 10 - t * 16; if (t < 0 || wx < -150) return null;
        const r = runCycle(t / 9 + i * 0.3, 0.8);
        return <Stick key={i} x={wx} y={F_FAC5 + 60} s={S_FAC} flip look={L} cap={i !== 1} dim={0.9} legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} eye="wide" />;
      })}
    </g>
  );
};
const FireB: React.FC = () => {
  const { f } = useClip();
  const out = clamp01((f - 14) / 30), w = walk(f * 0.16, 0.6);
  return (
    <g>
      <Defs /><Plate dark={0.02}><SetFactoryFire f={f + 110} id="fb" /></Plate>
      <g opacity={win(f, 10, 20)}>
        <Stick x={lerp(FAC_GATE5, 600, out)} y={F_FAC5 + 40} s={S_FAC} flip look={GP_YOUNG} cap lean={14} eye="down" brow={1} legsCustom={w.legs} armF={CARRY_ARM} armB={[[-6, -330], [10, -280]]} holdB={<FriendCarry />} />
      </g>
      <rect width={W} height={H} fill="#1a1a1a" opacity={0.35 * (1 - win(f, 0, 16))} />
    </g>
  );
};
const FireC: React.FC = () => {
  const { f } = useClip();
  const look = win(f, 4, 14);
  const armF: Arm = la([[30, -300], [30, -230]], [[46, -320], [72, -380]], look);
  return (
    <g>
      <Defs /><Plate dark={0.02}><SetFactoryFire f={f + 160} id="fc" /></Plate>
      <Stick x={480} y={F_FAC5 + 60} s={1.15} look={GP_YOUNG} cap legsCustom={KNEEL} lean={14} eye="wide" brow={1} armF={armF} armB={[[-10, -300], [-20, -230]]} scar={1 + look}
        holdF={<HandSmoke x={armF[1][0]} y={armF[1][1] - 12} s={0.45} f={f} o={look} />} />
      <Stick x={850} y={F_FAC5 + 50} s={1.0} flip look={FRIEND} cap legs="sit" lean={20} tilt={20} eye="shut" dim={0.9} armF={[[40, -290], [60, -220]]} />
    </g>
  );
};

/* ================= 4 · 1979 the flood ================= */
const FloodA: React.FC = () => {
  const { f, d } = useClip();
  const water = lerp(0.12, 0.72, clamp01(f / d)), wy = floodY(water), lift = win(f, 14, 36);
  return (
    <g>
      <Defs /><Plate dark={0.06}><SetFloodRoom f={f} id="fa1" water={water} /></Plate>
      <Stick x={480} y={F_FROOM} s={1.15} look={WIFE} hairD={HAIR_LONG} eye="wide" brow={1} armF={[[30, -320], [60, -380]]} />
      {(() => {
        // cradled at the chest, then lifted overhead; the baby swings out in front of his face, never across it
        const out = 80 * Math.sin(Math.PI * lift);
        const hF: Pt = [lerp(CRADLE2.armF[1][0], 100, lift) + out, lerp(CRADLE2.armF[1][1], HOLD_UP.armF[1][1], lift)];
        const hB: Pt = [lerp(CRADLE2.armB[1][0], 76, lift) + out, lerp(CRADLE2.armB[1][1], HOLD_UP.armB[1][1], lift)];
        const aF = armTo(hF, 0.7), aB = armTo(hB, 0.7);
        const bx = hF[0] + lerp(-34, -4, lift), by = hF[1] + lerp(-20, -40, lift), br = lerp(27, -4, lift);
        const baby = <Newborn x={bx} y={by} s={0.52} r={br} f={f} />;
        return <Stick x={640} y={F_FROOM} s={1.2} look={GP_FATHER} eye="wide" brow={1} scar={1} armF={aF} armB={aB} holdM={lift < 0.35 ? baby : undefined} holdF={lift >= 0.35 ? baby : undefined} />;
      })()}
      <Water f={f} y={wy} c="#3a4a58" c2="#26323c" o={0.86} />
      <path d={`M0,${wy} q40,-10 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0`} transform={`translate(${-(f * 3) % 160} 0)`} stroke="#8fa3b3" strokeWidth={5} fill="none" opacity={0.7} />
    </g>
  );
};
const FloodB: React.FC = () => {
  const { f } = useClip();
  const s = 1.15, G = ROOF_Y + 109 * s - 6;
  const bolt = (f % 50 > 30 && f % 50 < 33) ? 0.5 : 0;
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetFloodRoof f={f} id="fo1" /></Plate>
      <Stick x={640} y={G} s={s} flip look={WIFE} hairD={HAIR_LONG} legs="sit" lean={8} tilt={10} eye="shut" brow={1} {...CRADLE2} holdM={cradled(f)} />
      <Stick x={400} y={G} s={s * 1.05} look={GP_FATHER} legs="sit" lean={10} tilt={6} eye="open" brow={1} scar={1} armF={reach(400, G, s * 1.05, false, 10, [636, G - 262 * s], 0.5, 105)} armB={[[20, -300], [50, -240]]} />
      <Flash o={bolt} c="#dfe8ff" />
    </g>
  );
};
const FloodC: React.FC = () => {
  const { f } = useClip();
  const wipe = Math.sin(f * 0.35) * 8 * win(f, 20, 30);
  return (
    <g>
      <Defs /><Plate dark={0.02}><SetMudDawn f={f} id="md1" /></Plate>
      <Stick x={500} y={F_MUD + 80} s={1.25} look={{ ...GP_FATHER, bottom: "#b8ada0", shoe: "#7a6a5a" }} legsCustom={KNEEL} lean={16} tilt={18} eye="down" brow={1} tear={clamp01((f - 24) / 36)} scar={1}
        armF={[[50, -300], [100 + wipe, -330]]} armB={[[40, -306], [96 + wipe, -318]]} holdF={<FamilyPhoto x={112 + wipe} y={-330} s={0.5} r={-8} wet={1 - 0.3 * win(f, 20, 50)} />} />
    </g>
  );
};

/* ================= 5 · montage (one beat each) ================= */
const M1Car: React.FC = () => { const { f } = useClip(); return <g><Defs /><Plate dark={0.1}><SetRunStreet f={f} id="m1" look="rain" /></Plate><SleepCar x={540} y={F_STR + 40} s={1.4} f={f} /></g>; };
const M2Queue: React.FC = () => {
  const { f } = useClip();
  return (
    <g>
      <Defs /><Plate dark={0.06}><SetRunStreet f={f} id="m2" look="snow" /></Plate>
      <JobsSign x={850} y={1240} s={0.8} />
      {[0, 1, 2].map((i) => <Stick key={i} x={780 - i * 150} y={F_STR + 60} s={1.0} look={WORKERS[i]} cap={i !== 1} dim={0.9} eye="down" lean={4} />)}
      <Stick x={300} y={F_STR + 60} s={1.05} look={GP_FATHER} wrap eye="down" brow={0.6} lean={6} tilt={-4 + 2 * Math.sin(f * 0.2)} armF={[[20, -300], [30, -226]]} />
    </g>
  );
};
const M3Bricks: React.FC = () => {
  const { f } = useClip();
  const lay = win(f, 4, 16);
  return (
    <g>
      <Defs /><Plate dark={0.02}><SetHouseBuild f={f} id="m3" rows={3} /></Plate>
      <Stick x={330} y={1640} s={1.1} look={GP_FATHER} legsCustom={KNEEL} lean={8} tilt={14} eye="down" scar={1} armF={[[60, -300], [lerp(120, 140, lay), lerp(-260, -230, lay)]]} holdF={<Brick x={lerp(130, 150, lay)} y={lerp(-240, -210, lay)} s={0.9} />}
        armB={[[50, -300], [100, -220]]} holdB={<Trowel x={100} y={-220} s={0.8} r={20} mortar />} />
    </g>
  );
};
const M4Shift: React.FC = () => {
  const { f } = useClip();
  const w = walk(f * 0.18, 0.7);
  return <g><Defs /><Plate dark={0.1}><SetFactoryStreet f={f} id="m4" mode="closed" /></Plate>
    <Stick x={520 + f * 4} y={F_FAC5 + 40} s={1.05} look={GP_FATHER} cap legsCustom={w.legs} armF={w.armF} armB={w.armB} lean={8} eye="down" brow={0.6} /></g>;
};
const M5Church: React.FC = () => {
  const { f } = useClip();
  const w = walk(f * 0.12, 0.35);
  return (
    <g>
      <Defs /><Plate dark={0.02}><SetChurch f={f} id="m5" /></Plate>
      <Stick x={420 + f * 1.5} y={F_CHURCH + 60} s={1.1} look={GP_FATHER} legsCustom={w.legs} eye="soft" brow={1} tear={0.4} armF={[[40, -300], [80, -270]]} armB={w.armB} />
      <Stick x={560 + f * 1.5} y={F_CHURCH + 60} s={1.05} look={DAUGHTER} hairD={HAIR_LONG} veil skirt="#d8dcdf" legsCustom={w.legs} eye="soft" armF={[[40, -300], [26, -226]]} holdF={<Bouquet x={28} y={-220} s={0.7} />} />
    </g>
  );
};
/** Wife lying in the hospital bed: head on the pillow (left). */
const InBed: React.FC<{ look: any; eye?: any }> = ({ look, eye = "shut" }) => (
  <g>
    <g transform={`translate(790 ${BED_TOP - 24}) rotate(-90)`}><Stick x={0} y={0} s={1.0} look={look} hairD={HAIR_LONG} eye={eye} armF={[[10, -300], [20, -226]]} /></g>
    <path d={`M420,${BED_TOP - 46} Q600,${BED_TOP - 70} 820,${BED_TOP - 40} L820,${BED_TOP + 10} L420,${BED_TOP + 10} Z`} fill="#dfe4e8" stroke={INKC} strokeWidth={5} />
  </g>
);
const HCHAIR = 150;                                  // visitor chair seat height (real scale for these figures)
const HSEAT = seat(HCHAIR / 1.15);
const M6Hospital: React.FC = () => {
  const { f } = useClip();
  const s = 1.15, G = F_HROOM + 20;
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetHospitalRoom f={f} id="m6" chair={false} /></Plate>
      <g transform={`translate(985 ${F_HROOM + 20})`}>{[-74, 56].map((k) => <rect key={k} x={k} y={-HCHAIR} width={12} height={HCHAIR} fill="#2a2f34" />)}<rect x={56} y={-HCHAIR - 190} width={20} height={200} rx={8} fill="#7a8a94" stroke={INKC} strokeWidth={5} /></g>
      <InBed look={WIFE_OLD} />
      <Stick x={960} y={G} s={s} flip look={{ ...GP_OLD, top: "#d4d8dc" }} legsCustom={HSEAT} lean={6} tilt={16} eye="down" brow={1} scar={1}
        armF={reach(960, G, s, true, 6, [800, BED_TOP - 34], 0.6, HSEAT.off)} armB={[[20, -300], [60, -250]]} />
      <g transform={`translate(985 ${F_HROOM + 20})`}><rect x={-84} y={-HCHAIR - 16} width={170} height={22} rx={8} fill="#7a8a94" stroke={INKC} strokeWidth={5} /></g>
    </g>
  );
};
const M7Grave: React.FC = () => {
  const { f } = useClip();
  return <g><Defs /><Plate dark={0.04}><SetCemetery f={f} id="m7" /></Plate>
    <Stick x={820} y={F_CEM + 80} s={1.1} flip look={GRAVE_LOOK} eye="down" brow={1} lean={8} armF={[[30, -300], [20, -340]]} holdF={<Umbrella x={20} y={-340} s={0.55} />} /></g>;
};
const M8Newborn: React.FC = () => {
  const { f } = useClip();
  return <g><Defs /><Plate dark={0.02}><SetHospitalRoom f={f} id="m8" day /></Plate>
    <Stick x={560} y={F_HROOM + 60} s={1.15} look={{ ...GP_OLD, hair: "#b8bdc2" }} eye="soft" lean={4} tilt={14} scar={1} {...CRADLE2} holdM={cradled(f, "hospital")} /></g>;
};
const M9Now: React.FC = () => {
  const { f } = useClip();
  return <g><Defs /><Living f={f + 150} id="m9" /><Grandpa0 f={f} eye="down" brow={1} tilt={6} />
    <Stick x={TEEN_X} y={G_LIV} s={1.42} flip look={TEEN} hood legsCustom={SITFLOOR} lean={6} eye="down" brow={1} tear={0.6} armF={[[50, -300], [92, -248]]} armB={[[40, -304], [80, -254]]} holdF={<Phone x={96} y={-262} s={0.5} r={-20} />} /></g>;
};

/* ================= 6 · reply ================= */
const RX = 430, TX2 = 880;   // where Grandpa sits down, facing the teen
const ReplyA: React.FC = () => {
  const { f } = useClip();
  const down = win(f, 4, 40), take = win(f, 44, 60);
  const s = 1.42, lean = lerp(16, 8, down) + 10 * take;
  const legs = lerpLegs(STAND, SITFLOOR, down);
  const teenHand: Pt = toW(TX2, G_LIV, s, true, 6, [lerp(92, 150, take), lerp(-248, -326, take)], SITFLOOR.off);
  const knee: Arm = [[50, -300], [100, -250]];
  return (
    <g>
      <Defs /><Living f={f + 160} id="ra" />
      <Stick x={TX2} y={G_LIV} s={s} flip look={TEEN} hood legsCustom={SITFLOOR} lean={6} eye="down" brow={1} tear={0.7} armF={[[50, -300], [lerp(92, 150, take), lerp(-248, -326, take)]]} armB={[[40, -304], [80, -254]]} />
      <Stick x={RX - 40 * (1 - down)} y={G_LIV} s={s} look={GP_OLD} cardigan glasses legsCustom={legs} lean={lean} eye="soft" brow={0.4}
        armF={la(la([[30, -300], [60, -250]], knee, down), reach(RX, G_LIV, s, false, lean, teenHand, 0.6, SITFLOOR.off), take)} armB={[[20, -300], [lerp(10, 90, down), lerp(-226, -240, down)]]} />
    </g>
  );
};
const ReplyB: React.FC = () => {
  const { f } = useClip();
  return (
    <g>
      <rect width={W} height={H} fill="#2a2622" />
      <rect width={W} height={H} fill="#d8c08a" opacity={0.06} />
      <ScarHands x={690} y={980} s={1.6} sleeve={win(f, 10, 34)} f={f} />
    </g>
  );
};
const ReplyC: React.FC = () => {
  const { f } = useClip();
  const up = win(f, 4, 14), lean = win(f, 62, 86), s = 1.42;
  const tx = lerp(TX2, TX2 - 70, lean);
  const m = mouthW(RX, G_LIV, s, 8, false, SITFLOOR.off);
  return (
    <g>
      <Defs /><Living f={f + 220} id="rc" />
      <Stick x={RX} y={G_LIV} s={s} look={GP_OLD} cardigan glasses legsCustom={SITFLOOR} lean={18} eye={f > 30 && f < 70 ? "soft" : "shut"} brow={0.3}
        armF={reach(RX, G_LIV, s, false, 18, toW(tx, G_LIV, s, true, lerp(6, 22, lean), [150, -326], SITFLOOR.off), 0.6, SITFLOOR.off)} scar={1} />
      <Stick x={tx} y={G_LIV} s={s} flip look={TEEN} hood legsCustom={SITFLOOR} lean={lerp(6, 22, lean)} tilt={lerp(-10 * up, 16, lean)} eye={lean > 0.5 ? "shut" : up > 0.5 ? "wide" : "down"} brow={1}
        armF={[[60, -310], [150, -326]]} armB={[[40, -304], [80, -254]]} />
      <g opacity={win(f, 16, 26)}><Bubble x={200} y={760} w={640} lines={["MAYBE I WOULDN'T.", "TELL ME ANYWAY.", "I'VE GOT TIME."]} tail={[m[0] + 10, m[1] - 40]} fs={52} /></g>
    </g>
  );
};

/* ================= shot list (PLACEHOLDER seconds) ================= */
type Key = [number, number, number, number];   // [author frame, cam x, cam y, zoom]
type Shot = { el: React.FC; t0: number; t1: number; cam: Key[]; year: string; label: string; tr?: "cut" | "flash" };
export const DAY05: Shot[] = [
  { el: Hook, t0: 0, t1: 5, cam: [[0, 540, 1100, 1.0], [100, 560, 1120, 1.08], [126, 330, 940, 1.9], [150, 330, 940, 2.0]], year: "", label: "HOOK" },
  { el: RiverA, t0: 5, t1: 9, cam: [[0, 460, 1180, 1.25], [120, 560, 1180, 1.3]], year: "1956", label: "river · she slips", tr: "flash" },
  { el: RiverB, t0: 9, t1: 11, cam: [[0, 540, 1480, 1.25], [60, 560, 1480, 1.32]], year: "1956", label: "the far bank · the hug" },
  { el: FireA, t0: 11, t1: 14.2, cam: [[0, 560, 1200, 1.1], [60, 600, 1200, 1.12], [96, 760, 1260, 1.25]], year: "1971", label: "the fire · he runs back in" },
  { el: FireB, t0: 14.2, t1: 15.7, cam: [[0, 740, 1260, 1.25], [45, 680, 1260, 1.2]], year: "1971", label: "out with his friend" },
  { el: FireC, t0: 15.7, t1: 17, cam: [[0, 540, 1280, 1.5], [39, 520, 1240, 1.7]], year: "1971", label: "the burn" },
  { el: FloodA, t0: 17, t1: 19.5, cam: [[0, 560, 1160, 1.15], [75, 570, 1120, 1.22]], year: "1979", label: "flood · the baby held high" },
  { el: FloodB, t0: 19.5, t1: 22, cam: [[0, 540, 1300, 1.2], [75, 520, 1280, 1.3]], year: "1979", label: "on the roof · rain" },
  { el: FloodC, t0: 22, t1: 24, cam: [[0, 540, 1240, 1.2], [60, 560, 1240, 1.4]], year: "1979", label: "dawn · the soaked photo" },
  { el: M1Car, t0: 24, t1: 24.78, cam: [[0, 540, 1400, 1.25], [24, 540, 1400, 1.3]], year: "1979", label: "asleep in the car" },
  { el: M2Queue, t0: 24.78, t1: 25.56, cam: [[0, 560, 1360, 1.15], [24, 560, 1360, 1.2]], year: "1980", label: "work queue · bandage" },
  { el: M3Bricks, t0: 25.56, t1: 26.33, cam: [[0, 420, 1360, 1.35], [24, 420, 1360, 1.42]], year: "1983", label: "the first bricks" },
  { el: M4Shift, t0: 26.33, t1: 27.11, cam: [[0, 620, 1300, 1.2], [24, 640, 1300, 1.25]], year: "1988", label: "second shift" },
  { el: M5Church, t0: 27.11, t1: 27.89, cam: [[0, 520, 1340, 1.25], [24, 540, 1340, 1.3]], year: "1995", label: "the aisle" },
  { el: M6Hospital, t0: 27.89, t1: 28.67, cam: [[0, 640, 1260, 1.2], [24, 640, 1260, 1.26]], year: "2008", label: "holding her hand" },
  { el: M7Grave, t0: 28.67, t1: 29.44, cam: [[0, 640, 1320, 1.2], [24, 640, 1320, 1.26]], year: "2009", label: "alone · the grave" },
  { el: M8Newborn, t0: 29.44, t1: 30.22, cam: [[0, 580, 1240, 1.3], [24, 580, 1220, 1.38]], year: "2010", label: "the newborn (the teen)" },
  { el: M9Now, t0: 30.22, t1: 31, cam: [[0, 540, 1120, 1.0], [24, 540, 1120, 1.04]], year: "2026", label: "back to now" },
  { el: ReplyA, t0: 31, t1: 33.2, cam: [[0, 640, 1260, 1.2], [66, 660, 1300, 1.32]], year: "2026", label: "sits · takes his hand" },
  { el: ReplyB, t0: 33.2, t1: 35, cam: [[0, 540, 960, 1.0], [54, 540, 960, 1.06]], year: "", label: "the scar" },
  { el: ReplyC, t0: 35, t1: 38, cam: [[0, 600, 1220, 1.18], [90, 620, 1240, 1.26]], year: "2026", label: "I'VE GOT TIME" },
];
export const D5_TOTAL = secF(38);
export const D5_FRAMES = Math.round(D5_TOTAL * (OUT_FPS / 30));
const startF = (S: Shot) => secF(S.t0);
export const d5Dur = (i: number) => secF(DAY05[i].t1) - startF(DAY05[i]);
const camAt = (i: number, f: number): [number, number, number] => {
  const K = DAY05[i].cam;
  let k = 0;
  while (k < K.length - 1 && f > K[k + 1][0]) k++;
  const A = K[k], B = K[Math.min(k + 1, K.length - 1)];
  const t = B[0] === A[0] ? 1 : camEase(clamp01((f - A[0]) / (B[0] - A[0])));
  const fast = DAY05[i].t1 - DAY05[i].t0 < 1;
  const punch = i > 0 ? 1 + (fast ? 0.06 : 0.03) * (1 - win(f, 0, 7)) : 1;
  const z = lerp(A[3], B[3], t) * punch;
  const hw = W / (2 * z), hh = H / (2 * z);
  const x = Math.min(W - hw, Math.max(hw, lerp(A[1], B[1], t)));
  const y = Math.min(H - hh, Math.max(hh, lerp(A[2], B[2], t)));
  return [x, y, z];
};
const camT = (i: number, f: number) => { const [x, y, z] = camAt(i, f); return `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-x} ${-y})`; };
const Overlay: React.FC<{ i: number; f: number }> = ({ i, f }) => {
  const S = DAY05[i];
  if (i === 0) return <EasyCaption big o={win(f, 118, 128)} />;
  const pop = 1 + 0.08 * (1 - win(f, 0, 6));
  return <g transform={`translate(540 272) scale(${pop}) translate(-540 -272)`}><EasyCaption year={S.year || undefined} /></g>;
};
const Framed: React.FC<{ i: number; f: number; still?: boolean }> = ({ i, f, still = false }) => {
  const S = DAY05[i];
  return (
    <ClipCtx.Provider value={{ f, d: d5Dur(i), still }}>
      <LifeCtx.Provider value={{ on: true, f }}>
        <g transform={camT(i, f)}><S.el /></g><Overlay i={i} f={f} />
      </LifeCtx.Provider>
    </ClipCtx.Provider>
  );
};
export type Day05VideoProps = { audio?: string };
export const Day05Video: React.FC<Day05VideoProps> = ({ audio }) => {
  const frame = authorF(useCurrentFrame());
  let i = 0;
  while (i < DAY05.length - 1 && frame >= secF(DAY05[i].t1)) i++;
  const f = frame - startF(DAY05[i]), S = DAY05[i];
  const fade = win(frame, D5_TOTAL - 24, D5_TOTAL - 1);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
        <Framed i={i} f={f} />
        {S.tr === "flash" && <rect width={W} height={H} fill="#fff" opacity={1 - win(f, 0, 14)} />}
        {i === 0 && <rect width={W} height={H} fill="#fff" opacity={win(f, 140, 150)} />}
        <rect width={W} height={H} fill="#000" opacity={fade} />
      </svg>
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
export type Day05ShotProps = { shot: number; frame?: number };
export const Day05Shot: React.FC<Day05ShotProps> = ({ shot, frame }) => {
  const i = Math.max(0, Math.min(DAY05.length - 1, shot - 1));
  const f = frame ?? Math.round(d5Dur(i) * 0.6);
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><Framed i={i} f={f} still /></svg></AbsoluteFill>;
};
export const D5BW = 2370, D5BH = 1980;
const BOARD_F = [80, 96, 40, 50, 36, 30, 60, 50, 46, 16, 16, 16, 16, 16, 16, 16, 16, 16, 50, 40, 46];
export const Day05Board: React.FC = () => {
  const cw = 300, ch = 533, g = 40;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D5BW} ${D5BH}`} width="100%" height="100%">
        <text x={g} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 5 · SCARS · {DAY05.length} shots · stills as framed in the video (timing is a placeholder until the song cues)</text>
        {DAY05.map((S, i) => {
          const x = g + (i % 7) * (cw + 30), y = 80 + Math.floor(i / 7) * (ch + 80);
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><Framed i={i} f={BOARD_F[i]} still /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke="#444" strokeWidth={2} />
              <text x={x} y={y + ch + 30} fontFamily={BOLD} fontWeight={800} fontSize={18} fill="#ccc">{i + 1} · {S.t0.toFixed(1)}s · {S.label}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
export const _d5s = { FIRE, GRAVE_X, SOFA_X, REST_F, REST_B, F_CEM };
