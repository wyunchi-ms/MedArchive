# Medical Record Archive Skill

一个供通用 Agent 使用的医疗资料归档 Skill：协助用户从医院公众号、小程序或网页收集本人或获授权管理的报告、发票和病历，保留原件，并整理数字化结果。

**Skill 文件：** [`.agents/skills/medical-record-archive/SKILL.md`](.agents/skills/medical-record-archive/SKILL.md)
**离线 HTML 模板：** [`.agents/skills/medical-record-archive/assets/archive-template.html`](.agents/skills/medical-record-archive/assets/archive-template.html)

## 如何使用

这是一个带 YAML 元信息的 `SKILL.md` 指令文件，不绑定某个 Agent 产品。项目内的 `.agents\skills` 可被 Copilot CLI 和 Codex 发现；其他产品的功能、版本和接入方式可能不同，请以各产品当前文档为准：

1. 如果产品支持导入或安装 `SKILL.md`，按其说明导入整个 `medical-record-archive` 文件夹。
2. 如果产品支持自定义指令或项目文件，但不支持 Skill，可将 `SKILL.md` 内容提供给 Agent 作为任务指令。
3. 如果产品只是普通聊天界面，指令仍可用于指导人工操作，但不能因此自动获得电脑、手机、浏览器或本地文件权限。不要把医疗资料粘贴到云端聊天中，除非了解并同意其数据处理方式。

例如，加载 Skill 后可以说：

> 帮我整理本人在某医院公众号里的检验报告。先检查你能否访问我的电脑和已连接手机；登录或身份验证时由我操作。请先向我确认归档目录。

## 运行条件

- **本地文件访问**：Agent 需要经用户授权读写电脑上的归档目录，才能保存原件、索引和 HTML。建议选择不自动同步、非共享的目录。
- **设备与浏览器**：自动操作手机需要设备连接、调试授权以及 Agent 实际可用的控制工具；安卓可用 ADB，支持的鸿蒙设备可用 HDC。仅有 ADB/HDC 并不保证能操作所有页面或读取微信私有文件。网页能否在电脑打开也取决于医院服务及登录会话。
- **数字化**：文本提取或 OCR 需要可用的本地工具；Skill 本身不提供 OCR 程序。提取结果须与原件对应，不确定项需要人工核对。
- **隐私**：即使文件留在本地，某些 Agent 仍会把读取到的文件、截图或工具输出发送给远程模型。开始前应确认产品的数据流；未经明确同意，不发送医疗内容。无法确认或保证时，应使用可验证的纯本地方案，或停止处理敏感内容。

## 产出

使用支持相应操作的 Agent 时，预期保留原件，按人员、时间、医院归档，另存带来源和待核对项的提取结果，并生成包含内嵌 JSON 的离线交互式 HTML。原件通常在 HTML 旁的目录中，因此需要一起保存或复制；SQLite 可作为可选的本地索引。

本仓库提供中文版 Skill 指令及离线 HTML 模板（支持按就医聚合的总览时间轴、分类型彩色时间轴 Tab，以及一键切换类 Excel 列筛选表格、实时发票汇总统计、新窗口打开原件与本地 CSV 导出），**尚未内置设备控制、OCR 或 SQLite 生成程序**，实际采集与提取能力取决于所用 Agent 和本地环境。
