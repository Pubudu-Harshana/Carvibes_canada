"use client";

import { useEffect, useId, useRef, useState } from "react";

interface FooterWordmarkProps {
  isVisible: boolean;
  hasRevealed: boolean;
}

const STRIPE_COUNT = 22;

function CarVibesSvgPanel({
  gradientId,
  maskId,
  sweepId,
}: {
  gradientId: string;
  maskId: string;
  sweepId: string;
}) {
  const viewWidth = 1400;
  const viewHeight = 220;
  const stripePitch = viewHeight / STRIPE_COUNT;

  return (
    <div className="w-screen shrink-0 px-2 sm:px-4">
      <svg
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        className="block h-auto w-full select-none overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff9a2e" />
            <stop offset="42%" stopColor="#f97316" />
            <stop offset="78%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#9a3412" />
          </linearGradient>

          <linearGradient id={sweepId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="45%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,220,180,0.45)" />
            <stop offset="55%" stopColor="rgba(255,255,255,0)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <mask id={maskId}>
            <rect x="0" y="0" width={viewWidth} height={viewHeight} fill="white" />
            {Array.from({ length: STRIPE_COUNT }).map((_, i) => {
              const y = i * stripePitch;
              const cutHeight = i < 6 ? 2.4 : i < 14 ? 3.2 : 4.0;
              return (
                <rect
                  key={i}
                  x="-120"
                  y={y}
                  width={viewWidth + 240}
                  height={cutHeight}
                  fill="black"
                />
              );
            })}
          </mask>
        </defs>

        {/* Extended horizontal speed streaks on left & right */}
        <g opacity="0.55">
          {[34, 54, 78, 104, 132, 160, 184].map((y, idx) => (
            <g key={y}>
              <line
                x1={idx % 2 === 0 ? 0 : 28}
                y1={y}
                x2={145}
                y2={y}
                stroke={`url(#${gradientId})`}
                strokeWidth={idx % 2 === 0 ? 2.2 : 1.5}
              />
              <line
                x1={viewWidth - 145}
                y1={y}
                x2={idx % 2 === 0 ? viewWidth : viewWidth - 28}
                y2={y}
                stroke={`url(#${gradientId})`}
                strokeWidth={idx % 2 === 0 ? 2.2 : 1.5}
              />
            </g>
          ))}
        </g>

        {/* Main ultra-bold italic motorsport CARVIBES wordmark with horizontal speed cutouts */}
        <g mask={`url(#${maskId})`}>
          <text
            x="50%"
            y="184"
            textAnchor="middle"
            fill={`url(#${gradientId})`}
            transform="skewX(-12)"
            style={{
              fontFamily:
                "var(--font-geist-sans), 'Arial Black', Impact, sans-serif",
              fontWeight: 900,
              fontSize: "205px",
              letterSpacing: "0.02em",
              transformOrigin: "center center",
            }}
          >
            CARVIBES
          </text>

          {/* Subtle light sweep across the stripes */}
          <text
            x="50%"
            y="184"
            textAnchor="middle"
            fill={`url(#${sweepId})`}
            transform="skewX(-12)"
            className="footer-wordmark-sweep"
            style={{
              fontFamily:
                "var(--font-geist-sans), 'Arial Black', Impact, sans-serif",
              fontWeight: 900,
              fontSize: "205px",
              letterSpacing: "0.02em",
              transformOrigin: "center center",
            }}
          >
            CARVIBES
          </text>
        </g>
      </svg>
    </div>
  );
}

export default function FooterWordmark({
  isVisible,
  hasRevealed,
}: FooterWordmarkProps) {
  const uid = useId().replace(/:/g, "");
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const velocityBoostRef = useRef(0);
  const isHoveredRef = useRef(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    const onScroll = () => {
      const now = performance.now();
      const dy = Math.abs(window.scrollY - lastScrollY);
      const dt = Math.max(16, now - lastTime);
      const pxPerSec = (dy / dt) * 1000;
      const boost = Math.min(4.5, pxPerSec / 450);
      if (boost > velocityBoostRef.current) {
        velocityBoostRef.current = boost;
      }
      lastScrollY = window.scrollY;
      lastTime = now;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastFrame = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;

      const panelWidth = panelRef.current?.offsetWidth || window.innerWidth;
      // Luxurious ~36s per full wordmark cycle
      const baseSpeed = panelWidth / 36;
      const hoverFactor = isHoveredRef.current ? 1.45 : 1;

      velocityBoostRef.current *= Math.pow(0.08, dt);
      if (velocityBoostRef.current < 0.01) velocityBoostRef.current = 0;

      const speed = baseSpeed * (hoverFactor + velocityBoostRef.current);
      offsetRef.current = (offsetRef.current + speed * dt) % panelWidth;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible]);

  return (
    <div
      onMouseEnter={() => {
        isHoveredRef.current = true;
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        setIsHovered(false);
      }}
      aria-label="CARVIBES"
      className={`relative w-full overflow-hidden pt-2 pb-1 transition-all duration-1000 ease-out ${
        hasRevealed
          ? "opacity-100 [clip-path:inset(0_0_0_0)]"
          : "opacity-0 [clip-path:inset(100%_0_0_0)]"
      }`}
    >
      <div
        ref={trackRef}
        className={`flex w-max will-change-transform transition-[filter] duration-500 ${
          isHovered ? "brightness-110" : ""
        }`}
      >
        <div ref={panelRef} className="shrink-0">
          <CarVibesSvgPanel
            gradientId={`cv-grad-a-${uid}`}
            maskId={`cv-mask-a-${uid}`}
            sweepId={`cv-sweep-a-${uid}`}
          />
        </div>
        <div className="shrink-0" aria-hidden="true">
          <CarVibesSvgPanel
            gradientId={`cv-grad-b-${uid}`}
            maskId={`cv-mask-b-${uid}`}
            sweepId={`cv-sweep-b-${uid}`}
          />
        </div>
      </div>
    </div>
  );
}
