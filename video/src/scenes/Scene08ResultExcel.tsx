import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Check, CheckCircle2, Download, ExternalLink, Filter, Lock, Table2 } from "lucide-react";
import { COLORS, FONT_FAMILY, MONO_FONT } from "../theme";
import { AnimatedCursor, SceneHeader, StageBackground } from "../components/Chrome";

interface InvoiceRow {
  date: string;
  hospital: string;
  no: string;
  total: number;
  fund: number;
  acct: number;
  cash: number;
  category: string;
}

const ALL_INVOICES: InvoiceRow[] = [
  {
    date: "2026-11-20",
    hospital: "仁和示例医院",
    no: "310601260009114",
    total: 723.0,
    fund: 460.0,
    acct: 183.0,
    cash: 80.0,
    category: "胃镜检查 + 麻醉",
  },
  {
    date: "2026-11-20",
    hospital: "仁和示例医院",
    no: "310601260009115",
    total: 42.5,
    fund: 18.0,
    acct: 24.5,
    cash: 0.0,
    category: "诊查费",
  },
  {
    date: "2026-06-09",
    hospital: "华东示例医院",
    no: "310601260004821",
    total: 585.5,
    fund: 320.0,
    acct: 180.5,
    cash: 85.0,
    category: "检验费 + 西药费",
  },
  {
    date: "2026-06-09",
    hospital: "华东示例医院",
    no: "310601260004822",
    total: 120.0,
    fund: 72.0,
    acct: 48.0,
    cash: 0.0,
    category: "门诊治疗费",
  },
  {
    date: "2026-03-14",
    hospital: "华东示例医院",
    no: "310601260001092",
    total: 380.0,
    fund: 210.0,
    acct: 170.0,
    cash: 0.0,
    category: "化验费 + 诊查费",
  },
];

const fmt = (n: number) =>
  `¥${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const Scene08ResultExcel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Choreography across 525 frames (17.5s):
  // 0..80: Cursor clicks "Excel 表格" switch at frame 55 -> table already active & focused
  // 80..150: Cursor moves to "医院 ▼" column header and clicks at frame 145
  // 145..310: Excel AutoFilter Popover opens! At frame 225 unchecks 仁和示例医院, at frame 285 clicks 确定
  // 290..410: Table filters live to only 华东示例医院 (2 rows), active filter chip appears, subtotals & grand total recalculate!
  // 410..525: Cursor clicks "导出 CSV" at frame 435 -> local CSV exported toast!

  const popoverOpen = frame >= 145 && frame < 290;
  const renheChecked = frame < 225;
  const filteredHuadong = frame >= 290;
  const csvExported = frame >= 440;

  const popoverPop = spring({
    frame: Math.max(0, frame - 145),
    fps,
    config: { damping: 16, stiffness: 200 },
  });
  const csvPop = spring({
    frame: Math.max(0, frame - 440),
    fps,
    config: { damping: 15, stiffness: 170 },
  });

  const visibleRows = filteredHuadong
    ? ALL_INVOICES.filter((r) => r.hospital === "华东示例医院")
    : ALL_INVOICES;

  const sumTotal = visibleRows.reduce((a, b) => a + b.total, 0);
  const sumFund = visibleRows.reduce((a, b) => a + b.fund, 0);
  const sumAcct = visibleRows.reduce((a, b) => a + b.acct, 0);
  const sumCash = visibleRows.reduce((a, b) => a + b.cash, 0);

  // Cursor path across scene (calibrated to 1920x1080 table coordinates)
  const cursorX = interpolate(
    frame,
    [10, 50, 95, 140, 195, 220, 260, 282, 365, 430],
    [1460, 1765, 1765, 432, 432, 315, 315, 495, 495, 1585],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorY = interpolate(
    frame,
    [10, 50, 95, 140, 195, 220, 260, 282, 365, 430],
    [380, 205, 205, 268, 268, 442, 442, 488, 488, 205],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const clicking =
    (frame >= 48 && frame <= 60) ||
    (frame >= 140 && frame <= 152) ||
    (frame >= 220 && frame <= 232) ||
    (frame >= 280 && frame <= 292) ||
    (frame >= 430 && frame <= 442);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, padding: "44px 68px 104px" }}>
      <StageBackground accentColor={COLORS.invoice} />

      <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column" }}>
        <SceneHeader
          stepTag="产出展示 02 · 类 Excel 筛选与统计"
          title="一键切换 Excel 表格：多列筛选、小计与导出"
          subtitle="报销核对、按医院/日期统计费用一屏搞定"
          accentColor={COLORS.invoice}
        />

        {/* Browser Window Mockup */}
        <div
          style={{
            flex: 1,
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
          {/* Chrome Header */}
          <div
            style={{
              height: 44,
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
                padding: "4px 16px",
                fontFamily: MONO_FONT,
                fontSize: 13,
                color: COLORS.muted,
                display: "flex",
                alignItems: "center",
                gap: 7,
              }}
            >
              <Lock size={13} color={COLORS.success} />
              file:///D:/MedArchive-data/index.html#tab-invoice
            </div>
            <div style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600 }}>Excel AutoFilter 模式</div>
          </div>

          <div style={{ padding: "16px 26px", flex: 1, display: "flex", flexDirection: "column" }}>
            {/* Top Toolbar */}
            <div
              style={{
                backgroundColor: "#ffffff",
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                padding: "10px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 16,
                    fontWeight: 800,
                    color: COLORS.text,
                  }}
                >
                  <Table2 size={19} color={COLORS.invoice} /> 电子票据明细表
                </span>
                <span style={{ fontSize: 13, color: COLORS.muted }}>
                  显示 <strong style={{ color: COLORS.text }}>{visibleRows.length}</strong> / {ALL_INVOICES.length} 条
                </span>

                {filteredHuadong && (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "3px 11px",
                      borderRadius: 999,
                      backgroundColor: COLORS.brandSoft,
                      border: `1px solid ${COLORS.brand}60`,
                      color: COLORS.brand,
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    <Filter size={13} /> 医院 = 华东示例医院 ✕
                  </span>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {/* Export CSV button */}
                <div
                  style={{
                    padding: "5px 14px",
                    borderRadius: 7,
                    border: `1.5px solid ${csvExported ? COLORS.success : COLORS.border}`,
                    backgroundColor: csvExported ? COLORS.successBg : "#ffffff",
                    color: csvExported ? COLORS.success : COLORS.text,
                    fontSize: 13,
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Download size={14} /> 导出 CSV
                </div>

                {/* Segmented Toggle */}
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
                      padding: "5px 14px",
                      backgroundColor: frame < 55 ? COLORS.brand : "#ffffff",
                      color: frame < 55 ? "#ffffff" : COLORS.muted,
                    }}
                  >
                    时间轴
                  </div>
                  <div
                    style={{
                      padding: "5px 14px",
                      backgroundColor: frame >= 55 ? COLORS.brand : "#ffffff",
                      color: frame >= 55 ? "#ffffff" : COLORS.muted,
                    }}
                  >
                    Excel 表格
                  </div>
                </div>
              </div>
            </div>

            {/* Excel-Style Data Table */}
            <div
              style={{
                backgroundColor: "#ffffff",
                border: `1px solid ${COLORS.border}`,
                borderRadius: 12,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >
              {/* Table Header */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "150px 210px 200px 150px 145px 145px 145px 1fr 110px",
                  backgroundColor: "#f6f8fa",
                  borderBottom: `1.5px solid ${COLORS.border}`,
                  fontSize: 14,
                  fontWeight: 800,
                  color: COLORS.text,
                }}
              >
                {[
                  { label: "日期", filter: true },
                  { label: "医院", filter: true, active: popoverOpen || filteredHuadong },
                  { label: "发票号", filter: true },
                  { label: "总金额", filter: true, right: true },
                  { label: "医保统筹", filter: true, right: true },
                  { label: "个人账户", filter: true, right: true },
                  { label: "现金自付", filter: true, right: true },
                  { label: "费用类别", filter: true },
                  { label: "原件", filter: false },
                ].map((col) => (
                  <div
                    key={col.label}
                    style={{
                      padding: "13px 14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: col.right ? "flex-end" : "space-between",
                      gap: 6,
                      borderRight: `1px solid ${COLORS.borderLight}`,
                      backgroundColor: col.active ? COLORS.brandSoft : "transparent",
                    }}
                  >
                    <span>{col.label}</span>
                    {col.filter && (
                      <span
                        style={{
                          fontSize: 11,
                          padding: "2px 5px",
                          borderRadius: 4,
                          backgroundColor: col.active ? COLORS.brand : "#eaeef2",
                          color: col.active ? "#ffffff" : COLORS.muted,
                        }}
                      >
                        ▼
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Data Rows */}
              <div>
                {visibleRows.map((row, i) => (
                  <div
                    key={row.no}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "150px 210px 200px 150px 145px 145px 145px 1fr 110px",
                      borderBottom: `1px solid ${COLORS.borderLight}`,
                      backgroundColor: i % 2 === 1 ? "#fafbfc" : "#ffffff",
                      fontSize: 15,
                      color: COLORS.text,
                      alignItems: "center",
                    }}
                  >
                    <div style={{ padding: "14px", fontFamily: MONO_FONT, fontWeight: 600 }}>{row.date}</div>
                    <div style={{ padding: "14px", fontWeight: 700 }}>{row.hospital}</div>
                    <div style={{ padding: "14px", fontFamily: MONO_FONT, fontSize: 13, color: COLORS.muted }}>
                      {row.no}
                    </div>
                    <div
                      style={{
                        padding: "14px",
                        textAlign: "right",
                        fontFamily: MONO_FONT,
                        fontWeight: 800,
                        color: COLORS.invoice,
                      }}
                    >
                      {fmt(row.total)}
                    </div>
                    <div style={{ padding: "14px", textAlign: "right", fontFamily: MONO_FONT }}>
                      {fmt(row.fund)}
                    </div>
                    <div style={{ padding: "14px", textAlign: "right", fontFamily: MONO_FONT }}>
                      {fmt(row.acct)}
                    </div>
                    <div style={{ padding: "14px", textAlign: "right", fontFamily: MONO_FONT }}>
                      {fmt(row.cash)}
                    </div>
                    <div style={{ padding: "14px", fontSize: 14, color: COLORS.textSecondary }}>
                      {row.category}
                    </div>
                    <div style={{ padding: "14px" }}>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: COLORS.brand,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 3,
                        }}
                      >
                        PDF <ExternalLink size={12} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Per-Hospital Subtotal + Grand Total Footer */}
              <div style={{ borderTop: `2px solid ${COLORS.border}` }}>
                {!filteredHuadong && (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "150px 210px 200px 150px 145px 145px 145px 1fr 110px",
                      backgroundColor: "#f8fafc",
                      borderBottom: `1px solid ${COLORS.borderLight}`,
                      fontSize: 14,
                      color: COLORS.textSecondary,
                      fontWeight: 700,
                    }}
                  >
                    <div style={{ padding: "11px 14px" }}>医院小计</div>
                    <div style={{ padding: "11px 14px" }}>仁和示例医院（2 张）</div>
                    <div style={{ padding: "11px 14px" }}>—</div>
                    <div style={{ padding: "11px 14px", textAlign: "right", fontFamily: MONO_FONT }}>¥765.50</div>
                    <div style={{ padding: "11px 14px", textAlign: "right", fontFamily: MONO_FONT }}>¥478.00</div>
                    <div style={{ padding: "11px 14px", textAlign: "right", fontFamily: MONO_FONT }}>¥207.50</div>
                    <div style={{ padding: "11px 14px", textAlign: "right", fontFamily: MONO_FONT }}>¥80.00</div>
                    <div style={{ padding: "11px 14px" }} />
                    <div style={{ padding: "11px 14px" }} />
                  </div>
                )}

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "150px 210px 200px 150px 145px 145px 145px 1fr 110px",
                    backgroundColor: "#f8fafc",
                    borderBottom: `1px solid ${COLORS.borderLight}`,
                    fontSize: 14,
                    color: COLORS.textSecondary,
                    fontWeight: 700,
                  }}
                >
                  <div style={{ padding: "11px 14px" }}>医院小计</div>
                  <div style={{ padding: "11px 14px" }}>华东示例医院（3 张）</div>
                  <div style={{ padding: "11px 14px" }}>—</div>
                  <div style={{ padding: "11px 14px", textAlign: "right", fontFamily: MONO_FONT }}>¥1,085.50</div>
                  <div style={{ padding: "11px 14px", textAlign: "right", fontFamily: MONO_FONT }}>¥602.00</div>
                  <div style={{ padding: "11px 14px", textAlign: "right", fontFamily: MONO_FONT }}>¥398.50</div>
                  <div style={{ padding: "11px 14px", textAlign: "right", fontFamily: MONO_FONT }}>¥85.00</div>
                  <div style={{ padding: "11px 14px" }} />
                  <div style={{ padding: "11px 14px" }} />
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "150px 210px 200px 150px 145px 145px 145px 1fr 110px",
                    backgroundColor: "#eef4fb",
                    fontSize: 16,
                    fontWeight: 900,
                    color: COLORS.text,
                  }}
                >
                  <div style={{ padding: "14px" }}>筛选合计</div>
                  <div style={{ padding: "14px", color: COLORS.brand }}>
                    共 {visibleRows.length} 张电子票据
                  </div>
                  <div style={{ padding: "14px" }}>全部校验通过 ✓</div>
                  <div style={{ padding: "14px", textAlign: "right", fontFamily: MONO_FONT, color: COLORS.invoice }}>
                    {fmt(sumTotal)}
                  </div>
                  <div style={{ padding: "14px", textAlign: "right", fontFamily: MONO_FONT, color: COLORS.brand }}>
                    {fmt(sumFund)}
                  </div>
                  <div style={{ padding: "14px", textAlign: "right", fontFamily: MONO_FONT, color: COLORS.lab }}>
                    {fmt(sumAcct)}
                  </div>
                  <div style={{ padding: "14px", textAlign: "right", fontFamily: MONO_FONT }}>
                    {fmt(sumCash)}
                  </div>
                  <div style={{ padding: "14px" }} />
                  <div style={{ padding: "14px" }} />
                </div>
              </div>

              {/* Excel AutoFilter Popover over "医院" Column */}
              {popoverOpen && (
                <div
                  style={{
                    position: "absolute",
                    left: 160,
                    top: 50,
                    width: 280,
                    backgroundColor: "#ffffff",
                    border: `1.5px solid ${COLORS.border}`,
                    borderRadius: 12,
                    boxShadow: "0 18px 44px rgba(15, 23, 42, 0.22)",
                    padding: 14,
                    transform: `scale(${interpolate(popoverPop, [0, 1], [0.92, 1])})`,
                    opacity: popoverPop,
                    zIndex: 35,
                  }}
                >
                  <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
                    <div
                      style={{
                        flex: 1,
                        padding: "5px 8px",
                        borderRadius: 6,
                        border: `1px solid ${COLORS.border}`,
                        fontSize: 12,
                        textAlign: "center",
                        fontWeight: 600,
                      }}
                    >
                      A→Z 升序
                    </div>
                    <div
                      style={{
                        flex: 1,
                        padding: "5px 8px",
                        borderRadius: 6,
                        border: `1px solid ${COLORS.border}`,
                        fontSize: 12,
                        textAlign: "center",
                        fontWeight: 600,
                      }}
                    >
                      Z→A 降序
                    </div>
                  </div>
                  <div
                    style={{
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 6,
                      padding: "6px 10px",
                      fontSize: 12,
                      color: COLORS.muted,
                      marginBottom: 10,
                    }}
                  >
                    搜索医院名称...
                  </div>

                  {/* Checkboxes */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
                    {[
                      { label: "华东示例医院", count: 3, checked: true },
                      { label: "仁和示例医院", count: 2, checked: renheChecked },
                    ].map((opt) => (
                      <div
                        key={opt.label}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "6px 8px",
                          borderRadius: 6,
                          backgroundColor: opt.checked ? COLORS.surfaceSoft : "transparent",
                          fontSize: 14,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: 4,
                              backgroundColor: opt.checked ? COLORS.brand : "#ffffff",
                              border: `1.5px solid ${opt.checked ? COLORS.brand : COLORS.border}`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {opt.checked && <Check size={13} color="#ffffff" strokeWidth={3} />}
                          </div>
                          <span style={{ fontWeight: 600, color: COLORS.text }}>{opt.label}</span>
                        </div>
                        <span style={{ fontSize: 12, color: COLORS.muted }}>({opt.count})</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                    <div
                      style={{
                        padding: "5px 12px",
                        borderRadius: 6,
                        border: `1px solid ${COLORS.border}`,
                        fontSize: 13,
                        color: COLORS.muted,
                      }}
                    >
                      清除
                    </div>
                    <div
                      style={{
                        padding: "5px 16px",
                        borderRadius: 6,
                        backgroundColor: COLORS.brand,
                        color: "#ffffff",
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      确定
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom feature strip inside browser frame */}
            <div
              style={{
                marginTop: 14,
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 12,
              }}
            >
              {[
                { title: "类 Excel 列头筛选", desc: "支持多选勾选、关键字检索与级联计数" },
                { title: "日期与金额区间", desc: "快速框定某次就医或报销年度范围" },
                { title: "实时按医院小计", desc: "筛选变动即刻重算统筹 / 个账 / 自付" },
                { title: "本地 CSV 导出", desc: "UTF-8 BOM 编码，Excel 打开不乱码" },
              ].map((f) => (
                <div
                  key={f.title}
                  style={{
                    backgroundColor: "#ffffff",
                    border: `1px solid ${COLORS.borderLight}`,
                    borderRadius: 10,
                    padding: "11px 14px",
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.text }}>{f.title}</div>
                  <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 3 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CSV Exported Toast */}
          {csvExported && (
            <div
              style={{
                position: "absolute",
                right: 32,
                bottom: 24,
                opacity: csvPop,
                transform: `translateY(${interpolate(csvPop, [0, 1], [14, 0])}px)`,
                backgroundColor: COLORS.success,
                color: "#ffffff",
                padding: "12px 22px",
                borderRadius: 12,
                boxShadow: "0 14px 36px rgba(26, 127, 55, 0.3)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              <CheckCircle2 size={20} />
              已本地导出：医疗电子票据_2026-12-04.csv（UTF-8 BOM，Excel 直开无乱码）
            </div>
          )}
        </div>
      </div>

      <AnimatedCursor x={cursorX} y={cursorY} clicking={clicking} opacity={1} />
    </AbsoluteFill>
  );
};
