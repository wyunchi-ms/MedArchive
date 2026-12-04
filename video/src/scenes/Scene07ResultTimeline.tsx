import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ExternalLink, Lock, Search } from "lucide-react";
import { COLORS, FONT_FAMILY, MONO_FONT } from "../theme";
import { AnimatedCursor, SceneHeader, StageBackground } from "../components/Chrome";

interface DemoCard {
  type: "门诊病历" | "检查报告" | "检验报告" | "电子票据" | "待补采";
  title: string;
  summary: string;
  meta: string;
  color: string;
  bg: string;
  dashed?: boolean;
  amount?: string;
}

const VISIT_GROUPS: { date: string; hospital: string; cards: DemoCard[] }[] = [
  {
    date: "2026-11-20",
    hospital: "仁和示例医院",
    cards: [
      {
        type: "门诊病历",
        title: "消化内科门诊病历",
        summary: "主诉：间断上腹隐痛 2 周；诊断：慢性浅表性胃炎（示例）；建议胃镜复查与规律饮食。",
        meta: "张明 · 消化内科",
        color: COLORS.record,
        bg: COLORS.recordBg,
      },
      {
        type: "检查报告",
        title: "无痛胃镜检查报告",
        summary: "结论：食管黏膜光滑，胃窦轻度充血水肿，未见溃疡及占位性病变，已取常规活检。",
        meta: "PDF 原件 · 矢量文本",
        color: COLORS.imaging,
        bg: COLORS.imagingBg,
      },
      {
        type: "电子票据",
        title: "门诊电子发票 · 检查费 + 药费",
        summary: "医保统筹 ¥460.00 · 个人账户 ¥183.00 · 现金自付 ¥80.00 · 分项校验 ✓",
        meta: "NO. 310601260009114",
        amount: "¥723.00",
        color: COLORS.invoice,
        bg: COLORS.invoiceBg,
      },
      {
        type: "待补采",
        title: "病理活检报告（院方出具中）",
        summary: "采集时报告尚未签发，已自动加入待补采清单，后续复查后一键补齐。",
        meta: "待补采提醒",
        color: COLORS.missing,
        bg: COLORS.missingBg,
        dashed: true,
      },
    ],
  },
  {
    date: "2026-06-09",
    hospital: "华东示例医院",
    cards: [
      {
        type: "检验报告",
        title: "血常规 + 肝肾功能检验报告",
        summary: "WBC 6.42×10⁹/L，HGB 146 g/L，ALT 22 U/L，各项核心指标均在参考范围内。",
        meta: "PDF 原件 · 18 项指标",
        color: COLORS.lab,
        bg: COLORS.labBg,
      },
      {
        type: "电子票据",
        title: "门诊电子发票 · 检验费 + 西药费",
        summary: "医保统筹 ¥320.00 · 个人账户 ¥180.50 · 现金自付 ¥85.00 · 分项校验 ✓",
        meta: "NO. 310601260004821",
        amount: "¥585.50",
        color: COLORS.invoice,
        bg: COLORS.invoiceBg,
      },
    ],
  },
  {
    date: "2026-03-14",
    hospital: "华东示例医院",
    cards: [
      {
        type: "门诊病历",
        title: "全科常规复诊病历",
        summary: "常规年度体检指标随访，血压 118/76 mmHg，建议半年后复查血常规与肝肾功能。",
        meta: "张明 · 全科医学科",
        color: COLORS.record,
        bg: COLORS.recordBg,
      },
      {
        type: "电子票据",
        title: "门诊电子发票 · 常规复诊检查",
        summary: "医保统筹 ¥210.00 · 个人账户 ¥170.00 · 现金自付 ¥0.00 · 分项校验 ✓",
        meta: "NO. 310601260001092",
        amount: "¥380.00",
        color: COLORS.invoice,
        bg: COLORS.invoiceBg,
      },
    ],
  },
];

const INVOICE_ONLY = [
  {
    date: "2026-11-20",
    hospital: "仁和示例医院",
    title: "门诊电子发票 · 胃镜检查 + 麻醉费",
    detail: "医保统筹 ¥460.00 · 个人账户 ¥183.00 · 现金 ¥80.00",
    amount: "¥723.00",
    no: "NO. 310601260009114",
  },
  {
    date: "2026-06-09",
    hospital: "华东示例医院",
    title: "门诊电子发票 · 检验费 + 西药费",
    detail: "医保统筹 ¥320.00 · 个人账户 ¥180.50 · 现金 ¥85.00",
    amount: "¥585.50",
    no: "NO. 310601260004821",
  },
  {
    date: "2026-03-14",
    hospital: "华东示例医院",
    title: "门诊电子发票 · 常规体检复诊",
    detail: "医保统筹 ¥210.00 · 个人账户 ¥170.00 · 现金 ¥0.00",
    amount: "¥380.00",
    no: "NO. 310601260001092",
  },
];

export const Scene07ResultTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const winEnter = spring({ frame, fps, config: { damping: 18, stiffness: 130 } });

  // Interactive choreography across 560 frames (~18.7s):
  // 0..315: Overview Timeline tab ("总览时间轴") - gentle scroll down then back up
  // 315..345: Cursor moves to "电子票据" tab and clicks at frame 345
  // 345..465: Invoice Timeline tab ("电子票据") showing amber timeline + live totals strip
  // 465..560: Cursor clicks "查看原件 ↗" at frame 470 -> New-tab badge toast appears!
  const activeTab = frame >= 345 ? "invoice" : "overview";
  const scrollY =
    frame < 305
      ? interpolate(frame, [85, 205, 265, 305], [0, -150, -150, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Cursor trajectory
  const cursorOpacity = interpolate(frame, [285, 305, 540, 556], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorX = interpolate(frame, [290, 338, 412, 464], [1180, 725, 725, 1745], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [290, 338, 412, 464], [440, 245, 245, 415], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isClicking = (frame >= 340 && frame <= 352) || (frame >= 465 && frame <= 477);
  const newTabToast = spring({
    frame: Math.max(0, frame - 472),
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const tabs = [
    { id: "overview", label: "总览时间轴", count: 12, color: COLORS.brand, bg: COLORS.brandSoft },
    { id: "record", label: "门诊病历", count: 3, color: COLORS.record, bg: COLORS.recordBg },
    { id: "imaging", label: "检查报告", count: 2, color: COLORS.imaging, bg: COLORS.imagingBg },
    { id: "lab", label: "检验报告", count: 3, color: COLORS.lab, bg: COLORS.labBg },
    { id: "invoice", label: "电子票据", count: 3, color: COLORS.invoice, bg: COLORS.invoiceBg },
    { id: "missing", label: "待补采", count: 1, color: COLORS.missing, bg: COLORS.missingBg },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, padding: "44px 68px 104px" }}>
      <StageBackground accentColor={COLORS.brand} />

      <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column" }}>
        <SceneHeader
          stepTag="产出展示 01 · 离线时间轴"
          title="单文件纯离线 HTML：按就医聚合的多 Tab 彩色时间轴"
          subtitle="零外网请求 · 双击打开 · 原件 PDF 新窗口直达"
          accentColor={COLORS.brand}
        />

        {/* Browser Window Mockup matching archive-template.html */}
        <div
          style={{
            flex: 1,
            opacity: winEnter,
            transform: `translateY(${interpolate(winEnter, [0, 1], [22, 0])}px)`,
            backgroundColor: "#f6f8fa",
            borderRadius: 20,
            border: `1.5px solid ${COLORS.border}`,
            boxShadow: "0 24px 60px rgba(15, 23, 42, 0.14)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          {/* Browser Chrome Bar */}
          <div
            style={{
              height: 46,
              backgroundColor: "#ffffff",
              borderBottom: `1px solid ${COLORS.borderLight}`,
              padding: "0 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ff5f56" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ffbd2e" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27c93f" }} />
            </div>
            <div
              style={{
                backgroundColor: "#f1f5f9",
                borderRadius: 8,
                padding: "5px 18px",
                fontFamily: MONO_FONT,
                fontSize: 13,
                color: COLORS.muted,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Lock size={13} color={COLORS.success} />
              file:///D:/MedArchive-data/index.html
              <span style={{ color: COLORS.success, fontWeight: 700 }}>· CSP 纯离线模式</span>
            </div>
            <div style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600 }}>示例数据演示</div>
          </div>

          {/* Page Content */}
          <div style={{ padding: "18px 28px", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* Compact Topbar (exact template design) */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.text }}>医疗资料档案</div>
              <div style={{ display: "flex", gap: 10 }}>
                {[
                  ["共 ", "12", " 份资料"],
                  ["", "3", " 次就诊"],
                  ["电子票据 ", "3", " 张"],
                  ["发票总计 ", "¥1,688.50", ""],
                  ["待补采 ", "1", " 项"],
                ].map(([pre, val, post], i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: "#ffffff",
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 999,
                      padding: "4px 13px",
                      fontSize: 13,
                      color: COLORS.muted,
                    }}
                  >
                    {pre}
                    <strong style={{ color: i === 4 ? COLORS.missing : COLORS.text }}>{val}</strong>
                    {post}
                  </div>
                ))}
              </div>
            </div>

            {/* Multi-Tab Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                borderBottom: `1px solid ${COLORS.border}`,
                marginBottom: 14,
              }}
            >
              {tabs.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <div
                    key={tab.id}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      padding: "8px 14px",
                      fontSize: 14,
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? COLORS.text : COLORS.muted,
                      borderBottom: `2.5px solid ${isActive ? tab.color : "transparent"}`,
                      marginBottom: -1,
                    }}
                  >
                    <span
                      style={{
                        width: 9,
                        height: 9,
                        borderRadius: "50%",
                        backgroundColor: tab.color,
                        display: "inline-block",
                      }}
                    />
                    {tab.label}
                    <span
                      style={{
                        fontSize: 12,
                        padding: "1px 8px",
                        borderRadius: 999,
                        backgroundColor: isActive ? tab.bg : "#eaeef2",
                        color: isActive ? tab.color : COLORS.muted,
                        fontWeight: 700,
                      }}
                    >
                      {tab.count}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Toolbar with Search + Type Legend + Segmented View Switch */}
            <div
              style={{
                backgroundColor: "#ffffff",
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                padding: "9px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 6,
                    padding: "4px 12px",
                    fontSize: 13,
                    color: COLORS.muted,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    width: 220,
                  }}
                >
                  <Search size={14} /> 搜索医院、项目或正文...
                </div>
                <div
                  style={{
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 6,
                    padding: "4px 12px",
                    fontSize: 13,
                    color: COLORS.text,
                  }}
                >
                  全部医院 ▾
                </div>
                {activeTab === "overview" && (
                  <div style={{ display: "flex", gap: 6, marginLeft: 4 }}>
                    {[
                      { name: "门诊病历", c: COLORS.record, bg: COLORS.recordBg },
                      { name: "检查报告", c: COLORS.imaging, bg: COLORS.imagingBg },
                      { name: "检验报告", c: COLORS.lab, bg: COLORS.labBg },
                      { name: "电子票据", c: COLORS.invoice, bg: COLORS.invoiceBg },
                      { name: "待补采", c: COLORS.missing, bg: COLORS.missingBg },
                    ].map((chip) => (
                      <span
                        key={chip.name}
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: chip.c,
                          backgroundColor: chip.bg,
                          border: `1px solid ${chip.c}50`,
                          borderRadius: 999,
                          padding: "3px 10px",
                        }}
                      >
                        ● {chip.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Segmented Switch: 时间轴 / Excel 表格 */}
              <div
                style={{
                  display: "inline-flex",
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 7,
                  overflow: "hidden",
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                <div
                  style={{
                    padding: "4px 14px",
                    backgroundColor: COLORS.brand,
                    color: "#ffffff",
                  }}
                >
                  时间轴
                </div>
                <div
                  style={{
                    padding: "4px 14px",
                    backgroundColor: "#ffffff",
                    color: COLORS.muted,
                  }}
                >
                  Excel 表格
                </div>
              </div>
            </div>

            {/* Scrollable Timeline Viewport */}
            <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
              {activeTab === "overview" ? (
                <div
                  style={{
                    transform: `translateY(${scrollY}px)`,
                    paddingLeft: 26,
                    position: "relative",
                  }}
                >
                  {/* Vertical Timeline Rail */}
                  <div
                    style={{
                      position: "absolute",
                      left: 10,
                      top: 10,
                      bottom: 10,
                      width: 3,
                      backgroundColor: COLORS.border,
                      borderRadius: 999,
                    }}
                  />

                  {VISIT_GROUPS.map((visit) => (
                    <div key={visit.date + visit.hospital} style={{ marginBottom: 22, position: "relative" }}>
                      {/* Timeline Node Dot */}
                      <div
                        style={{
                          position: "absolute",
                          left: -23,
                          top: 5,
                          width: 15,
                          height: 15,
                          borderRadius: "50%",
                          backgroundColor: COLORS.brand,
                          border: "3px solid #f6f8fa",
                          boxShadow: `0 0 0 2px ${COLORS.brand}`,
                        }}
                      />
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          marginBottom: 10,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: MONO_FONT,
                            fontSize: 15,
                            fontWeight: 800,
                            color: COLORS.brand,
                            backgroundColor: COLORS.brandSoft,
                            padding: "2px 10px",
                            borderRadius: 6,
                          }}
                        >
                          {visit.date}
                        </span>
                        <span style={{ fontSize: 18, fontWeight: 800, color: COLORS.text }}>
                          {visit.hospital}
                        </span>
                        <span style={{ fontSize: 13, color: COLORS.muted }}>
                          {visit.cards.length} 项记录已聚合
                        </span>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                        {visit.cards.map((card) => (
                          <div
                            key={card.title}
                            style={{
                              backgroundColor: "#ffffff",
                              border: card.dashed
                                ? `1.5px dashed ${card.color}`
                                : `1px solid ${COLORS.border}`,
                              borderLeft: `5px solid ${card.color}`,
                              borderRadius: 12,
                              padding: "12px 16px",
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "space-between",
                              gap: 6,
                            }}
                          >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <span
                                  style={{
                                    fontSize: 12,
                                    fontWeight: 700,
                                    color: card.color,
                                    backgroundColor: card.bg,
                                    padding: "2px 9px",
                                    borderRadius: 999,
                                  }}
                                >
                                  {card.type}
                                </span>
                                <span style={{ fontSize: 15, fontWeight: 800, color: COLORS.text }}>
                                  {card.title}
                                </span>
                              </div>
                              {card.amount ? (
                                <span
                                  style={{
                                    fontFamily: MONO_FONT,
                                    fontSize: 16,
                                    fontWeight: 800,
                                    color: COLORS.invoice,
                                  }}
                                >
                                  {card.amount}
                                </span>
                              ) : (
                                !card.dashed && (
                                  <span
                                    style={{
                                      fontSize: 12,
                                      fontWeight: 700,
                                      color: COLORS.brand,
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: 3,
                                    }}
                                  >
                                    查看原件 <ExternalLink size={12} />
                                  </span>
                                )
                              )}
                            </div>
                            <div style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.45 }}>
                              {card.summary}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Per-Type Tab: 电子票据独立时间轴 + 实时统计条 */
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div
                    style={{
                      backgroundColor: COLORS.invoiceBg,
                      border: `1.5px solid ${COLORS.invoice}55`,
                      borderRadius: 10,
                      padding: "10px 18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: 14,
                    }}
                  >
                    <span style={{ fontWeight: 800, color: COLORS.invoice }}>
                      当前筛选电子票据实时统计（3 张）
                    </span>
                    <div style={{ display: "flex", gap: 22, fontFamily: MONO_FONT, fontWeight: 700 }}>
                      <span style={{ color: COLORS.text }}>合计 ¥1,688.50</span>
                      <span style={{ color: COLORS.brand }}>医保统筹 ¥990.00</span>
                      <span style={{ color: COLORS.lab }}>个人账户 ¥533.50</span>
                      <span style={{ color: COLORS.invoice }}>现金自付 ¥165.00</span>
                    </div>
                  </div>

                  <div style={{ paddingLeft: 26, position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
                    <div
                      style={{
                        position: "absolute",
                        left: 10,
                        top: 12,
                        bottom: 12,
                        width: 3,
                        backgroundColor: COLORS.invoice + "55",
                        borderRadius: 999,
                      }}
                    />
                    {INVOICE_ONLY.map((inv, idx) => (
                      <div
                        key={inv.no}
                        style={{
                          position: "relative",
                          backgroundColor: "#ffffff",
                          border: `1.5px solid ${idx === 0 && frame >= 465 ? COLORS.brand : COLORS.border}`,
                          borderLeft: `5px solid ${COLORS.invoice}`,
                          borderRadius: 12,
                          padding: "14px 20px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            left: -23,
                            top: 22,
                            width: 13,
                            height: 13,
                            borderRadius: "50%",
                            backgroundColor: COLORS.invoice,
                            border: "2.5px solid #f6f8fa",
                          }}
                        />
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <span
                              style={{
                                fontFamily: MONO_FONT,
                                fontSize: 14,
                                fontWeight: 700,
                                color: COLORS.invoice,
                                backgroundColor: COLORS.invoiceBg,
                                padding: "2px 8px",
                                borderRadius: 6,
                              }}
                            >
                              {inv.date}
                            </span>
                            <span style={{ fontSize: 16, fontWeight: 800, color: COLORS.text }}>
                              {inv.hospital} · {inv.title}
                            </span>
                          </div>
                          <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 5 }}>
                            {inv.no} · {inv.detail}
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                          <span
                            style={{
                              fontFamily: MONO_FONT,
                              fontSize: 20,
                              fontWeight: 900,
                              color: COLORS.invoice,
                            }}
                          >
                            {inv.amount}
                          </span>
                          <span
                            style={{
                              padding: "6px 12px",
                              borderRadius: 8,
                              backgroundColor: idx === 0 && frame >= 465 ? COLORS.brand : COLORS.brandSoft,
                              color: idx === 0 && frame >= 465 ? "#ffffff" : COLORS.brand,
                              fontSize: 13,
                              fontWeight: 700,
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                            }}
                          >
                            查看原件 <ExternalLink size={13} />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* New-tab PDF toast when cursor clicks 查看原件 */}
          {frame >= 472 && (
            <div
              style={{
                position: "absolute",
                right: 32,
                bottom: 24,
                opacity: newTabToast,
                transform: `translateY(${interpolate(newTabToast, [0, 1], [14, 0])}px)`,
                backgroundColor: COLORS.termBg,
                color: "#ffffff",
                padding: "12px 20px",
                borderRadius: 12,
                border: `1.5px solid ${COLORS.brand}`,
                boxShadow: "0 14px 36px rgba(15, 23, 42, 0.28)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 15,
                fontWeight: 700,
                zIndex: 45,
              }}
            >
              <ExternalLink size={18} color="#38bdf8" />
              已在新窗口打开本地原件：2026-11-20_仁和示例医院 / 门诊电子票据_723.00元.pdf
            </div>
          )}
        </div>
      </div>

      {/* Animated Cursor */}
      <AnimatedCursor x={cursorX} y={cursorY} clicking={isClicking} opacity={cursorOpacity} />
    </AbsoluteFill>
  );
};
