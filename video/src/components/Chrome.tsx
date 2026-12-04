import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_FAMILY } from "../theme";
import type { SubtitleCue } from "../timeline";

export const StageBackground: React.FC<{
  dark?: boolean;
  accentColor?: string;
}> = ({ dark = false, accentColor = COLORS.brand }) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 45) * 24;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: dark ? COLORS.bgDeep : COLORS.bg,
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: dark
            ? "radial-gradient(rgba(148,163,184,0.14) 1.2px, transparent 1.2px)"
            : "radial-gradient(rgba(15,23,42,0.07) 1.2px, transparent 1.2px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Soft top-right ambient glow */}
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 780,
          borderRadius: "50%",
          top: -260 + drift,
          right: -180,
          background: `radial-gradient(circle, ${accentColor}${dark ? "28" : "18"} 0%, transparent 70%)`,
          filter: "blur(30px)",
        }}
      />
      {/* Soft bottom-left ambient glow */}
      <div
        style={{
          position: "absolute",
          width: 680,
          height: 680,
          borderRadius: "50%",
          bottom: -280 - drift * 0.6,
          left: -160,
          background: `radial-gradient(circle, ${COLORS.lab}${dark ? "22" : "14"} 0%, transparent 70%)`,
          filter: "blur(35px)",
        }}
      />
    </div>
  );
};

export const SceneHeader: React.FC<{
  stepTag: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
  dark?: boolean;
}> = ({ stepTag, title, subtitle, accentColor = COLORS.brand, dark = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 160 } });
  const y = interpolate(enter, [0, 1], [18, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `translateY(${y}px)`,
        opacity,
        marginBottom: 24,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            padding: "6px 16px",
            borderRadius: 999,
            backgroundColor: dark ? `${accentColor}26` : `${accentColor}16`,
            border: `1.5px solid ${accentColor}${dark ? "70" : "45"}`,
            color: dark ? "#e2e8f0" : accentColor,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 0.4,
            fontFamily: FONT_FAMILY,
          }}
        >
          {stepTag}
        </div>
        <div
          style={{
            fontSize: 38,
            fontWeight: 800,
            color: dark ? "#f8fafc" : COLORS.text,
            letterSpacing: -0.5,
            fontFamily: FONT_FAMILY,
          }}
        >
          {title}
        </div>
      </div>
      {subtitle && (
        <div
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: dark ? "#94a3b8" : COLORS.muted,
            fontFamily: FONT_FAMILY,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};

export const SubtitleBar: React.FC<{
  cues: SubtitleCue[];
  dark?: boolean;
}> = ({ cues, dark = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const activeCue = cues.find((c) => sec >= c.fromSec && sec <= c.toSec);
  if (!activeCue) return null;

  const fadeIn = interpolate(sec, [activeCue.fromSec, activeCue.fromSec + 0.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(sec, [activeCue.toSec - 0.2, activeCue.toSec], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(fadeIn, [0, 1], [10, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 34,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          backgroundColor: dark ? "rgba(15, 23, 42, 0.88)" : "rgba(15, 23, 42, 0.86)",
          color: "#f8fafc",
          padding: "12px 28px",
          borderRadius: 14,
          fontSize: 24,
          fontWeight: 500,
          letterSpacing: 0.4,
          fontFamily: FONT_FAMILY,
          boxShadow: "0 10px 30px rgba(15, 23, 42, 0.28)",
          border: "1px solid rgba(255,255,255,0.12)",
          maxWidth: 1520,
          textAlign: "center",
          lineHeight: 1.45,
        }}
      >
        {activeCue.text}
      </div>
    </div>
  );
};

export const ProgressFooter: React.FC<{
  sceneIndex: number;
  totalScenes: number;
  dark?: boolean;
}> = ({ sceneIndex, totalScenes, dark = false }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 26,
        right: 48,
        display: "flex",
        alignItems: "center",
        gap: 8,
        zIndex: 40,
      }}
    >
      {Array.from({ length: totalScenes }).map((_, idx) => {
        const active = idx + 1 === sceneIndex;
        const passed = idx + 1 < sceneIndex;
        return (
          <div
            key={idx}
            style={{
              width: active ? 28 : 8,
              height: 8,
              borderRadius: 999,
              backgroundColor: active
                ? COLORS.brand
                : passed
                  ? dark
                    ? "rgba(88, 166, 255, 0.45)"
                    : "rgba(9, 105, 218, 0.35)"
                  : dark
                    ? "rgba(148, 163, 184, 0.25)"
                    : "rgba(100, 116, 139, 0.22)",
            }}
          />
        );
      })}
    </div>
  );
};

export const AnimatedCursor: React.FC<{
  x: number;
  y: number;
  clicking?: boolean;
  opacity?: number;
}> = ({ x, y, clicking = false, opacity = 1 }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        pointerEvents: "none",
        zIndex: 60,
        transform: `scale(${clicking ? 0.86 : 1})`,
      }}
    >
      {clicking && (
        <div
          style={{
            position: "absolute",
            left: -14,
            top: -14,
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: `3px solid ${COLORS.brand}`,
            backgroundColor: "rgba(9, 105, 218, 0.2)",
          }}
        />
      )}
      <svg width="28" height="32" viewBox="0 0 28 32" fill="none">
        <path
          d="M3 2L24 15.5L14.5 17.5L19.5 28L15.2 30L10.2 19.5L3 25V2Z"
          fill="#0f172a"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
