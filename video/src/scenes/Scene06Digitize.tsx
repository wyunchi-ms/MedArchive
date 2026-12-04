import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AlertCircle,
  Calculator,
  CheckCircle2,
  FileCheck2,
  FolderArchive,
  Globe,
  Paperclip,
  Sparkles,
} from "lucide-react";
import { COLORS, FONT_FAMILY, MONO_FONT } from "../theme";
import { SceneHeader, StageBackground } from "../components/Chrome";

export const Scene06Digitize: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle highlight sweep over the invoice/report document (frames 25..180)
  const scanPct = interpolate(frame, [25, 180], [8, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanning = frame >= 25 && frame <= 185;

  const summaryCard = spring({ frame: Math.max(0, frame - 35), fps, config: { damping: 16, stiffness: 140 } });
  const sumCard = spring({ frame: Math.max(0, frame - 180), fps, config: { damping: 16, stiffness: 140 } });
  const sumVerified = frame >= 285;
  const verifyPop = spring({
    frame: Math.max(0, frame - 285),
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const outputBar = spring({
    frame: Math.max(0, frame - 365),
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  // Animated counting numbers for invoice verification
  const countProg = interpolate(frame, [200, 275], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fundVal = (320.0 * countProg).toFixed(2);
  const acctVal = (180.5 * countProg).toFixed(2);
  const cashVal = (85.0 * countProg).toFixed(2);
  const totalVal = (585.5 * countProg).toFixed(2);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, padding: "52px 72px 110px" }}>
      <StageBackground accentColor={COLORS.invoice} />

      <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column" }}>
        <SceneHeader
          stepTag="STEP 03 · 整理与核对"
          title="自动看懂报告与发票 · 算清每笔账 · 留存原件"
          subtitle="把重点内容直接呈现给你 · 有疑问的地方自动标黄提醒核对"
          accentColor={COLORS.invoice}
        />

        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "560px 1fr",
            gap: 36,
            alignItems: "stretch",
          }}
        >
          {/* LEFT: Document Preview */}
          <div
            style={{
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 22,
              padding: 28,
              boxShadow: "0 18px 44px rgba(15, 23, 42, 0.08)",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingBottom: 14,
                  borderBottom: `2px solid ${COLORS.invoice}40`,
                }}
              >
                <div>
                  <div style={{ fontSize: 13, color: COLORS.invoice, fontWeight: 700 }}>
                    医疗门诊收费票据（电子 · 示例数据）
                  </div>
                  <div style={{ fontSize: 23, fontWeight: 900, color: COLORS.text, marginTop: 4 }}>
                    华东示例医院
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 13,
                    color: COLORS.muted,
                    textAlign: "right",
                  }}
                >
                  NO. 310601260004821
                  <br />
                  2026-06-09
                </div>
              </div>

              {/* Document rows that get highlighted as beam passes */}
              <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { k: "就诊人 / 类型", v: "张明 · 职工医保门诊", hlAt: 55, c: COLORS.brand },
                  { k: "收费明细", v: "西药 ¥285.50 / 检验 ¥250 / 诊查 ¥50", hlAt: 88, c: COLORS.lab },
                  { k: "医保统筹支付", v: "¥ 320.00", hlAt: 116, c: COLORS.invoice },
                  { k: "个人账户支付", v: "¥ 180.50", hlAt: 136, c: COLORS.invoice },
                  { k: "个人现金支付", v: "¥ 85.00", hlAt: 152, c: COLORS.invoice },
                  { k: "票面合计金额", v: "¥ 585.50", hlAt: 170, c: COLORS.success },
                ].map((row) => {
                  const lit = frame >= row.hlAt;
                  return (
                    <div
                      key={row.k}
                      style={{
                        padding: "11px 14px",
                        borderRadius: 10,
                        backgroundColor: lit ? `${row.c}12` : COLORS.bg,
                        border: `1.5px solid ${lit ? row.c + "65" : COLORS.borderLight}`,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 15,
                          color: COLORS.muted,
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                          flexShrink: 0,
                        }}
                      >
                        {row.k}
                      </span>
                      <span
                        style={{
                          fontSize: 15,
                          color: COLORS.text,
                          fontWeight: 800,
                          textAlign: "right",
                        }}
                      >
                        {row.v}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Original File Link Footer */}
            <div
              style={{
                marginTop: 18,
                padding: "12px 16px",
                borderRadius: 12,
                backgroundColor: COLORS.brandSoft,
                border: `1px solid ${COLORS.brand}35`,
                color: COLORS.brand,
                fontSize: 14,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Paperclip size={16} /> 已关联原件：门诊电子票据_585.50元.pdf
              </span>
              <span style={{ color: COLORS.success, fontWeight: 800 }}>随时对照原件</span>
            </div>

            {/* Scanning Laser Bar */}
            {scanning && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: `${scanPct}%`,
                  height: 4,
                  background: `linear-gradient(90deg, transparent, ${COLORS.brand}, ${COLORS.lab}, transparent)`,
                  boxShadow: `0 0 24px 6px ${COLORS.brand}65`,
                  pointerEvents: "none",
                }}
              />
            )}
          </div>

          {/* RIGHT: 3 User-Facing Result Panels */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            {/* 1. Key Info Summary */}
            <div
              style={{
                opacity: summaryCard,
                transform: `translateY(${interpolate(summaryCard, [0, 1], [18, 0])}px)`,
                backgroundColor: COLORS.surface,
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: 20,
                padding: "22px 26px",
                boxShadow: "0 10px 26px rgba(15, 23, 42, 0.05)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    backgroundColor: COLORS.labBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Sparkles size={24} color={COLORS.lab} />
                </div>
                <div>
                  <div style={{ fontSize: 21, fontWeight: 800, color: COLORS.text }}>
                    自动提炼重点信息 · 报告发票一眼看清
                  </div>
                  <div style={{ fontSize: 15, color: COLORS.muted }}>
                    不管是电子文档还是拍照截图，都会整理成清晰好读的卡片摘要
                  </div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                {[
                  { label: "检验 / 检查报告", desc: "提炼时间、医院与核心结论", tag: "重点突出", c: COLORS.lab },
                  { label: "门诊病历 / 医嘱", desc: "整理诊断与用药，复诊直接看", tag: "一目了然", c: COLORS.record },
                  { label: "电子医疗发票", desc: "拆出统筹、个账与自付明细", tag: "免手抄", c: COLORS.invoice },
                ].map((m) => (
                  <div
                    key={m.label}
                    style={{
                      backgroundColor: COLORS.bg,
                      borderRadius: 12,
                      padding: "12px 14px",
                      border: `1px solid ${COLORS.borderLight}`,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 16, fontWeight: 800, color: COLORS.text }}>{m.label}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: m.c }}>{m.tag}</span>
                    </div>
                    <div style={{ fontSize: 14, color: COLORS.muted, marginTop: 4 }}>{m.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Invoice Sum Verification */}
            <div
              style={{
                opacity: sumCard,
                transform: `translateY(${interpolate(sumCard, [0, 1], [18, 0])}px)`,
                backgroundColor: COLORS.surface,
                border: `2px solid ${sumVerified ? COLORS.success + "70" : COLORS.invoice + "55"}`,
                borderRadius: 20,
                padding: "22px 26px",
                boxShadow: "0 12px 30px rgba(15, 23, 42, 0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      backgroundColor: COLORS.invoiceBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Calculator size={24} color={COLORS.invoice} />
                  </div>
                  <div style={{ fontSize: 21, fontWeight: 800, color: COLORS.text }}>
                    发票金额自动验算 · 防止看错算漏
                  </div>
                </div>

                <div
                  style={{
                    transform: `scale(${sumVerified ? verifyPop : 0.9})`,
                    opacity: sumVerified ? 1 : 0.45,
                    backgroundColor: sumVerified ? COLORS.successBg : COLORS.surfaceSoft,
                    color: sumVerified ? COLORS.success : COLORS.muted,
                    border: `1.5px solid ${sumVerified ? COLORS.success + "60" : COLORS.border}`,
                    padding: "6px 14px",
                    borderRadius: 999,
                    fontSize: 15,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <CheckCircle2 size={18} />
                  {sumVerified ? "账目核对一致" : "正在验算..."}
                </div>
              </div>

              {/* Formula blocks */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  backgroundColor: COLORS.bg,
                  borderRadius: 14,
                  padding: "16px 20px",
                }}
              >
                {[
                  { name: "医保统筹", val: `¥${fundVal}`, color: COLORS.brand },
                  { op: "+" },
                  { name: "个人账户", val: `¥${acctVal}`, color: COLORS.lab },
                  { op: "+" },
                  { name: "现金自付", val: `¥${cashVal}`, color: COLORS.invoice },
                  { op: "=" },
                  { name: "票面总计", val: `¥${totalVal}`, color: COLORS.success, strong: true },
                ].map((item, idx) =>
                  "op" in item ? (
                    <div key={idx} style={{ fontSize: 26, fontWeight: 900, color: COLORS.muted }}>
                      {item.op}
                    </div>
                  ) : (
                    <div
                      key={item.name}
                      style={{
                        flex: 1,
                        backgroundColor: item.strong && sumVerified ? COLORS.successBg : COLORS.surface,
                        border: `1.5px solid ${item.strong && sumVerified ? COLORS.success : COLORS.border}`,
                        borderRadius: 12,
                        padding: "10px 12px",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: 13, color: COLORS.muted, fontWeight: 600 }}>
                        {item.name}
                      </div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 900,
                          color: item.color,
                          fontFamily: MONO_FONT,
                          marginTop: 2,
                        }}
                      >
                        {item.val}
                      </div>
                    </div>
                  )
                )}
              </div>

              <div
                style={{
                  marginTop: 12,
                  fontSize: 15,
                  color: COLORS.textSecondary,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <AlertCircle size={17} color={COLORS.invoice} />
                若原图模糊或金额对不上，页面会自动标黄「<strong style={{ color: COLORS.invoice }}>待复核</strong>」，提醒你点开原件核对，绝不乱改数据。
              </div>
            </div>

            {/* 3. What You Actually Get */}
            <div
              style={{
                opacity: outputBar,
                transform: `translateY(${interpolate(outputBar, [0, 1], [16, 0])}px)`,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 14,
              }}
            >
              {[
                {
                  icon: FileCheck2,
                  title: "原件完整留存",
                  desc: "PDF 与图片按日期医院存好",
                  color: COLORS.record,
                  bg: COLORS.recordBg,
                },
                {
                  icon: FolderArchive,
                  title: "按次归类成册",
                  desc: "同一次就医记录自动聚合",
                  color: COLORS.lab,
                  bg: COLORS.labBg,
                },
                {
                  icon: Globe,
                  title: "双击打开档案页",
                  desc: "不联网也能随时搜索与统计",
                  color: COLORS.brand,
                  bg: COLORS.brandSoft,
                },
              ].map((out) => {
                const Icon = out.icon;
                return (
                  <div
                    key={out.title}
                    style={{
                      backgroundColor: COLORS.surface,
                      border: `1.5px solid ${out.color}45`,
                      borderRadius: 16,
                      padding: "16px 18px",
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        backgroundColor: out.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={24} color={out.color} />
                    </div>
                    <div>
                      <div style={{ fontSize: 17, fontWeight: 800, color: COLORS.text }}>
                        {out.title}
                      </div>
                      <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 2 }}>{out.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

