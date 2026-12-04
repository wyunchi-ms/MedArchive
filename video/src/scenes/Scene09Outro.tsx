import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Bot, FileCheck2, FolderArchive, Github, LayoutDashboard, ShieldCheck, Terminal } from "lucide-react";
import { COLORS, FONT_FAMILY, MONO_FONT } from "../theme";
import { StageBackground } from "../components/Chrome";

export const Scene09Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroEnter = spring({ frame, fps, config: { damping: 16, stiffness: 125 } });
  const cmdEnter = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const pillars = [
    { icon: Bot, title: "多 Agent 通用", desc: "Codex / WorkBuddy / 豆包等", color: "#38bdf8" },
    { icon: ShieldCheck, title: "原件完整留存", desc: "从手机自动传到电脑保存", color: "#a78bfa" },
    { icon: FileCheck2, title: "智能整理核对", desc: "重点提炼 + 发票金额验算", color: "#fbbf24" },
    { icon: LayoutDashboard, title: "纯离线交互档案", desc: "时间轴 + Excel 筛选表", color: "#4ade80" },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, padding: "64px 96px 116px" }}>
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
        {/* Logo + Headline */}
        <div
          style={{
            opacity: heroEnter,
            transform: `translateY(${interpolate(heroEnter, [0, 1], [24, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 24,
              background: `linear-gradient(135deg, ${COLORS.brand} 0%, ${COLORS.lab} 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 20px 50px rgba(9, 105, 218, 0.35)",
              marginBottom: 22,
            }}
          >
            <FolderArchive size={50} color="#ffffff" strokeWidth={2} />
          </div>

          <div style={{ fontSize: 64, fontWeight: 900, color: "#f8fafc", letterSpacing: -1.5 }}>
            MedArchive
          </div>
          <div style={{ fontSize: 28, color: "#94a3b8", fontWeight: 500, marginTop: 10 }}>
            把散落各处的医疗记录，变成一份随查随用的离线个人档案
          </div>
        </div>

        {/* 4 Summary Pillars */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 20,
            width: "100%",
            maxWidth: 1500,
            marginTop: 42,
          }}
        >
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            const pop = spring({
              frame: Math.max(0, frame - 18 - idx * 7),
              fps,
              config: { damping: 15, stiffness: 160 },
            });
            return (
              <div
                key={p.title}
                style={{
                  opacity: pop,
                  transform: `translateY(${interpolate(pop, [0, 1], [20, 0])}px)`,
                  backgroundColor: "rgba(30, 41, 59, 0.85)",
                  border: `1.5px solid ${p.color}55`,
                  borderRadius: 18,
                  padding: "22px 24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    backgroundColor: `${p.color}20`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={28} color={p.color} />
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#f8fafc" }}>{p.title}</div>
                <div style={{ fontSize: 16, color: "#94a3b8" }}>{p.desc}</div>
              </div>
            );
          })}
        </div>

        {/* Quick Install CTA */}
        <div
          style={{
            marginTop: 44,
            opacity: cmdEnter,
            transform: `translateY(${interpolate(cmdEnter, [0, 1], [18, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.termBg,
              border: `1.5px solid ${COLORS.brand}80`,
              borderRadius: 16,
              padding: "18px 34px",
              fontFamily: MONO_FONT,
              fontSize: 24,
              color: "#e2e8f0",
              display: "flex",
              alignItems: "center",
              gap: 14,
              boxShadow: "0 18px 42px rgba(0, 0, 0, 0.35)",
            }}
          >
            <Terminal size={24} color="#38bdf8" />
            <span>
              <span style={{ color: "#38bdf8" }}>npx skills add</span> wyunchi-ms/MedArchive --skill
              medical-record-archive -g
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 20,
              color: "#94a3b8",
              fontFamily: MONO_FONT,
            }}
          >
            <Github size={22} color="#cbd5e1" />
            github.com/wyunchi-ms/MedArchive
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
