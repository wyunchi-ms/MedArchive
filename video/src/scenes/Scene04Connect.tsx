import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CheckCircle2, FolderOpen, Terminal, Usb, Wifi } from "lucide-react";
import { COLORS, FONT_FAMILY, MONO_FONT } from "../theme";
import { SceneHeader, StageBackground } from "../components/Chrome";

const typeChars = (text: string, frame: number, startFrame: number, charsPerFrame = 0.85) => {
  const n = Math.max(0, Math.floor((frame - startFrame) * charsPerFrame));
  return text.slice(0, n);
};

export const Scene04Connect: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneEnter = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const termEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // Phone UI states across 345 frames (11.5s):
  // 0..85: Toggle USB debugging ON
  // 85..175: Authorization dialog appears -> user taps 允许 at frame 145
  // 175+: Connected badge!
  const toggleOn = frame >= 38;
  const dialogShow = frame >= 92 && frame < 172;
  const tappingAllow = frame >= 140 && frame < 160;
  const authorized = frame >= 172;

  const dialogPop = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const dirEnter = spring({
    frame: Math.max(0, frame - 242),
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const cmd1 = "adb devices";
  const cmd2 = "hdc list targets";

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, padding: "52px 72px 110px" }}>
      <StageBackground accentColor={COLORS.brand} />

      <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column" }}>
        <SceneHeader
          stepTag="STEP 01 · 设备就绪"
          title="开启 USB 调试，电脑一键连接手机"
          subtitle="同时支持安卓 ADB 与纯血鸿蒙 HDC（有线 / 无线调试）"
          accentColor={COLORS.brand}
        />

        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "470px 1fr",
            gap: 44,
            alignItems: "center",
          }}
        >
          {/* LEFT: Stylized Smartphone */}
          <div
            style={{
              opacity: phoneEnter,
              transform: `translateY(${interpolate(phoneEnter, [0, 1], [28, 0])}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: 390,
                height: 700,
                borderRadius: 44,
                backgroundColor: "#0f172a",
                padding: 14,
                boxShadow: "0 28px 64px rgba(15, 23, 42, 0.24)",
                position: "relative",
              }}
            >
              {/* Screen */}
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 32,
                  backgroundColor: "#f8fafc",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                }}
              >
                {/* Status bar */}
                <div
                  style={{
                    height: 44,
                    padding: "0 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 15,
                    fontWeight: 700,
                    color: COLORS.text,
                    backgroundColor: "#ffffff",
                  }}
                >
                  <span>09:41</span>
                  <div style={{ width: 74, height: 18, borderRadius: 999, backgroundColor: "#0f172a" }} />
                  <span style={{ display: "flex", alignItems: "center", gap: 6, color: COLORS.brand }}>
                    <Usb size={16} /> USB
                  </span>
                </div>

                {/* Settings header */}
                <div
                  style={{
                    padding: "16px 22px 14px",
                    backgroundColor: "#ffffff",
                    borderBottom: `1px solid ${COLORS.borderLight}`,
                  }}
                >
                  <div style={{ fontSize: 13, color: COLORS.muted }}>设置 › 系统 › 开发者选项</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: COLORS.text, marginTop: 4 }}>
                    开发者选项
                  </div>
                </div>

                {/* Toggle rows */}
                <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    { label: "USB 调试", sub: "连接电脑后允许 ADB / HDC 调试", on: toggleOn },
                    { label: "USB 调试（安全设置）", sub: "允许模拟点击与页面切换", on: frame >= 70 },
                    { label: "无线调试（可选）", sub: "同一 Wi-Fi 免线配对连接", on: false },
                  ].map((row) => (
                    <div
                      key={row.label}
                      style={{
                        backgroundColor: "#ffffff",
                        borderRadius: 16,
                        padding: "16px 18px",
                        border: `1.5px solid ${row.on ? COLORS.brand + "55" : COLORS.borderLight}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12,
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.text }}>
                          {row.label}
                        </div>
                        <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 3 }}>{row.sub}</div>
                      </div>
                      {/* Toggle Pill */}
                      <div
                        style={{
                          width: 52,
                          height: 30,
                          borderRadius: 999,
                          backgroundColor: row.on ? COLORS.brand : "#cbd5e1",
                          padding: 3,
                          display: "flex",
                          justifyContent: row.on ? "flex-end" : "flex-start",
                          flexShrink: 0,
                        }}
                      >
                        <div
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            backgroundColor: "#ffffff",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                          }}
                        />
                      </div>
                    </div>
                  ))}

                  {/* OS Support Pills */}
                  <div
                    style={{
                      marginTop: 8,
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: COLORS.successBg,
                        color: COLORS.success,
                        borderRadius: 12,
                        padding: "10px 12px",
                        fontSize: 14,
                        fontWeight: 700,
                        textAlign: "center",
                      }}
                    >
                      Android / HMOS 4
                      <div style={{ fontSize: 12, fontWeight: 500, marginTop: 2 }}>工具：adb</div>
                    </div>
                    <div
                      style={{
                        backgroundColor: COLORS.brandSoft,
                        color: COLORS.brand,
                        borderRadius: 12,
                        padding: "10px 12px",
                        fontSize: 14,
                        fontWeight: 700,
                        textAlign: "center",
                      }}
                    >
                      HarmonyOS 5+
                      <div style={{ fontSize: 12, fontWeight: 500, marginTop: 2 }}>工具：hdc</div>
                    </div>
                  </div>
                </div>

                {/* Connected status pill at bottom */}
                {authorized && (
                  <div
                    style={{
                      margin: "auto 18px 20px",
                      padding: "14px 18px",
                      borderRadius: 16,
                      backgroundColor: COLORS.successBg,
                      border: `1.5px solid ${COLORS.success}60`,
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      color: COLORS.success,
                      fontSize: 17,
                      fontWeight: 800,
                    }}
                  >
                    <CheckCircle2 size={24} /> 已授权电脑调试连接
                  </div>
                )}

                {/* Authorization Dialog Overlay */}
                {dialogShow && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(15, 23, 42, 0.48)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: 24,
                    }}
                  >
                    <div
                      style={{
                        transform: `scale(${interpolate(dialogPop, [0, 1], [0.88, 1])})`,
                        opacity: dialogPop,
                        backgroundColor: "#ffffff",
                        borderRadius: 22,
                        padding: 24,
                        width: "100%",
                        boxShadow: "0 20px 44px rgba(0,0,0,0.3)",
                      }}
                    >
                      <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.text }}>
                        允许 USB 调试吗？
                      </div>
                      <div style={{ fontSize: 14, color: COLORS.muted, marginTop: 8, lineHeight: 1.5 }}>
                        这台电脑的 RSA 密钥指纹：
                        <br />
                        <span style={{ fontFamily: MONO_FONT, color: COLORS.textSecondary }}>
                          9A:4F:2C:...:7E:18
                        </span>
                      </div>
                      <div
                        style={{
                          marginTop: 14,
                          fontSize: 14,
                          color: COLORS.text,
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span
                          style={{
                            width: 18,
                            height: 18,
                            borderRadius: 4,
                            backgroundColor: COLORS.brand,
                            color: "#fff",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          ✓
                        </span>
                        一律允许使用这台计算机进行调试
                      </div>
                      <div
                        style={{
                          marginTop: 20,
                          display: "flex",
                          justifyContent: "flex-end",
                          gap: 12,
                        }}
                      >
                        <div
                          style={{
                            padding: "8px 18px",
                            borderRadius: 10,
                            color: COLORS.muted,
                            fontSize: 16,
                            fontWeight: 700,
                          }}
                        >
                          取消
                        </div>
                        <div
                          style={{
                            padding: "8px 22px",
                            borderRadius: 10,
                            backgroundColor: tappingAllow ? COLORS.brandDark : COLORS.brand,
                            color: "#ffffff",
                            fontSize: 16,
                            fontWeight: 800,
                            position: "relative",
                            transform: `scale(${tappingAllow ? 0.93 : 1})`,
                          }}
                        >
                          允许
                          {tappingAllow && (
                            <div
                              style={{
                                position: "absolute",
                                inset: -8,
                                borderRadius: 16,
                                border: `3px solid ${COLORS.brand}`,
                                opacity: 0.7,
                              }}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Terminal + Archive Directory Initialization */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              opacity: termEnter,
              transform: `translateY(${interpolate(termEnter, [0, 1], [24, 0])}px)`,
            }}
          >
            {/* Dark Terminal Window */}
            <div
              style={{
                backgroundColor: COLORS.termBg,
                borderRadius: 20,
                border: `1.5px solid ${COLORS.termBorder}`,
                boxShadow: "0 22px 48px rgba(15, 23, 42, 0.18)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  backgroundColor: COLORS.termHeader,
                  padding: "14px 20px",
                  borderBottom: `1px solid ${COLORS.termBorder}`,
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
                    color: COLORS.termMuted,
                    fontSize: 15,
                    fontFamily: MONO_FONT,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <Terminal size={16} /> Agent Local Environment Check
                </div>
                <div style={{ width: 48 }} />
              </div>

              <div
                style={{
                  padding: "26px 30px",
                  fontFamily: MONO_FONT,
                  fontSize: 20,
                  lineHeight: 1.75,
                  color: COLORS.termText,
                  minHeight: 330,
                }}
              >
                <div>
                  <span style={{ color: COLORS.termGreen }}>PS D:\MedArchive&gt;</span>{" "}
                  <span>{typeChars(cmd1, frame, 55, 0.75)}</span>
                </div>

                {frame >= 80 && (
                  <div style={{ color: COLORS.termMuted, marginTop: 4 }}>
                    List of devices attached
                    <br />
                    <span style={{ color: authorized ? COLORS.termGreen : COLORS.termAmber }}>
                      R5CW882910X{"      "}
                      {authorized ? "device  ✓ (已授权就绪)" : "unauthorized  (等待手机确认...)"}
                    </span>
                  </div>
                )}

                {frame >= 188 && (
                  <div style={{ marginTop: 18 }}>
                    <span style={{ color: COLORS.termGreen }}>PS D:\MedArchive&gt;</span>{" "}
                    <span>{typeChars(cmd2, frame, 192, 0.85)}</span>
                  </div>
                )}

                {frame >= 218 && (
                  <div style={{ color: COLORS.termCyan, marginTop: 4 }}>
                    23A0124800192{"    "}connected (HarmonyOS HDC 就绪)
                  </div>
                )}

                {frame >= 278 && (
                  <div style={{ color: COLORS.termMuted, marginTop: 18, fontSize: 17 }}>
                    <span style={{ color: COLORS.termGreen }}>[OK]</span> 检测到 Python / 本地 OCR / SQLite 工具链就绪
                  </div>
                )}
              </div>
            </div>

            {/* Archive Workspace Card */}
            <div
              style={{
                opacity: dirEnter,
                transform: `translateY(${interpolate(dirEnter, [0, 1], [18, 0])}px)`,
                backgroundColor: COLORS.surface,
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: 20,
                padding: "24px 28px",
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
                  <FolderOpen size={26} color={COLORS.brand} />
                  <span style={{ fontSize: 22, fontWeight: 800, color: COLORS.text }}>
                    确认归档根目录（建议非云同步本地目录）
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: COLORS.success,
                    backgroundColor: COLORS.successBg,
                    padding: "4px 12px",
                    borderRadius: 999,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Wifi size={14} /> 纯本地存储
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 14,
                  fontFamily: MONO_FONT,
                }}
              >
                {[
                  { name: "originals/", desc: "原始 PDF / 图片", color: COLORS.brand },
                  { name: "archive.sqlite", desc: "本地关系数据库", color: COLORS.record },
                  { name: "archive.json", desc: "结构化提取数据", color: COLORS.lab },
                  { name: "index.html", desc: "单文件离线档案", color: COLORS.success },
                ].map((f) => (
                  <div
                    key={f.name}
                    style={{
                      backgroundColor: COLORS.surfaceSoft,
                      borderRadius: 12,
                      padding: "14px 16px",
                      borderTop: `3.5px solid ${f.color}`,
                    }}
                  >
                    <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.text }}>{f.name}</div>
                    <div
                      style={{
                        fontSize: 14,
                        color: COLORS.muted,
                        fontFamily: FONT_FAMILY,
                        marginTop: 4,
                      }}
                    >
                      {f.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
