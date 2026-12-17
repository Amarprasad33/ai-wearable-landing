"use client";

import { SVGProps, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/*
 * Two more illustrations in the same visual language as
 * Features-illustrations.tsx: muted device greys (#2B2D2E / #343739 /
 * #44484B), dark-blue nodes (#0C2845 / #1368C0), the #0881FD dashed ring
 * with the same blue drop-shadow filter, and motion-driven loops.
 */

const CORE_LOGO =
  "M20.9733 12.6533L26.6667 9.09329L16.7067 2.86663C16.28 2.59996 15.72 2.59996 15.2933 2.86663L5.33333 9.09329L11.0267 12.6533C12.1067 11.0533 13.9333 9.99996 16 9.99996C18.0667 9.99996 19.8933 11.0533 20.9733 12.6533ZM22 16C22 18.8533 20 21.2266 17.3333 21.84V28.7466L27.3733 22.4666C27.76 22.2266 28 21.8 28 21.3333V11.4L21.92 15.2C21.96 15.4666 22 15.72 22 16ZM10 16C10 15.7333 10.04 15.4666 10.08 15.2L4 11.4V21.3333C4 21.7866 4.24 22.2266 4.62667 22.4666L14.6667 28.7466V21.84C12 21.2266 10 18.8533 10 16Z";

/** Same glow as filter0_d in CoreTracking, parameterised by id and bounds. */
function BlueGlow({
  id,
  x,
  y,
  width,
  height,
}: {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  return (
    <filter
      id={id}
      x={x}
      y={y}
      width={width}
      height={height}
      filterUnits="userSpaceOnUse"
      colorInterpolationFilters="sRGB"
    >
      <feFlood floodOpacity="0" result="BackgroundImageFix" />
      <feColorMatrix
        in="SourceAlpha"
        type="matrix"
        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        result="hardAlpha"
      />
      <feMorphology radius="1" operator="dilate" in="SourceAlpha" result="glow" />
      <feOffset />
      <feGaussianBlur stdDeviation="4" />
      <feComposite in2="hardAlpha" operator="out" />
      <feColorMatrix
        type="matrix"
        values="0 0 0 0 0.420118 0 0 0 0 0.746746 0 0 0 0 0.964497 0 0 0 0.49 0"
      />
      <feBlend mode="normal" in2="BackgroundImageFix" result="glow" />
      <feBlend mode="normal" in="SourceGraphic" in2="glow" result="shape" />
    </filter>
  );
}

/** Device skeleton, identical to the three devices in CoreTracking. */
function Device({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="38" height="48.2" rx="5.07" fill="#2B2D2E" />
      <rect x={x + 3.8} y={y + 3.8} width="30.4" height="29.13" rx="2.53" fill="#343739" />
      <rect x={x + 3.8} y={y + 37.37} width="22.8" height="1.9" rx="0.95" fill="#44484B" />
      <rect x={x + 3.8} y={y + 41.8} width="16.47" height="1.9" rx="0.95" fill="#44484B" />
    </g>
  );
}

const NOTIFICATION_ICONS = [
  // mail
  <g key="mail">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </g>,
  // chat
  <path key="chat" d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z" />,
  // calendar
  <g key="cal">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </g>,
];

// Lane top, bar widths, and how far the card travels before it dissolves
// against the shield arc (closer to the arc's middle = shorter trip).
const LANES = [
  { top: 46, w1: 86, w2: 58, reach: 92 },
  { top: 108, w1: 74, w2: 92, reach: 66 },
  { top: 170, w1: 96, w2: 50, reach: 92 },
];

const CYCLE = 6; // seconds per notification loop
const STAGGER = 2; // seconds between notifications
const DISSOLVE_AT = 0.62; // fraction of the loop where a card is fully gone

export const CoreShield = (props: SVGProps<SVGSVGElement>) => {
  const reduce = useReducedMotion();
  const [held, setHeld] = useState(12);

  // Count up each time a notification dissolves into the shield.
  useEffect(() => {
    if (reduce) return;
    let interval: number | undefined;
    const first = window.setTimeout(() => {
      setHeld((h) => (h >= 19 ? 12 : h + 1));
      interval = window.setInterval(
        () => setHeld((h) => (h >= 19 ? 12 : h + 1)),
        STAGGER * 1000,
      );
    }, CYCLE * DISSOLVE_AT * 1000);
    return () => {
      window.clearTimeout(first);
      if (interval) window.clearInterval(interval);
    };
  }, [reduce]);

  return (
    <svg
      viewBox="0 0 460 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <BlueGlow id="shield_glow_ring" x={302} y={82} width={96} height={96} />
        <BlueGlow id="shield_glow_arc" x={256} y={40} width={60} height={180} />
        <clipPath id="shield_counter_clip">
          <rect x="356" y="186" width="36" height="26" />
        </clipPath>
      </defs>

      {/* Protected side: node wired to two devices, like CoreTracking */}
      <path d="M387 118H400V82H414" stroke="#393E43" />
      <path d="M387 142H400V178H414" stroke="#393E43" />
      <Device x={414} y={58} />
      <Device x={414} y={154} />

      {/* Shield arcs */}
      <path
        d="M290.35 44.81A104 104 0 0 0 290.35 215.19"
        stroke="#263B4C"
        strokeWidth="3"
      />
      <motion.path
        d="M301.82 61.19A84 84 0 0 0 301.82 198.81"
        stroke="#0881FD"
        strokeWidth="1.5"
        filter="url(#shield_glow_arc)"
        initial={{ opacity: 0.75 }}
        animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Incoming notifications */}
      {LANES.map((lane, i) => (
        <motion.g
          key={lane.top}
          initial={reduce ? false : { opacity: 0, x: -24 }}
          animate={
            reduce
              ? undefined
              : {
                  x: [-24, 0, lane.reach * 0.67, lane.reach, lane.reach],
                  opacity: [0, 1, 1, 0, 0],
                  filter: [
                    "blur(0px)",
                    "blur(0px)",
                    "blur(0px)",
                    "blur(3px)",
                    "blur(3px)",
                  ],
                }
          }
          transition={{
            duration: CYCLE,
            times: [0, 0.1, 0.5, DISSOLVE_AT, 1],
            ease: "easeInOut",
            repeat: Infinity,
            delay: i * STAGGER,
          }}
        >
          <rect
            x="8.5"
            y={lane.top + 0.5}
            width="183"
            height="43"
            rx="7.5"
            fill="#161D25"
            stroke="#172432"
          />
          <circle
            cx="31"
            cy={lane.top + 22}
            r="13.59"
            fill="#0C2845"
            stroke="#1368C0"
            strokeWidth="0.82"
          />
          <svg
            x="23"
            y={lane.top + 14}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F5F5F5"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {NOTIFICATION_ICONS[i]}
          </svg>
          <rect x="54" y={lane.top + 14} width={lane.w1} height="5" rx="2.5" fill="#44484B" />
          <rect x="54" y={lane.top + 25} width={lane.w2} height="4" rx="2" fill="#2B2D2E" />
          <rect x="164" y={lane.top + 14} width="16" height="4" rx="2" fill="#2B2D2E" />
        </motion.g>
      ))}

      {/* Core node, same spinning dashed ring as CoreTracking */}
      <motion.circle
        cx="350"
        cy="130"
        r="30"
        fill="#0171E5"
        initial={{ opacity: 0.1 }}
        animate={reduce ? undefined : { opacity: [0.06, 0.18, 0.06] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.g
        filter="url(#shield_glow_ring)"
        style={{ transformBox: "fill-box" }}
        initial={{ rotate: 0 }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="350"
          cy="130"
          r="37"
          stroke="#353541"
          strokeWidth="4"
          shapeRendering="crispEdges"
        />
        <circle
          cx="350"
          cy="130"
          r="37"
          stroke="#0881FD"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
      </motion.g>
      <svg x="338" y="118" width="24" height="24" viewBox="0 0 32 32">
        <path d={CORE_LOGO} fill="#0171E5" />
      </svg>

      {/* Held counter */}
      <rect
        x="302.5"
        y="186.5"
        width="95"
        height="25"
        rx="12.5"
        fill="#0C2845"
        stroke="#1368C0"
        strokeWidth="0.82"
      />
      <text
        x="316"
        y="203"
        className="font-mono"
        fontSize="9.5"
        letterSpacing="1"
        fill="#8FB8E8"
      >
        HELD
      </text>
      <g clipPath="url(#shield_counter_clip)">
        <AnimatePresence initial={false}>
          <motion.text
            key={held}
            x="364"
            y="203.5"
            className="font-mono"
            fontSize="12"
            fill="#FFFFFF"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {held}
          </motion.text>
        </AnimatePresence>
      </g>
    </svg>
  );
};

export const CorePrivacy = (props: SVGProps<SVGSVGElement>) => {
  const reduce = useReducedMotion();
  const loop = (duration: number) => ({
    duration,
    repeat: Infinity,
    ease: "linear" as const,
  });

  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <BlueGlow id="privacy_glow" x={110} y={30} width={40} height={40} />
        <filter id="privacy_blur" x="70" y="70" width="120" height="120" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Boundary: slow dashed ring */}
      <motion.g
        style={{ transformBox: "fill-box" }}
        initial={{ rotate: 0 }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={loop(60)}
      >
        <circle cx="130" cy="130" r="118" stroke="#263B4C" strokeDasharray="2 6" />
      </motion.g>

      {/* Scan ripple that stops at the boundary */}
      {reduce ? null : (
        <motion.circle
          cx="130"
          cy="130"
          stroke="#0881FD"
          strokeWidth="1"
          initial={{ r: 44, opacity: 0 }}
          animate={{ r: [44, 116], opacity: [0.45, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut", repeatDelay: 0.6 }}
        />
      )}

      <circle cx="130" cy="130" r="80" stroke="#353541" />

      {/* Data stays in orbit inside the boundary */}
      <motion.g
        style={{ transformBox: "view-box", transformOrigin: "130px 130px" }}
        initial={{ rotate: 0 }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={loop(14)}
      >
        <circle cx="130" cy="50" r="3.5" fill="#3B9AFF" filter="url(#privacy_glow)" />
        <circle cx="60.72" cy="170" r="2.5" fill="#1368C0" />
        <circle cx="199.28" cy="170" r="2.5" fill="#1368C0" />
      </motion.g>

      {/* Lock tile */}
      <motion.circle
        cx="130"
        cy="130"
        r="36"
        fill="#0171E5"
        filter="url(#privacy_blur)"
        initial={{ opacity: 0.18 }}
        animate={reduce ? undefined : { opacity: [0.1, 0.32, 0.1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <rect x="98.5" y="98.5" width="63" height="63" rx="17.5" fill="#15171B" stroke="#2A2D33" />
      <svg
        x="117"
        y="117"
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#3B9AFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    </svg>
  );
};
