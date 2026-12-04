import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Smartphone,
  ShieldCheck,
  Download,
  ScanText,
  LayoutDashboard,
  Lock,
  FileCheck2,
  HardDrive,
} from "lucide-react";
import { COLORS, FONT_FAMILY } from "../theme";
import { SceneHeader, StageBackground } from "../components/Chrome";

const STEPS = [
  {
    num: "01",
    title: "连接手机",
    desc: "安卓 ADB / 纯血鸿蒙 HDC\n确认调试授权与归档目录",
    color: COLORS.brand,
    bg: COLORS.brandSoft,
    icon: Smartphone,
  },
  {
    num: "02",
    title: "人工安全登录",
    desc: "验证码、密码与人脸识别\n暂停交由本人完成认证",
    color: COLORS.record,
    bg: COLORS.recordBg,
    icon: ShieldCheck,
  },
  {
    num: "03",
    title: "采集并传到电脑",
    desc: "浏览器保存高清原件\n自动从手机传到电脑归类",
    color: COLORS.lab,
    bg: COLORS.labBg,
    icon: Download,
  },
  {
    num: "04",
    title: "智能提炼与核对",
    desc: "自动整理报告与发票重点\n验算金额并标出待确认项",
    color: COLORS.invoice,
    bg: COLORS.invoiceBg,
    icon: ScanText,
  },
  {
    num: "05",
    title: "生成离线档案",
    desc: "按时间与医院归类成册\n双击即可离线查看与筛选",
    color: COLORS.success,
    bg: COLORS.successBg,
    icon: LayoutDashboard,
  },
];

export const Scene03Workflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animated progress across the 5 nodes (frames 20..215)
  const lineProgress = interpolate(frame, [20, 215], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeIndex = Math.min(
    STEPS.length - 1,
    Math.floor(interpolate(frame, [16, 225], [0, 5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
  );

  const guardEnter = spring({
    frame: Math.max(0, frame - 195),
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, padding: "56px 72px 110px" }}>
      <StageBackground accentColor={COLORS.lab} />

      <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column" }}>
        <SceneHeader
          stepTag="工作流全景"
          title="从手机公众号到离线档案：五步闭环"
          subtitle="端到端自动化 · 关键安全节点人工把关"
          accentColor={COLORS.brand}
        />

        {/* Horizontal 5-node flow area */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Connecting SVG track behind cards */}
          <svg
            width="1776"
            height="120"
            style={{
              position: "absolute",
              top: "33%",
              left: 0,
              zIndex: 0,
              overflow: "visible",
            }}
          >
            <line
              x1="150"
              y1="60"
              x2="1626"
              y2="60"
              stroke={COLORS.border}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="150"
              y1="60"
              x2={150 + 1476 * lineProgress}
              y2="60"
              stroke="url(#flowGrad)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={COLORS.brand} />
                <stop offset="50%" stopColor={COLORS.lab} />
                <stop offset="100%" stopColor={COLORS.success} />
              </linearGradient>
            </defs>
          </svg>

          {/* 5 Step Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 22,
              position: "relative",
              zIndex: 2,
            }}
          >
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const enter = spring({
                frame: Math.max(0, frame - 14 - i * 30),
                fps,
                config: { damping: 15, stiffness: 150 },
              });
              const isHighlighted = i === activeIndex && frame >= 16 && frame < 255;

              return (
                <div
                  key={step.num}
                  style={{
                    opacity: enter,
                    transform: `translateY(${interpolate(enter, [0, 1], [30, 0]) - (isHighlighted ? 10 : 0)}px) scale(${isHighlighted ? 1.03 : 1})`,
                    backgroundColor: COLORS.surface,
                    border: `2px solid ${isHighlighted ? step.color : COLORS.border}`,
                    borderRadius: 22,
                    padding: "30px 24px",
                    boxShadow: isHighlighted
                      ? `0 20px 44px ${step.color}26`
                      : "0 10px 26px rgba(15, 23, 42, 0.06)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 800,
                      color: step.color,
                      backgroundColor: step.bg,
                      padding: "4px 14px",
                      borderRadius: 999,
                      marginBottom: 18,
                    }}
                  >
                    STEP {step.num}
                  </div>
                  <div
                    style={{
                      width: 78,
                      height: 78,
                      borderRadius: 22,
                      backgroundColor: step.bg,
                      border: `2px solid ${step.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 22,
                    }}
                  >
                    <Icon size={38} color={step.color} strokeWidth={2.2} />
                  </div>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 800,
                      color: COLORS.text,
                      marginBottom: 12,
                    }}
                  >
                    {step.title}
                  </div>
                  <div
                    style={{
                      fontSize: 18,
                      color: COLORS.muted,
                      lineHeight: 1.55,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {step.desc}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Core Principles Strip */}
          <div
            style={{
              marginTop: 48,
              opacity: guardEnter,
              transform: `translateY(${interpolate(guardEnter, [0, 1], [20, 0])}px)`,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 22,
            }}
          >
            {[
              {
                icon: Lock,
                title: "登录认证绝不越权",
                text: "密码、短信验证码、人脸与授权均暂停交由本人亲自操作",
                color: COLORS.record,
              },
              {
                icon: FileCheck2,
                title: "原件优先 · 杜绝丢失",
                text: "始终保留原始 PDF/原图，未出报告登记「待补采」追踪",
                color: COLORS.brand,
              },
              {
                icon: HardDrive,
                title: "纯本地归档 · 断网也能看",
                text: "所有原件与档案页都保存在本地电脑目录，不联网也能随时打开",
                color: COLORS.success,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: COLORS.surface,
                    border: `1.5px solid ${COLORS.border}`,
                    borderLeft: `5px solid ${item.color}`,
                    borderRadius: 14,
                    padding: "18px 22px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    boxShadow: "0 6px 18px rgba(15, 23, 42, 0.04)",
                  }}
                >
                  <Icon size={28} color={item.color} strokeWidth={2.2} style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.text }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 16, color: COLORS.muted, marginTop: 3 }}>
                      {item.text}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
