"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Move3d, Pause, Play, RotateCcw } from "lucide-react";

type RestorationType = "inlay" | "onlay" | "crown";

interface RestorationInfo {
  id: RestorationType;
  label: string;
  tagline: string;
  preservedEnamel: string;
  cuspCoverage: string;
  prepDepth: string;
  warranty: string;
  summary: string;
}

const RESTORATIONS: Record<RestorationType, RestorationInfo> = {
  inlay: {
    id: "inlay",
    label: "CEREC Emax Inlay",
    tagline: "Fills the center biting grooves inside healthy tooth cusps",
    preservedEnamel: "75–85% Natural Enamel Preserved",
    cuspCoverage: "Internal grooves only (0 cusps cut)",
    prepDepth: "Conservative internal cavity shape",
    warranty: "7-Year Warranty · ₹14,000",
    summary:
      "Ideal when central chewing decay is too wide for a standard filling, yet all four outer biting cusps remain strong and crack-free.",
  },
  onlay: {
    id: "onlay",
    label: "CEREC Emax Onlay",
    tagline: "Reinforces weakened biting cusps without cutting healthy walls",
    preservedEnamel: "60–75% Natural Enamel Preserved",
    cuspCoverage: "1 to 3 fractured / undermined cusps capped",
    prepDepth: "Partial overlay (avoids 360° root trimming)",
    warranty: "7-Year Warranty · ₹14,000",
    summary:
      "Sometimes called a 'partial crown'—hoods over worn or hairline-cracked cusps to prevent deep vertical fractures while saving untouched enamel walls.",
  },
  crown: {
    id: "crown",
    label: "Full 360° Crown",
    tagline: "Complete 360° perimeter helmet for severely compromised teeth",
    preservedEnamel: "Reserved when <40% healthy structure remains",
    cuspCoverage: "All cusps & 360° outer axial walls covered",
    prepDepth: "Full circumferential reduction (1.0–1.5 mm)",
    warranty: "Up to 10-Year Warranty",
    summary:
      "Recommended after extensive structural breakdown, severe multi-surface fractures, or fragile root-canal-treated teeth lacking strong outer walls.",
  },
};

export function Restoration3DPreview({
  showCta = true,
}: {
  showCta?: boolean;
}) {
  const [active, setActive] = useState<RestorationType>("inlay");
  const [yaw, setYaw] = useState<number>(36);
  const [pitch, setPitch] = useState<number>(28);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const draggingRef = useRef<{ active: boolean; startX: number; startY: number; baseYaw: number; basePitch: number }>({
    active: false,
    startX: 0,
    startY: 0,
    baseYaw: 36,
    basePitch: 28,
  });

  useEffect(() => {
    if (!autoRotate) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      setYaw((prev) => (prev + dt * 0.028) % 360);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate]);

  const info = RESTORATIONS[active];
  const rad = (yaw * Math.PI) / 180;
  const frontShade = Math.cos(rad);
  const sideShade = Math.sin(rad);
  const isBackView = frontShade < -0.15;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setAutoRotate(false);
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseYaw: yaw,
      basePitch: pitch,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.startX;
    const dy = e.clientY - draggingRef.current.startY;
    const nextYaw = (((draggingRef.current.baseYaw + dx * 0.7) % 360) + 360) % 360;
    const nextPitch = Math.max(8, Math.min(62, draggingRef.current.basePitch - dy * 0.25));
    setYaw(nextYaw);
    setPitch(nextPitch);
  };

  const handlePointerUp = () => {
    draggingRef.current.active = false;
  };

  return (
    <div className="gd-3d-viewer-card" id="restoration-3d-preview">
      <div className="gd-3d-header">
        <div>
          <span className="eyebrow">
            <Move3d size={14} aria-hidden="true" /> INTERACTIVE 360° RESTORATION COMPARISON
          </span>
          <h3>360° Interactive View: Inlay vs. Onlay vs. Full Crown</h3>
          <p>
            Drag anywhere on the 3D molar model (or use the 360° slider below) to rotate and see exactly how much natural
            tooth enamel each CEREC CAD/CAM restoration preserves.
          </p>
        </div>

        <div className="gd-3d-tabs" role="tablist" aria-label="Select 3D dental restoration model">
          {(["inlay", "onlay", "crown"] as RestorationType[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active === key}
              className={`gd-3d-tab${active === key ? " active" : ""}`}
              onClick={() => setActive(key)}
            >
              {RESTORATIONS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="gd-3d-layout">
        <div className="gd-3d-stage-wrap">
          <div
            className="gd-3d-stage"
            role="img"
            aria-label={`Interactive 360-degree 3D model of ${info.label} rotated to ${Math.round(yaw)} degrees`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <div className="gd-3d-angle-pill">
              <span>{Math.round(yaw)}°</span> · {isBackView ? "Lingual / Rear View" : "Buccal / Occlusal View"}
            </div>

            {/* Perspective Tooth 3D Stack */}
            <div
              className="gd-3d-scene"
              style={{
                transform: `perspective(760px) rotateX(${55 - pitch}deg) rotateY(${yaw}deg)`,
              }}
            >
              {/* Layer 1: Molar Root & Gingival Collar */}
              <div className="gd-3d-layer gd-3d-roots" aria-hidden="true">
                <svg viewBox="0 0 220 220" width="220" height="220">
                  <defs>
                    <linearGradient id="rootGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ead6bd" />
                      <stop offset="100%" stopColor="#c7a989" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M68 118 C66 154, 72 194, 86 198 C98 200, 102 162, 110 156 C118 162, 122 200, 134 198 C148 194, 154 154, 152 118 Z"
                    fill="url(#rootGrad)"
                    stroke="#9f8161"
                    strokeWidth="2"
                  />
                  <ellipse cx="110" cy="116" rx="54" ry="20" fill="#f2cfc4" opacity="0.72" />
                </svg>
              </div>

              {/* Layer 2: Natural Tooth Dentin & Enamel Base */}
              <div
                className="gd-3d-layer gd-3d-base"
                style={{
                  filter: `brightness(${1 + frontShade * 0.05})`,
                }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 220 220" width="220" height="220">
                  <defs>
                    <radialGradient id="enamelGrad" cx="38%" cy="32%" r="68%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="58%" stopColor="#f5efe3" />
                      <stop offset="100%" stopColor="#dfd2be" />
                    </radialGradient>
                  </defs>
                  {/* Molar body */}
                  <path
                    d="M46 86 C44 58, 66 44, 110 44 C154 44, 176 58, 174 86 C172 114, 156 130, 110 130 C64 130, 48 114, 46 86 Z"
                    fill="url(#enamelGrad)"
                    stroke="#c2b39c"
                    strokeWidth="2.5"
                  />
                  {/* Occlusal cusps relief */}
                  <ellipse
                    cx="110"
                    cy="70"
                    rx="56"
                    ry="24"
                    fill={active === "crown" ? "#d9ece8" : "#f9f5ec"}
                    stroke="#cbbda7"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* Layer 3: Ceramic / Emax Restoration Cap / Inlay Insert */}
              <div
                className="gd-3d-layer gd-3d-cap"
                style={{
                  transform: `translateZ(${18 + Math.abs(sideShade) * 4}px)`,
                }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 220 220" width="220" height="220">
                  <defs>
                    <linearGradient id="emaxGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ffd199" />
                      <stop offset="52%" stopColor="#ed741f" />
                      <stop offset="100%" stopColor="#c9560a" />
                    </linearGradient>
                  </defs>
                  {active === "inlay" && (
                    <>
                      {/* Center Groove Ceramic Inlay Only */}
                      <path
                        d="M78 68 C88 57, 132 57, 142 68 C144 76, 134 83, 120 82 C113 88, 107 88, 100 82 C86 83, 76 76, 78 68 Z"
                        fill="url(#emaxGrad)"
                        stroke="#7c3305"
                        strokeWidth="2"
                      />
                      <text x="110" y="74" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
                        INLAY
                      </text>
                    </>
                  )}

                  {active === "onlay" && (
                    <>
                      {/* Partial Overlay Covering Weakened Cusps + Center */}
                      <path
                        d="M54 78 C52 54, 78 46, 114 48 C146 50, 162 60, 152 78 C136 88, 116 92, 92 88 C74 92, 58 88, 54 78 Z"
                        fill="url(#emaxGrad)"
                        stroke="#7c3305"
                        strokeWidth="2"
                      />
                      <text x="106" y="72" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
                        ONLAY
                      </text>
                    </>
                  )}

                  {active === "crown" && (
                    <>
                      {/* Full 360-degree Helmet Cap */}
                      <path
                        d="M44 88 C42 54, 68 40, 110 40 C152 40, 178 54, 176 88 C174 114, 154 126, 110 126 C66 126, 46 114, 44 88 Z"
                        fill="url(#emaxGrad)"
                        fillOpacity="0.92"
                        stroke="#7c3305"
                        strokeWidth="2.5"
                      />
                      <text x="110" y="84" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">
                        360° CROWN
                      </text>
                    </>
                  )}
                </svg>
              </div>
            </div>

            <div className="gd-3d-legend">
              <span>
                <i style={{ background: "#f5efe3", border: "1px solid #c2b39c" }} /> Natural Tooth Enamel
              </span>
              <span>
                <i style={{ background: "#ed741f" }} /> CEREC Ivoclar Emax Ceramic
              </span>
            </div>
          </div>

          <div className="gd-3d-controls">
            <label htmlFor="gd-3d-yaw-slider" className="gd-3d-slider-label">
              <span>Rotate 360°</span>
              <input
                id="gd-3d-yaw-slider"
                type="range"
                min={0}
                max={360}
                value={Math.round(yaw)}
                onChange={(e) => {
                  setAutoRotate(false);
                  setYaw(Number(e.target.value));
                }}
              />
            </label>
            <div className="gd-3d-presets">
              <button
                type="button"
                className="gd-3d-preset-btn"
                onClick={() => {
                  setAutoRotate((prev) => !prev);
                }}
              >
                {autoRotate ? <Pause size={13} /> : <Play size={13} />}
                {autoRotate ? "Pause Spin" : "Auto-Rotate"}
              </button>
              <button
                type="button"
                className="gd-3d-preset-btn"
                onClick={() => {
                  setAutoRotate(false);
                  setYaw(0);
                  setPitch(52);
                }}
              >
                Top Bite View
              </button>
              <button
                type="button"
                className="gd-3d-preset-btn"
                onClick={() => {
                  setAutoRotate(false);
                  setYaw(180);
                  setPitch(24);
                }}
              >
                180° Rear View
              </button>
              <button
                type="button"
                className="gd-3d-preset-btn"
                onClick={() => {
                  setAutoRotate(false);
                  setYaw(36);
                  setPitch(28);
                }}
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>
        </div>

        <div className="gd-3d-details">
          <span className="eyebrow">ACTIVE 3D MODEL · CLICK TABS TO COMPARE</span>
          <h4>{info.label}</h4>
          <p className="gd-3d-tagline">{info.tagline}</p>
          <p className="gd-3d-summary">{info.summary}</p>

          <dl className="gd-3d-specs">
            <div>
              <dt>Natural Enamel Saved</dt>
              <dd>{info.preservedEnamel}</dd>
            </div>
            <div>
              <dt>Coverage Zone</dt>
              <dd>{info.cuspCoverage}</dd>
            </div>
            <div>
              <dt>Tooth Preparation</dt>
              <dd>{info.prepDepth}</dd>
            </div>
            <div>
              <dt>Published Clinic Fee</dt>
              <dd>{info.warranty}</dd>
            </div>
          </dl>

          {showCta && (
            <div style={{ marginTop: 18 }}>
              <Link href="/about/technology#cerec-system" className="button button-primary">
                German CEREC CAD CAM <ArrowUpRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

