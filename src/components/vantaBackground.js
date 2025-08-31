import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import BIRDS from "vanta/dist/vanta.birds.min"; // Or FOG / WAVES etc.

const VantaBackground = () => {
  const vantaRef = useRef(null);
  const effectRef = useRef(null);

  useEffect(() => {
    // Only run in browser, not during SSR
    if (typeof window === "undefined") return;

    if (!effectRef.current && vantaRef.current) {
      try {
        effectRef.current = BIRDS({
          el: vantaRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          backgroundColor: 0xe8f0fe,
        });
      } catch (err) {
        console.error("VANTA init failed:", err);
      }
    }

    return () => {
      if (effectRef.current) {
        try {
          effectRef.current.destroy();
        } catch (err) {
          console.warn("VANTA destroy failed:", err);
        }
        effectRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
      }}
    />
  );
};

export default VantaBackground;
