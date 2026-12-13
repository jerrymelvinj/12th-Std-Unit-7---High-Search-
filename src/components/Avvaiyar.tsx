import React from "react";
import { Easing } from "remotion";
import { lerp, progress } from "../utils";

const SKIN = "#8A5A3C";
const SKIN_SHADE = "#6E432A";
const SAREE = "#F4EFE3";
const SAREE_SHADE = "#D9D0BD";
const ZARI = "#D9A441";

/**
 * Avvaiyar – the elderly Sangam poetess in a white saree with sacred ash on her forehead.
 * `p` (0..1) drives the action: tie the instruments into a cloth bundle (கலப்பை),
 * lift it, sling it over the shoulder and stand tall with quiet pride.
 */
export const Avvaiyar: React.FC<{ x: number; y: number; scale?: number; p: number; t: number }> = ({
  x,
  y,
  scale = 1,
  p,
  t,
}) => {
  const tie = progress(p, 0.05, 0.38, Easing.inOut(Easing.quad)); // cloth folds up
  const lift = progress(p, 0.4, 0.62, Easing.inOut(Easing.cubic)); // bundle to shoulder
  const proud = progress(p, 0.62, 0.8, Easing.out(Easing.cubic)); // stands tall

  // torso leans while tying, straightens after
  const lean = lerp(10, 0, lift) * (tie > 0 || lift > 0 ? 1 : 0.4) - proud * 2;
  const breathe = Math.sin(t * 1.6) * 2;
  const chest = proud * 6;

  // bundle position (relative to feet)
  const groundPos = { x: 150, y: -20 };
  const shoulderPos = { x: 108, y: -262 };
  const arc = Math.sin(lift * Math.PI) * 60;
  const bx = lerp(groundPos.x, shoulderPos.x, lift) + arc * 0.6;
  const by = lerp(groundPos.y, shoulderPos.y, lift) - arc;

  // bundle shape: flat cloth -> rounded sack
  const rx = lerp(120, 64, tie);
  const ry = lerp(14, 56, tie);

  // hand target
  const handTie = { x: 140 + Math.sin(t * 9) * 6 * (tie > 0 && tie < 1 ? 1 : 0), y: -40 - ry };
  const handLift = { x: bx - 6, y: by - ry - 6 };
  const hand = lift > 0 ? handLift : handTie;
  const shoulder = { x: 46, y: -300 - chest };

  // elbow: bend outwards
  const mx = (shoulder.x + hand.x) / 2 + 40;
  const my = (shoulder.y + hand.y) / 2 + 10;

  const instrumentsVisible = 1 - progress(tie, 0.4, 0.85);
  const strap = progress(lift, 0.5, 1);
  const wind = Math.sin(t * 2.2) * 8 + Math.sin(t * 3.7) * 4;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* ground shadow */}
      <ellipse cx={20} cy={0} rx={150} ry={16} fill="#000" opacity={0.35} />

      {/* --- Bundle on ground (behind body while lifting) --- */}
      <g>
        {/* spread cloth & instruments, visible while tying */}
        <g opacity={instrumentsVisible} transform={`translate(${groundPos.x} ${groundPos.y - 6})`}>
          {/* small yazh */}
          <path d="M-60 -6 C-70 -60 -30 -90 -40 -120 C-44 -134 -30 -142 -22 -134" stroke="#7A3D18" strokeWidth={9} fill="none" strokeLinecap="round" />
          <ellipse cx={-48} cy={-14} rx={26} ry={14} fill="#8B4A1E" />
          {/* thudi / parai drum */}
          <ellipse cx={30} cy={-26} rx={34} ry={30} fill="#A0612C" />
          <ellipse cx={30} cy={-26} rx={26} ry={22} fill="#E9D3A4" />
          <path d="M6 -46 L54 -6 M6 -6 L54 -46" stroke="#5A2E10" strokeWidth={2} />
          {/* cymbals (thalam) */}
          <ellipse cx={90} cy={-10} rx={14} ry={6} fill="#E7B84F" />
          <ellipse cx={96} cy={-18} rx={14} ry={6} fill="#F6D27A" />
        </g>
      </g>

      {/* --- Body --- */}
      <g transform={`rotate(${lean} 0 -150)`}>
        {/* staff (walking stick) held in left hand */}
        <line x1={-110} y1={2} x2={-92} y2={-360} stroke="#6A4320" strokeWidth={10} strokeLinecap="round" />
        <circle cx={-92} cy={-362} r={8} fill="#8A5A2E" />

        {/* saree skirt */}
        <path
          d={`M-62 -170 Q-96 -60 -104 0 L104 0 Q92 -60 64 -170 Z`}
          fill={SAREE}
        />
        <path d="M-104 0 L104 0 L102 -14 L-102 -14 Z" fill={ZARI} />
        {/* pleats */}
        {[-30, -10, 10, 30].map((px, i) => (
          <path key={i} d={`M${px * 0.6} -160 Q${px} -80 ${px * 1.3} -14`} stroke={SAREE_SHADE} strokeWidth={3} fill="none" />
        ))}
        {/* feet */}
        <ellipse cx={-30} cy={2} rx={18} ry={7} fill={SKIN_SHADE} />
        <ellipse cx={30} cy={2} rx={18} ry={7} fill={SKIN_SHADE} />

        {/* torso / blouse */}
        <path d={`M-58 ${-300 - chest} Q-70 -230 -62 -170 L64 -170 Q72 -230 58 ${-300 - chest} Q0 ${-318 - chest} -58 ${-300 - chest} Z`} fill={SAREE} />
        {/* pallu draped over left shoulder, fluttering */}
        <path
          d={`M-58 ${-300 - chest} Q20 -240 64 -170 L50 -150 Q0 -220 -70 ${-270 - chest} Z`}
          fill={SAREE_SHADE}
        />
        <path
          d={`M-58 ${-302 - chest} Q-90 -240 ${-110 + wind} -150 L${-84 + wind} -146 Q-70 -230 -40 ${-296 - chest} Z`}
          fill={SAREE}
          opacity={0.95}
        />
        <path d={`M${-110 + wind} -150 L${-84 + wind} -146`} stroke={ZARI} strokeWidth={6} />
        <path d={`M-58 ${-300 - chest} Q20 -240 64 -170`} stroke={ZARI} strokeWidth={5} fill="none" />

        {/* left arm to staff */}
        <path d={`M-52 ${-292 - chest} Q-90 -250 -96 -200`} stroke={SKIN} strokeWidth={20} strokeLinecap="round" fill="none" />
        <circle cx={-96} cy={-198} r={13} fill={SKIN} />

        {/* neck & head */}
        <rect x={-12} y={-340 - chest + breathe * 0.3} width={24} height={34} fill={SKIN_SHADE} />
        <g transform={`translate(0 ${-372 - chest + breathe * 0.3}) rotate(${-proud * 4})`}>
          {/* hair bun */}
          <circle cx={-26} cy={-22} r={22} fill="#E9E6E0" />
          <ellipse cx={0} cy={0} rx={38} ry={44} fill={SKIN} />
          {/* grey hair parted */}
          <path d="M-38 -6 Q-38 -46 0 -46 Q38 -46 38 -6 Q30 -30 0 -32 Q-30 -30 -38 -6 Z" fill="#DCD8D0" />
          {/* sacred ash (vibhuti) & kumkum */}
          {[-20, -14, -8].map((yy, i) => (
            <line key={i} x1={-16} x2={16} y1={yy} y2={yy} stroke="#FFFFFF" strokeWidth={2.6} strokeLinecap="round" />
          ))}
          <circle cx={0} cy={-13} r={3.4} fill="#C0182A" />
          {/* calm eyes */}
          <path d="M-20 4 Q-13 9 -6 4" stroke="#2A140A" strokeWidth={2.6} fill="none" strokeLinecap="round" />
          <path d="M6 4 Q13 9 20 4" stroke="#2A140A" strokeWidth={2.6} fill="none" strokeLinecap="round" />
          {/* wrinkles */}
          <path d="M-26 10 Q-22 14 -18 12 M26 10 Q22 14 18 12" stroke={SKIN_SHADE} strokeWidth={1.4} fill="none" />
          {/* gentle proud smile */}
          <path d={`M-10 24 Q0 ${28 + proud * 4} 10 24`} stroke="#4A2010" strokeWidth={2.6} fill="none" strokeLinecap="round" />
          {/* ear rings */}
          <circle cx={-37} cy={12} r={4} fill={ZARI} />
          <circle cx={37} cy={12} r={4} fill={ZARI} />
        </g>

        {/* bundle when lifted: strap over shoulder */}
        <path
          d={`M${shoulder.x - 60} ${shoulder.y - 6} Q${shoulder.x} ${shoulder.y - 20} ${bx} ${by - ry * 0.6}`}
          stroke="#8B2E1A"
          strokeWidth={8}
          fill="none"
          opacity={strap}
        />
      </g>

      {/* the cloth bundle itself (kalappai) */}
      <g transform={`translate(${bx} ${by})`}>
        <path
          d={`M${-rx} 0 Q${-rx} ${-ry * 1.6} 0 ${-ry * 1.9} Q${rx} ${-ry * 1.6} ${rx} 0 Q0 ${ry * 0.5} ${-rx} 0 Z`}
          fill="#B3352A"
        />
        <path d={`M${-rx * 0.85} ${-ry * 0.3} Q0 ${-ry * 0.1} ${rx * 0.85} ${-ry * 0.3}`} stroke="#F2C35B" strokeWidth={4} fill="none" strokeDasharray="3 8" />
        {/* knot ears */}
        <g opacity={tie}>
          <path d={`M-4 ${-ry * 1.85} q -30 -26 -18 -40 q 16 8 18 34 Z`} fill="#962A20" />
          <path d={`M4 ${-ry * 1.85} q 30 -26 18 -40 q -16 8 -18 34 Z`} fill="#962A20" />
          <circle cx={0} cy={-ry * 1.88} r={7} fill="#7C2018" />
        </g>
        {/* yazh neck peeking out once tied */}
        <path
          d={`M10 ${-ry * 1.7} C 14 ${-ry * 1.7 - 40} 40 ${-ry * 1.7 - 50} 34 ${-ry * 1.7 - 76}`}
          stroke="#7A3D18"
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
          opacity={progress(tie, 0.7, 1)}
        />
      </g>

      {/* right arm (drawn last so it overlaps the bundle) */}
      <g transform={`rotate(${lean} 0 -150)`}>
        <path
          d={`M${shoulder.x} ${shoulder.y} Q${mx} ${my} ${hand.x} ${hand.y}`}
          stroke={SKIN}
          strokeWidth={20}
          strokeLinecap="round"
          fill="none"
        />
        <path d={`M${shoulder.x} ${shoulder.y} Q${shoulder.x + 16} ${shoulder.y + 20} ${shoulder.x + 14} ${shoulder.y + 46}`} stroke={SAREE} strokeWidth={26} strokeLinecap="round" fill="none" />
        <circle cx={hand.x} cy={hand.y} r={13} fill={SKIN} />
        <circle cx={hand.x - 4} cy={hand.y + 12} r={4} fill={ZARI} opacity={0.9} />
      </g>
    </g>
  );
};
