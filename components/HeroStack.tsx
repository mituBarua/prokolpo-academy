"use client";

import Image from "next/image";
import { useState } from "react";

export default function HeroStack() {
  const [rot, setRot] = useState({ rx: 4, ry: -10 });

  return (
    <div
      className="stack-wrap"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        setRot({ ry: -10 + dx * 16, rx: 4 - dy * 10 });
      }}
      onMouseLeave={() => setRot({ rx: 4, ry: -10 })}
    >
      <div className="stack" style={{ transform: `rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)` }}>
        <div className="stack-card c1">
          <Image src="/images/render_autocad.png" alt="AutoCAD floor plan of a living room drawn at Prokolpo Academy" width={1200} height={900} />
          <span className="stack-tag">01 · AutoCAD plan</span>
        </div>
        <div className="stack-card c2">
          <Image src="/images/render_sketchup.png" alt="SketchUp 3D model of the same living room" width={1200} height={900} />
          <span className="stack-tag">02 · SketchUp model</span>
        </div>
        <div className="stack-card c3">
          <Image
            src="/images/photo_living_render.jpg"
            alt="Photo-realistic V-Ray render of a Prokolpo living room with lit wood shelving and lotus feature wall"
            width={1600}
            height={680}
            priority
          />
          <span className="stack-tag accent">03 · V-Ray render</span>
        </div>
      </div>
    </div>
  );
}
