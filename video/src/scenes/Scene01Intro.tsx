import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  FileText,
  Receipt,
  Stethoscope,
  Microscope,
  FolderArchive,
  AlertCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { COLORS, FONT_FAMILY } from "../theme";
import { StageBackground } from "../components/Chrome";

const SCATTERED_CARDS = [
  {
    label: "华东医院公众号",
    detail: "血常规检验.pdf",
    color: COLORS.lab,
    bg: COLORS.labBg,
    x: 210,
    y: 170,
    rot: -8,
    icon: "lab",
  },
  {
    label: "仁和医院小程序",
    detail: "胃镜检查报告.pdf",
    color: COLORS.imaging,
    bg: COLORS.imagingBg,
    x: 1320,
    y: 155,
    rot: 7,
    icon: "imaging",
  },
  {
    label: "电子票夹小程序",
    detail: "门诊发票 ¥585.50",
    color: COLORS.invoice,
    bg: COLORS.invoiceBg,
    x: 165,
    y: 590,
    rot: 6,
    icon: "invoice",
  },
  {
    label: "社区门诊公众号",
    detail: "门诊病历记录.pdf",
    color: COLORS.record,
    bg: COLORS.recordBg,
    x: 1365,
    y: 560,
    rot: -6,
    icon: "record",
  },
  {
    label: "手机相册截图",
    detail: "IMG_20260609.jpg",
    color: COLORS.missing,
    bg: COLORS.missingBg,
    x: 560,
    y: 120,
    rot: 4,
    icon: "alert",
  },
  {
    label: "医保电子凭证",
    detail: "缴费清单 · 待核对",
    color: COLORS.invoice,
    bg: COLORS.invoiceBg,
    x: 980,
    y: 680,
    rot: -5,
    icon: "invoice",
  },
];

const renderCardIcon = (kind: string, color: string) => {
  const props = { size: 24, color, strokeWidth: 2.2 };
  switch (kind) {
    case "lab":
      return <Microscope {...props} />;
    case "imaging":
      return <Stethoscope {...props} />;
    case "invoice":
      return <Receipt {...props} />;
    case "record":
      return <FileText {...props} />;
    default:
      return <AlertCircle {...props} />;
  }
};

export const Scene01Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..135): scattered pain point
  // Phase 2 (135..345): converge into MedArchive brand hero
  const converge = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const painOpacity = interpolate(frame, [0, 18, 125, 148], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heroEnter = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const pillsEnter = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <StageBackground accentColor={COLORS.brand} />

      {/* Scattered cards that magnetically converge into center */}
      {SCATTERED_CARDS.map((card, i) => {
        const pop = spring({
          frame: Math.max(0, frame - i * 6),
          fps,
          config: { damping: 14, stiffness: 130 },
        });
        const floatY = Math.sin((frame + i * 25) / 22) * 8;
        const cx = interpolate(converge, [0, 1], [card.x, 830]);
        const cy = interpolate(converge, [0, 1], [card.y + floatY, 390]);
        const rot = interpolate(converge, [0, 1], [card.rot, 0]);
        const scale = interpolate(converge, [0, 0.85, 1], [pop, 0.55, 0]);
        const opacity = interpolate(converge, [0, 0.7, 1], [pop, 0.6, 0]);

        return (
          <div
            key={card.label}
            style={{
              position: "absolute",
              left: cx,
              top: cy,
              transform: `rotate(${rot}deg) scale(${scale})`,
              opacity,
              backgroundColor: COLORS.surface,
              border: `2px solid ${card.color}40`,
              borderLeft: `6px solid ${card.color}`,
              borderRadius: 16,
              padding: "16px 22px",
              width: 310,
              boxShadow: "0 14px 32px rgba(15, 23, 42, 0.08)",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: card.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {renderCardIcon(card.icon, card.color)}
            </div>
            <div>
              <div style={{ fontSize: 16, color: COLORS.muted, fontWeight: 600 }}>
                {card.label}
              </div>
              <div style={{ fontSize: 20, color: COLORS.text, fontWeight: 700, marginTop: 2 }}>
                {card.detail}
              </div>
            </div>
          </div>
        );
      })}

      {/* Phase 1 Center Pain-Point Statement */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: painOpacity,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: COLORS.missingBg,
            color: COLORS.missing,
            fontSize: 20,
            fontWeight: 700,
            marginBottom: 18,
            border: `1.5px solid ${COLORS.missing}35`,
          }}
        >
          看病归档的日常痛点
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            color: COLORS.text,
            textAlign: "center",
            lineHeight: 1.25,
            letterSpacing: -1,
          }}
        >
          报告、病历、发票散落各处
          <br />
          <span style={{ color: COLORS.brand }}>复诊翻不到 · 报销凑不齐</span>
        </div>
      </div>

      {/* Phase 2 Hero Brand Reveal */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: interpolate(heroEnter, [0, 1], [0, 1]),
          transform: `scale(${interpolate(heroEnter, [0, 1], [0.9, 1])}) translateY(${interpolate(heroEnter, [0, 1], [24, 0])}px)`,
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 28,
            background: `linear-gradient(135deg, ${COLORS.brand} 0%, ${COLORS.lab} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 20px 50px rgba(9, 105, 218, 0.30)",
            marginBottom: 28,
          }}
        >
          <FolderArchive size={58} color="#ffffff" strokeWidth={2} />
        </div>

        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            color: COLORS.text,
            letterSpacing: -2,
            lineHeight: 1.1,
          }}
        >
          MedArchive
        </div>

        <div
          style={{
            fontSize: 32,
            fontWeight: 600,
            color: COLORS.textSecondary,
            marginTop: 14,
            letterSpacing: 0.4,
          }}
        >
          个人医疗资料自动归档 Skill
        </div>

        <div
          style={{
            display: "flex",
            gap: 20,
            marginTop: 40,
            opacity: interpolate(pillsEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(pillsEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          {[
            { icon: ShieldCheck, text: "原件完整保留", color: COLORS.record, bg: COLORS.recordBg },
            { icon: Sparkles, text: "本地 OCR 与发票校验", color: COLORS.lab, bg: COLORS.labBg },
            { icon: FileText, text: "纯离线交互式 HTML 档案", color: COLORS.brand, bg: COLORS.brandSoft },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "13px 24px",
                  borderRadius: 999,
                  backgroundColor: COLORS.surface,
                  border: `1.5px solid ${item.color}40`,
                  boxShadow: "0 8px 22px rgba(15, 23, 42, 0.06)",
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.text,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    backgroundColor: item.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={19} color={item.color} strokeWidth={2.4} />
                </div>
                {item.text}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
