import { useEffect, useRef, useState } from "react";

const BALLOON_COLORS = ["#FF5C8A", "#FFC940", "#5CE1E6", "#7C5CFF", "#FF8FAE"];

let balloonIdCounter = 0;

/**
 * spawnSignal: angka yang berubah (increment) setiap kali parent ingin
 *              melepaskan balon baru. count: jumlah balon yang dilepas.
 */
export default function BalloonLayer({ spawnSignal, count }) {
  const [balloons, setBalloons] = useState([]);
  const prevSignal = useRef(spawnSignal);

  useEffect(() => {
    if (spawnSignal === prevSignal.current) return;
    prevSignal.current = spawnSignal;

    const newBalloons = [];
    for (let k = 0; k < count; k++) {
      const id = ++balloonIdCounter;
      const color = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
      const left = Math.random() * 90 + 2;
      const duration = 5 + Math.random() * 3;
      const delay = Math.random() * 0.6;
      const scale = 0.7 + Math.random() * 0.6;
      newBalloons.push({ id, color, left, duration, delay, scale });

      setTimeout(() => {
        setBalloons((prev) => prev.filter((b) => b.id !== id));
      }, (duration + delay + 1) * 1000);
    }
    setBalloons((prev) => [...prev, ...newBalloons]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spawnSignal, count]);

  return (
    <div className="balloon-layer">
      {balloons.map((b) => (
        <div
          key={b.id}
          className="balloon"
          style={{
            left: `${b.left}vw`,
            background: `radial-gradient(circle at 35% 30%, #FFFFFF, ${b.color})`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
            transform: `scale(${b.scale})`,
          }}
        />
      ))}
    </div>
  );
}
