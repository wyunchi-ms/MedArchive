import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Bot, Cpu, Sparkles, Terminal, Layers, Code2 } from "lucide-react";
import { COLORS, FONT_FAMILY, MONO_FONT } from "../theme";
import { StageBackground } from "../components/Chrome";

const AGENTS = [
  { name: "ChatGPT / Codex", tag: "桌面端 · CLI · IDE", color: "#10a37f", icon: Sparkles },
  { name: "腾讯 WorkBuddy", tag: "~/.workbuddy/skills", color: "#0052d9", icon: Layers },
  { name: "豆包 PC 桌面版", tag: "办公任务模式", color: "#3b82f6", icon: Bot },
  { name: "GitHub Copilot CLI", tag: ".agents/skills", color: "#6e40c9", icon: Terminal },
  { name: "Claude Code", tag: "~/.claude/skills", color: "#d97706", icon: Cpu },
  { name: "Cursor 等 Agent", tag: "标准 Agent Skills", color: "#0e7490", icon: Code2 },
];

export const Scene02Agents: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });
  const centerEnter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, padding: "76px 96px" }}>
      <StageBackground dark accentColor={COLORS.brand} />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Top punchy badge + title */}
        <div
          style={{
            opacity: interpolate(headerEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(headerEnter, [0, 1], [16, 0])}px)`,
            textAlign: "center",
            marginBottom: 42,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 20px",
              borderRadius: 999,
              backgroundColor: "rgba(56, 189, 248, 0.14)",
              border: "1px solid rgba(56, 189, 248, 0.45)",
              color: "#7dd3fc",
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 16,
              fontFamily: MONO_FONT,
            }}
          >
            SKILL.md · 开放标准协议
          </div>
          <div
            style={{
              fontSize: 58,
              fontWeight: 900,
              color: "#f8fafc",
              letterSpacing: -1,
            }}
          >
            一套 Skill，<span style={{ color: "#38bdf8" }}>适配各类主流 Agent</span>
          </div>
        </div>

        {/* 3 x 2 Grid of Agent Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
            width: "100%",
            maxWidth: 1520,
            transform: `scale(${interpolate(centerEnter, [0, 1], [0.96, 1])})`,
          }}
        >
          {AGENTS.map((agent, i) => {
            const Icon = agent.icon;
            const pop = spring({
              frame: Math.max(0, frame - 8 - i * 4),
              fps,
              config: { damping: 14, stiffness: 200 },
            });
            return (
              <div
                key={agent.name}
                style={{
                  opacity: pop,
                  transform: `translateY(${interpolate(pop, [0, 1], [22, 0])}px) scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
                  backgroundColor: "rgba(30, 41, 59, 0.85)",
                  border: `1.5px solid ${agent.color}70`,
                  borderRadius: 20,
                  padding: "26px 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  boxShadow: `0 14px 36px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255,255,255,0.08)`,
                }}
              >
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 16,
                    backgroundColor: `${agent.color}24`,
                    border: `1.5px solid ${agent.color}75`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={32} color={agent.color} strokeWidth={2.2} />
                </div>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#f8fafc" }}>
                    {agent.name}
                  </div>
                  <div
                    style={{
                      fontSize: 17,
                      color: "#94a3b8",
                      fontFamily: MONO_FONT,
                      marginTop: 5,
                    }}
                  >
                    {agent.tag}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom quick-install hint */}
        <div
          style={{
            marginTop: 38,
            padding: "12px 28px",
            borderRadius: 12,
            backgroundColor: "rgba(15, 23, 42, 0.85)",
            border: "1px solid rgba(148, 163, 184, 0.28)",
            color: "#cbd5e1",
            fontSize: 21,
            fontFamily: MONO_FONT,
            opacity: interpolate(frame, [24, 42], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          $ <span style={{ color: "#38bdf8" }}>npx skills add</span> wyunchi-ms/MedArchive --skill
          medical-record-archive -g
        </div>
      </div>
    </AbsoluteFill>
  );
};
