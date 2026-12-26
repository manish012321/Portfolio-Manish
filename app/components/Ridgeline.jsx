"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

// Far to near. `depth` is how many pixels a layer drifts with the pointer.
const LAYERS = [
  { name: "peaks", depth: 5 },
  { name: "foothills", depth: 12 },
  { name: "forest", depth: 24 },
];

const STARS = [
  [6, 18], [12, 38], [19, 9], [25, 26], [33, 14], [41, 7], [47, 24],
  [54, 12], [68, 30], [74, 8], [80, 20], [86, 11], [92, 28], [97, 15],
];

function Layer({ layer, pointer }) {
  const x = useTransform(pointer, [-1, 1], [layer.depth, -layer.depth]);

  return (
    <motion.div className="scene-layer ridgeline-layer" style={{ x }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
      <img src={`/scene/${layer.name}.webp`} alt="" draggable={false} />
    </motion.div>
  );
}

export default function Ridgeline() {
  const reduceMotion = useReducedMotion();
  const target = useMotionValue(0);
  const pointer = useSpring(target, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      target.set((e.clientX / window.innerWidth) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion, target]);

  return (
    <div className="scene ridgeline" aria-hidden="true">
      <div className="scene-night" />
      <div className="scene-stars">
        {STARS.map(([left, top], i) => (
          <i key={left} style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * -0.7}s` }} />
        ))}
      </div>
      <div className="scene-sun" />
      <div className="scene-moon" />
      <div className="scene-clouds" />
      {LAYERS.map((layer) => (
        <Layer key={layer.name} layer={layer} pointer={pointer} />
      ))}
    </div>
  );
}
