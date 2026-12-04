import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FolderTree,
  Globe,
  PauseCircle,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import { COLORS, FONT_FAMILY, MONO_FONT } from "../theme";
import { SceneHeader, StageBackground } from "../components/Chrome";

const FILES_TREE = [
  {
    folder: "2026-06-09_华东示例医院/",
    files: [
      { name: "门诊病历.pdf", tag: "门诊病历", color: COLORS.record, bg: COLORS.recordBg, at: 240 },
      { name: "血常规检验报告.pdf", tag: "检验报告", color: COLORS.lab, bg: COLORS.labBg, at: 278 },
      { name: "门诊电子票据_585.50元.pdf", tag: "电子票据", color: COLORS.invoice, bg: COLORS.invoiceBg, at: 316 },
    ],
  },
  {
    folder: "2026-11-20_仁和示例医院/",
    files: [
      { name: "胃镜检查报告.pdf", tag: "检查报告", color: COLORS.imaging, bg: COLORS.imagingBg, at: 356 },
      { name: "门诊电子票据_723.00元.pdf", tag: "电子票据", color: COLORS.invoice, bg: COLORS.invoiceBg, at: 394 },
    ],
  },
];

export const Scene05Collect: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone micro-stages across 610 frames (~20.3s):
  // 0..195: Login / SMS / FaceID -> Safe Pause for Human! (Verified at frame 140)
  // 195..430: Report open -> "在默认浏览器中打开" -> Download PDF -> transfer from phone to PC
  // 430..610: Delayed report -> logged to 待补采清单
  const isAuthStage = frame < 195;
  const authDone = frame >= 140;
  const isBrowserStage = frame >= 195 && frame < 430;
  const isMissingStage = frame >= 430;

  const phoneEnter = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const missingCardPop = spring({
    frame: Math.max(0, frame - 445),
    fps,
    config: { damping: 15, stiffness: 140 },
  });

  // Animated transfer dot moving from phone to PC folder tree during frames 225..415
  const transferLoop = ((frame - 225) % 45) / 45;
  const transferActive = frame >= 225 && frame <= 415;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, padding: "52px 72px 110px" }}>
      <StageBackground accentColor={COLORS.record} />

      <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column" }}>
        <SceneHeader
          stepTag="STEP 02 · 智能采集"
          title="本人完成登录 · 浏览器保存原件 · 自动传到电脑"
          subtitle="登录与验证交由本人操作 · 高清原件自动从手机上传到电脑按就诊归类"
          accentColor={COLORS.record}
        />

        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "420px 130px 1fr",
            gap: 16,
            alignItems: "center",
          }}
        >
          {/* LEFT: Smartphone walking through 3 real states */}
          <div
            style={{
              opacity: phoneEnter,
              transform: `translateY(${interpolate(phoneEnter, [0, 1], [24, 0])}px)`,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 386,
                height: 690,
                borderRadius: 42,
                backgroundColor: "#0f172a",
                padding: 13,
                boxShadow: "0 26px 60px rgba(15, 23, 42, 0.22)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 31,
                  backgroundColor: "#f8fafc",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Top App Header */}
                <div
                  style={{
                    backgroundColor: isBrowserStage ? "#ffffff" : "#ededed",
                    padding: "16px 20px",
                    borderBottom: `1px solid ${COLORS.borderLight}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontSize: 18, fontWeight: 800, color: COLORS.text }}>
                    {isAuthStage
                      ? "华东示例医院 · 公众号"
                      : isBrowserStage
                        ? "默认浏览器 · 报告下载"
                        : "仁和示例医院 · 报告查询"}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: isAuthStage
                        ? COLORS.record
                        : isBrowserStage
                          ? COLORS.brand
                          : COLORS.missing,
                      backgroundColor: isAuthStage
                        ? COLORS.recordBg
                        : isBrowserStage
                          ? COLORS.brandSoft
                          : COLORS.missingBg,
                      padding: "3px 10px",
                      borderRadius: 999,
                    }}
                  >
                    {isAuthStage ? "安全暂停" : isBrowserStage ? "PDF 直下" : "状态追踪"}
                  </span>
                </div>

                {/* STAGE A: Human-in-the-loop Login */}
                {isAuthStage && (
                  <div
                    style={{
                      flex: 1,
                      padding: 22,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      gap: 18,
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: authDone ? COLORS.successBg : COLORS.recordBg,
                        border: `2px solid ${authDone ? COLORS.success : COLORS.record}60`,
                        borderRadius: 20,
                        padding: 22,
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          width: 64,
                          height: 64,
                          borderRadius: "50%",
                          backgroundColor: "#ffffff",
                          margin: "0 auto 14px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {authDone ? (
                          <UserCheck size={34} color={COLORS.success} />
                        ) : (
                          <PauseCircle size={34} color={COLORS.record} />
                        )}
                      </div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 800,
                          color: authDone ? COLORS.success : COLORS.record,
                        }}
                      >
                        {authDone ? "本人已完成身份验证" : "Agent 已安全暂停"}
                      </div>
                      <div
                        style={{
                          fontSize: 15,
                          color: COLORS.textSecondary,
                          marginTop: 8,
                          lineHeight: 1.5,
                        }}
                      >
                        {authDone
                          ? "已获得医院会话，继续自动采集公开报告页"
                          : "检测到短信验证码 / 人脸识别\n请本人在手机上亲自操作登录"}
                      </div>
                    </div>

                    <div
                      style={{
                        backgroundColor: "#ffffff",
                        border: `1px solid ${COLORS.border}`,
                        borderRadius: 16,
                        padding: 18,
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                      }}
                    >
                      <div style={{ fontSize: 15, color: COLORS.muted }}>就诊人实名认证</div>
                      <div
                        style={{
                          padding: "10px 14px",
                          borderRadius: 10,
                          backgroundColor: COLORS.surfaceSoft,
                          fontSize: 16,
                          color: COLORS.text,
                          fontWeight: 600,
                        }}
                      >
                        就诊人：张明（示例数据）
                      </div>
                      <div
                        style={{
                          padding: "10px 14px",
                          borderRadius: 10,
                          backgroundColor: COLORS.surfaceSoft,
                          fontSize: 16,
                          color: COLORS.text,
                          fontFamily: MONO_FONT,
                        }}
                      >
                        短信验证码：{authDone ? "•••••• ✓" : "等待本人输入..."}
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE B: Open in System Browser & Download PDF */}
                {isBrowserStage && (
                  <div
                    style={{
                      flex: 1,
                      padding: 20,
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    }}
                  >
                    {/* Browser URL bar */}
                    <div
                      style={{
                        backgroundColor: COLORS.surfaceSoft,
                        borderRadius: 12,
                        padding: "10px 14px",
                        fontSize: 13,
                        fontFamily: MONO_FONT,
                        color: COLORS.muted,
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <Globe size={16} color={COLORS.brand} />
                      https://report.example-hosp.cn/pdf/0609
                    </div>

                    {/* Action pill: 微信右上角 -> 在默认浏览器打开 */}
                    <div
                      style={{
                        backgroundColor: COLORS.brandSoft,
                        border: `1.5px solid ${COLORS.brand}50`,
                        borderRadius: 14,
                        padding: "12px 16px",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        color: COLORS.brand,
                        fontSize: 15,
                        fontWeight: 700,
                      }}
                    >
                      <ExternalLink size={18} style={{ flexShrink: 0 }} />
                      <span style={{ whiteSpace: "nowrap" }}>「在默认浏览器打开」→ 保存原件</span>
                    </div>

                    {/* Simulated PDF Preview + Download Progress */}
                    <div
                      style={{
                        flex: 1,
                        backgroundColor: "#ffffff",
                        border: `1.5px solid ${COLORS.border}`,
                        borderRadius: 16,
                        padding: 18,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <FileText size={24} color={COLORS.lab} />
                          <div>
                            <div style={{ fontSize: 17, fontWeight: 800, color: COLORS.text }}>
                              血常规检验报告单.pdf
                            </div>
                            <div style={{ fontSize: 13, color: COLORS.muted }}>
                              高清原件 · 248 KB
                            </div>
                          </div>
                        </div>

                        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
                          {[
                            ["白细胞计数 WBC", "6.42 ×10⁹/L"],
                            ["血红蛋白 HGB", "146 g/L"],
                            ["血小板 PLT", "228 ×10⁹/L"],
                          ].map(([k, v]) => (
                            <div
                              key={k}
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                padding: "8px 12px",
                                borderRadius: 8,
                                backgroundColor: COLORS.bg,
                                fontSize: 14,
                              }}
                            >
                              <span style={{ color: COLORS.muted }}>{k}</span>
                              <span style={{ fontWeight: 700, color: COLORS.text }}>{v}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 13,
                            fontWeight: 700,
                            color: COLORS.success,
                            marginBottom: 6,
                          }}
                        >
                          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <Download size={15} /> 已保存到手机本地
                          </span>
                          <span>100%</span>
                        </div>
                        <div
                          style={{
                            height: 8,
                            borderRadius: 999,
                            backgroundColor: COLORS.successBg,
                            overflow: "hidden",
                          }}
                        >
                          <div style={{ width: "100%", height: "100%", backgroundColor: COLORS.success }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE C: Missing / Delayed Report Tracking */}
                {isMissingStage && (
                  <div
                    style={{
                      flex: 1,
                      padding: 22,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      gap: 18,
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: COLORS.missingBg,
                        border: `2px dashed ${COLORS.missing}`,
                        borderRadius: 18,
                        padding: 22,
                        textAlign: "center",
                      }}
                    >
                      <AlertTriangle size={38} color={COLORS.missing} style={{ marginBottom: 10 }} />
                      <div style={{ fontSize: 21, fontWeight: 800, color: COLORS.missing }}>
                        检测到延迟出具项目
                      </div>
                      <div style={{ fontSize: 15, color: COLORS.textSecondary, marginTop: 8, lineHeight: 1.5 }}>
                        「仁和示例医院 · 病理活检报告」
                        <br />
                        院方提示：检验审核中，预计 3 个工作日出具
                      </div>
                    </div>
                    <div
                      style={{
                        backgroundColor: "#ffffff",
                        border: `1.5px solid ${COLORS.border}`,
                        borderRadius: 14,
                        padding: 16,
                        fontSize: 15,
                        color: COLORS.textSecondary,
                        lineHeight: 1.55,
                      }}
                    >
                      <strong style={{ color: COLORS.text }}>自动记录：</strong>不打断当前整理，自动加入{" "}
                      <strong style={{ color: COLORS.missing }}>待补采清单</strong>，在档案页置顶提醒，下次一键补齐。
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* CENTER: Animated Phone -> PC Transfer Bridge */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              position: "relative",
            }}
          >
            <div
              style={{
                fontSize: 14,
                fontWeight: 800,
                color: transferActive ? COLORS.brand : COLORS.muted,
                backgroundColor: transferActive ? COLORS.brandSoft : COLORS.surface,
                border: `1.5px solid ${transferActive ? COLORS.brand : COLORS.border}`,
                padding: "6px 12px",
                borderRadius: 999,
                whiteSpace: "nowrap",
              }}
            >
              传到电脑
            </div>
            <div
              style={{
                width: 110,
                height: 6,
                borderRadius: 999,
                backgroundColor: COLORS.border,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {transferActive && (
                <div
                  style={{
                    position: "absolute",
                    left: `${transferLoop * 100 - 30}%`,
                    width: 44,
                    height: "100%",
                    borderRadius: 999,
                    background: `linear-gradient(90deg, transparent, ${COLORS.brand}, ${COLORS.lab})`,
                  }}
                />
              )}
            </div>
            <ArrowRight size={24} color={transferActive ? COLORS.brand : COLORS.muted} />
          </div>

          {/* RIGHT: Structured Local Archive + Missing Records Queue */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Folder Tree Card */}
            <div
              style={{
                backgroundColor: COLORS.surface,
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: 20,
                padding: "24px 28px",
                boxShadow: "0 14px 36px rgba(15, 23, 42, 0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 18,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <FolderTree size={26} color={COLORS.brand} />
                  <span style={{ fontSize: 23, fontWeight: 800, color: COLORS.text }}>
                    电脑端原件归档目录（按「日期 + 医院」自动归类）
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: COLORS.muted,
                    backgroundColor: COLORS.surfaceSoft,
                    padding: "4px 12px",
                    borderRadius: 8,
                  }}
                >
                  我的电脑 · 医疗档案原件
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {FILES_TREE.map((group) => (
                  <div
                    key={group.folder}
                    style={{
                      backgroundColor: COLORS.bg,
                      borderRadius: 14,
                      padding: "14px 18px",
                      border: `1px solid ${COLORS.borderLight}`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 700,
                        color: COLORS.text,
                        marginBottom: 10,
                      }}
                    >
                      📁 {group.folder}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {group.files.map((file) => {
                        const pop = spring({
                          frame: Math.max(0, frame - file.at),
                          fps,
                          config: { damping: 16, stiffness: 170 },
                        });
                        const arrived = frame >= file.at;
                        return (
                          <div
                            key={file.name}
                            style={{
                              opacity: arrived ? pop : 0.28,
                              transform: `translateX(${arrived ? interpolate(pop, [0, 1], [-18, 0]) : 0}px)`,
                              backgroundColor: COLORS.surface,
                              border: `1px solid ${arrived ? file.color + "45" : COLORS.borderLight}`,
                              borderLeft: `4px solid ${file.color}`,
                              borderRadius: 10,
                              padding: "9px 14px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              <span
                                style={{
                                  fontSize: 13,
                                  fontWeight: 700,
                                  color: file.color,
                                  backgroundColor: file.bg,
                                  padding: "2px 10px",
                                  borderRadius: 999,
                                }}
                              >
                                {file.tag}
                              </span>
                              <span
                                style={{
                                  fontSize: 16,
                                  color: COLORS.text,
                                  fontWeight: 600,
                                }}
                              >
                                {file.name}
                              </span>
                            </div>
                            <span
                              style={{
                                fontSize: 14,
                                fontWeight: 700,
                                color: arrived ? COLORS.success : COLORS.muted,
                                display: "flex",
                                alignItems: "center",
                                gap: 6,
                              }}
                            >
                              {arrived ? (
                                <>
                                  <CheckCircle2 size={16} /> 已传到电脑
                                </>
                              ) : (
                                "等待传输..."
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Missing Records Tracking Card */}
            <div
              style={{
                opacity: frame >= 440 ? missingCardPop : 0.35,
                transform: `translateY(${frame >= 440 ? interpolate(missingCardPop, [0, 1], [16, 0]) : 0}px)`,
                backgroundColor: frame >= 440 ? COLORS.missingBg : COLORS.surface,
                border: `2px dashed ${frame >= 440 ? COLORS.missing : COLORS.border}`,
                borderRadius: 16,
                padding: "16px 22px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <ShieldAlert size={26} color={COLORS.missing} />
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.missing }}>
                    待补采清单（未出报告不错过）
                  </div>
                  <div style={{ fontSize: 15, color: COLORS.textSecondary, marginTop: 2 }}>
                    2026-11-20 · 仁和示例医院 · 病理活检报告 · 院方出具中，待复查补齐
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: COLORS.missing,
                  backgroundColor: "#ffffff",
                  padding: "6px 14px",
                  borderRadius: 8,
                  border: `1px solid ${COLORS.missing}50`,
                }}
              >
                待补采
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
