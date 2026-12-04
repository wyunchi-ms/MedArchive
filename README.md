# MedArchive — 医疗资料归档 Skill

一个供通用 Agent 使用的医疗资料归档 Skill：通过电脑连接手机（安卓 ADB / 鸿蒙 HDC）或浏览器，协助整理散落在各医院微信公众号、小程序、电子票夹中的**检验报告、检查报告、门诊/住院病历与电子发票**，保留原件并数字化提取，最终生成离线可交互的 **HTML 医疗档案**（支持按就医聚合的时间轴视图 + 类 Excel 列筛选表格与发票统计）。

- **Skill 指令文件**：[`.agents/skills/medical-record-archive/SKILL.md`](.agents/skills/medical-record-archive/SKILL.md)
- **离线 HTML 模板**：[`.agents/skills/medical-record-archive/assets/archive-template.html`](.agents/skills/medical-record-archive/assets/archive-template.html)
- **演示视频源码（Remotion）**：[`video/`](video/)

## 演示视频

https://github.com/user-attachments/assets/c722b3e9-e2c0-460d-adaa-c6451065d172

> 2 分钟快速了解多 Agent 适配、从手机到电脑的整理流程，以及纯离线时间轴与类 Excel 表格效果（演示中均为虚构示例数据）。

---

## 目录

1. [第一步：手机开启开发者模式与 USB 调试](#第一步手机开启开发者模式与-usb-调试)
2. [第二步：电脑安装 ADB（安卓）或 HDC（鸿蒙）](#第二步电脑安装-adb安卓或-hdc鸿蒙)
3. [第三步：连接手机并验证](#第三步连接手机并验证)
4. [第四步：将 Skill 安装到常用 Agent](#第四步将-skill-安装到常用-agent)
5. [第五步：开始使用](#第五步开始使用)
6. [产出物与隐私说明](#产出物与隐私说明)

---

## 第一步：手机开启开发者模式与 USB 调试

### 安卓手机（含 HarmonyOS 4 及更早版本）

1. **开启开发者模式**：
   - 打开手机 **设置 → 关于手机**。
   - 连续点击 **版本号** 7 次，直到提示“您已处于开发者模式”（需输入锁屏密码）。
   - 常见品牌入口差异：
     - **小米 / 红米（HyperOS / MIUI）**：`设置 → 我的设备 → 全部参数与信息` → 连续点击 **OS 版本 / MIUI 版本**。
     - **三星**：`设置 → 关于手机 → 软件信息` → 连续点击 **编译编号**。
     - **OPPO / 一加 / realme**：`设置 → 关于本机 → 版本信息` → 连续点击 **版本号**。
     - **华为 / 荣耀（HarmonyOS 4 及以前 / MagicOS）**：`设置 → 关于手机` → 连续点击 **版本号**。
2. **开启 USB 调试**：
   - 返回 **设置 → 系统 / 更多设置 → 开发者选项**。
   - 打开 **USB 调试**。
3. **品牌额外开关（强烈建议开启，避免 Agent 无法点击屏幕）**：
   - **小米 / 红米**：在开发者选项中同时打开 **USB 调试（安全设置）**。
   - **OPPO / 一加 / vivo**：开启 **禁止权限监控**（或允许模拟点击相关开关）。
   - **华为 / 荣耀**：建议同时开启 **仅充电模式下允许 ADB 调试**。

### 纯血鸿蒙手机（HarmonyOS 5 / NEXT 及以上）

1. **开启开发者模式**：
   - 打开 **设置 → 关于本机**，连续点击 **软件版本** 7 次（或在 **设置 → 系统 → 开发者选项** 中直接打开开发者模式开关），按提示输入锁屏密码并重启设备。
2. **开启 USB 调试**：
   - 重启后进入 **设置 → 系统 → 开发者选项**，开启 **USB 调试**（如需无线连接，也可在同一页面开启 **无线调试**）。

---

## 第二步：电脑安装 ADB（安卓）或 HDC（鸿蒙）

> **工具名称说明**：安卓手机（以及 HarmonyOS 4 及更早版本）使用 **`adb`**（Android Debug Bridge）；纯血鸿蒙（HarmonyOS 5 / NEXT+）对应的官方调试工具名为 **`hdc`**（HarmonyOS Device Connector，常被口语称为 `hdb`）。

### 安装 ADB（安卓）

- **Windows（推荐 winget）**：
  ```powershell
  winget install Google.PlatformTools
  ```
  或手动下载 Google 官方 [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools)，解压到如 `C:\platform-tools`，并将该路径添加到系统环境变量 `PATH` 中。
- **macOS（Homebrew）**：
  ```bash
  brew install android-platform-tools
  ```
- **验证安装**（新开终端窗口执行）：
  ```bash
  adb version
  ```

### 安装 HDC（纯血鸿蒙）

1. 前往华为开发者官网下载 [Command Line Tools for HarmonyOS](https://developer.huawei.com/consumer/cn/download/command-line-tools-for-hmos)（如果你已安装 DevEco Studio，则已内置，无需重复下载）。
2. 解压后，`hdc` 可执行文件位于：
   ```text
   command-line-tools/sdk/default/openharmony/toolchains/
   ```
3. 将该 `toolchains` 目录添加到系统环境变量 `PATH`（如需单独拷贝 `hdc`，需把同目录下的 `libusb_shared` 依赖文件一并复制）。
4. **验证安装**（新开终端窗口执行）：
   ```bash
   hdc -v
   ```

---

## 第三步：连接手机并验证

### 方式一：USB 数据线连接（推荐，稳定且拉取原件快）

1. 用**支持数据传输**的 USB 线连接手机和电脑（部分充电线无数据线芯，无法识别）。
2. 解锁手机屏幕；若弹出 USB 用途选择，选 **传输文件（MTP）** 即可。
3. 在电脑终端运行验证命令：
   - **安卓**：
     ```bash
     adb devices
     ```
     手机会弹出“允许 USB 调试吗？”对话框，勾选“一律允许”并点击 **允许**。终端输出类似如下内容即连接成功：
     ```text
     List of devices attached
     R5CW123456X    device
     ```
     > 如果状态显示 `unauthorized`，请重新插拔数据线并在手机屏幕上点“允许”。
   - **纯血鸿蒙**：
     ```bash
     hdc list targets
     ```
     在手机弹出的授权框中点击 **允许**。输出设备序列号即连接成功（若显示 `[Empty]`，请检查数据线或重新开关 USB 调试）。

### 方式二：无线调试（可选，同一 Wi-Fi 下使用）

- **安卓（Android 11+）**：在手机 `开发者选项 → 无线调试` 中开启后：
  ```bash
  adb pair <手机IP>:<配对端口>   # 按提示输入手机上显示的 6 位配对码
  adb connect <手机IP>:<连接端口>
  adb devices
  ```
- **纯血鸿蒙**：在手机 `开发者选项 → 无线调试` 中开启后查看 `IP:端口`：
  ```bash
  hdc tconn <手机IP>:<端口>      # 返回 Connect OK 表示成功
  hdc list targets
  ```

---

## 第四步：将 Skill 安装到常用 Agent

> **前提提示**：操控手机（执行 `adb`/`hdc`）、拉取 PDF 原件、本地 OCR 与生成 HTML 均需要 Agent 具备**本地终端与文件读写权限**。请使用各产品的**桌面客户端 / CLI / IDE 扩展**；纯网页聊天版或手机 App 版通常无法直接控制本地电脑和手机。

### 通用快捷安装（推荐）

如果你的电脑已安装 Node.js，可使用通用的 `skills` CLI 一键安装到全局技能目录（适配 Codex / ChatGPT 桌面端 / WorkBuddy / 豆包桌面端 / Claude Code / Copilot CLI 等）：

```bash
npx skills add wyunchi-ms/MedArchive --skill medical-record-archive -g
```

若不便使用命令，也可直接下载本仓库，将 `.agents/skills/medical-record-archive` **整个文件夹**（包含 `SKILL.md` 与 `assets/archive-template.html`）复制到对应 Agent 的技能目录。

---

### 1. ChatGPT / OpenAI Codex（ChatGPT 桌面端、Codex CLI、IDE 插件）

ChatGPT 桌面端、Codex CLI 与 Codex IDE 扩展共享同一套 Skill 目录：

- **项目级目录**：`<你的项目>/.agents/skills/medical-record-archive/`
- **用户全局目录**：`~/.agents/skills/medical-record-archive/`（Windows 为 `C:\Users\<用户名>\.agents\skills\medical-record-archive\`）

**安装方式（任选其一）**：
1. 终端执行 `npx skills add wyunchi-ms/MedArchive --skill medical-record-archive -g`。
2. 在 Codex 中直接调用内置的 `$skill-installer`，让它从 `wyunchi-ms/MedArchive` 安装 `medical-record-archive`。
3. 手动把本仓库的 `.agents/skills/medical-record-archive` 文件夹复制到 `~/.agents/skills/`。

**使用方式**：
- 在 **ChatGPT 桌面端** 中输入 `@` 选择 `medical-record-archive`。
- 在 **Codex CLI / IDE 插件** 中输入 `/skills` 查看，或直接输入 `$medical-record-archive` 触发。

---

### 2. WorkBuddy（腾讯）

WorkBuddy 原生兼容 `SKILL.md` 技能目录格式，默认读取 `~/.workbuddy/skills/`：

- **Windows 路径**：`C:\Users\<用户名>\.workbuddy\skills\medical-record-archive\`
- **macOS 路径**：`~/.workbuddy/skills/medical-record-archive/`

**安装方式（任选其一）**：
1. 手动复制本仓库中的 `.agents/skills/medical-record-archive` 整个文件夹到 `~/.workbuddy/skills/medical-record-archive/`（确保该目录下直接包含 `SKILL.md` 和 `assets/`）。
2. 若使用命令行安装工具，可指定安装到全局技能目录并在 WorkBuddy 中刷新/新建会话。

**使用方式**：新开对话后直接说医疗归档需求（例如“帮我用手机整理医院的报告和发票”），WorkBuddy 会自动匹配并加载该 Skill。

---

### 3. 豆包（Doubao 电脑客户端）

- **版本要求**：需使用 **豆包 PC 桌面客户端**（专业版，切换到 **办公任务** 模式并完成本地电脑操作授权；豆包网页版和手机版不支持本地 Skill 与设备控制）。
- **安装方式**：
  1. 将 `medical-record-archive` 文件夹放入全局 Agent Skills 目录（`~/.agents/skills/medical-record-archive/`，或通过上述 `npx skills add` 全局安装），豆包办公任务模式会自动扫描识别已安装的全局 Skill。
  2. 如果客户端提供“技能 / Skill 导入”入口，也可以直接选择本地 `medical-record-archive` 文件夹导入。
  3. 若当前版本暂未自动识别目录，可在“办公任务”对话中直接把本仓库的 `SKILL.md` 路径或内容发给豆包，让其按其中的流程执行。

---

### 4. GitHub Copilot CLI / Claude Code / Cursor 等

- **GitHub Copilot CLI**：在本仓库目录下直接启动即可自动发现 `.agents/skills/medical-record-archive`；全局使用可复制到 `~/.copilot/skills/medical-record-archive/`。
- **Claude Code**：复制到 `~/.claude/skills/medical-record-archive/` 或项目内 `.claude/skills/medical-record-archive/`。
- **Cursor / 其他支持 Agent Skills 标准的工具**：复制到项目 `.agents/skills/` 或对应用户级 skills 目录。

---

## 第五步：开始使用

连接好手机并装好 Skill 后，在 Agent 对话中直接给出明确指令即可。例如：

> 帮我整理本人 2026 年在仁济医院和新华医院公众号里的检验报告、检查报告、门诊病历和电子发票。先检查你能否访问本地目录和已连接的手机；需要登录、刷脸或输入验证码时请暂停交给我操作。归档目录放在 `D:\MedArchive-data`。

典型协作流程：
1. **环境检查**：Agent 检测 `adb`/`hdc` 连接状态、归档目录与本地 PDF/OCR 工具。
2. **人工介入登录**：遇到医院公众号/小程序登录、短信验证码、人脸识别或电子票夹授权时，Agent 会暂停让你在手机上操作。
3. **自动采集与拉取原件**：优先通过手机浏览器下载 PDF/原图后用 `adb pull` / `hdc file recv` 拉回电脑，保留原始文件并记录未出结果/跳过的 `missing_records`。
4. **本地数字化与核对**：提取文字或本地 OCR，自动校验电子发票分项金额之和是否等于总计，不确定项标出供人工复核。
5. **生成离线报告**：套用 `assets/archive-template.html` 生成单文件离线 `index.html`（以及 `archive.json` 与可选 SQLite 索引）。

---

## 产出物与隐私说明

### 产出物

- **原始文件**：按人员 / 日期 / 医院分类存放的 PDF、图片等原件（与 HTML 放在同一归档根目录下，整体备份即可随时打开）。
- **结构化数据**：`archive.json`（含原件相对路径、提取字段、发票金额校验与待补采清单）及可选的本地 `archive.sqlite`。
- **离线交互式 HTML（`index.html`）**：
  - 零外部依赖、纯离线打开，不加载外网脚本或字体。
  - **总览时间轴**：按就医（日期 + 医院）聚合病历、检查、检验、发票与待补采，不同类型用不同颜色区分。
  - **分类型时间轴 Tab**：门诊病历 / 检查报告 / 检验报告 / 电子票据 / 待补采独立视图。
  - **一键切换 Excel 表格模式**：支持类 Excel 列头多选筛选、日期/金额区间过滤、排序、发票按医院分组实时汇总与本地 CSV 导出；所有原件链接均在新窗口打开。

### 隐私与边界

- **本地数据边界**：建议将归档目录设为**不自动云同步、非共享**的本地目录。
- **云端模型数据流**：即使原件保存在本地，部分 Agent 在读取文件内容、截图或命令输出时仍可能把数据发送到云端模型服务。处理敏感医疗记录前，请确认所用 Agent 的隐私政策与数据流向；如有顾虑，请优先选用纯本地模型方案。
- **仓库定位**：本仓库提供中文版 Skill 指令与离线 HTML 模板，**不内置** ADB/HDC、OCR 程序或自动登录/破解脚本，实际操作严格受限于用户授权与本机环境。

