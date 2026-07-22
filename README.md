# Etch Alarm Finder

Etch Alarm Finder 是一个纯前端刻蚀机 Alarm 电子手册。它不连接真实设备、不控制设备，也不需要账号、后端或数据库服务器。

## V1.0 功能

- Alarm Code、中英文名称、故障现象与部件搜索
- Fuse.js 模糊搜索与中英文同义词扩展
- 16 个系统模块分类入口
- 80 条高质量通用训练 Alarm（Generic Training）
- Alarm 含义、触发条件、影响、原因、排查步骤、恢复建议、参数、部件与相关 Alarm
- Critical / Emergency Alarm 顶部安全警告
- LocalStorage 收藏与最近浏览（最多 20 条）
- 深色 / 浅色模式
- 桌面端与移动端响应式布局

## 启动

需要 Node.js 22.13 或更高版本。

```bash
npm install
npm run dev
```

打开终端显示的本地地址（通常为 `http://localhost:3000`）。

## 构建

```bash
npm run build
```

类型检查：

```bash
npm run typecheck
```

## 数据目录

Alarm 数据位于 `data/alarms/`，每个模块使用独立 JSON 文件：

```text
data/
├── alarms/
│   ├── vacuum.json
│   ├── gas.json
│   ├── rf.json
│   ├── matching-network.json
│   └── ...
├── categories.json
└── synonyms.json
```

新增 Alarm 时请遵循 `types/alarm.ts` 中的统一类型，并确保：

- 不填写虚构的具体厂商 Alarm Code；
- 不虚构固定阈值，阈值以设备配置、Recipe 和厂商手册为准；
- 至少提供 3 个可能原因、4 个排查步骤与 3 个恢复建议；
- `verificationStatus` 使用 `Generic Training`；
- 不提供绕过 Interlock、安全保护或未经授权维修的步骤。

## 本地存储

- 收藏：`etch_alarm_favorites`
- 最近浏览：`etch_alarm_history`
- 主题：`etch_alarm_theme`

所有数据只保存在当前浏览器中。

## 安全声明

本项目内容仅用于学习和故障排查参考，不替代设备厂商手册、厂内 SOP、EHS 规定和工程师现场判断。涉及危险气体、高压、RF、电气、真空腔体或机械运动部件时，请按照授权流程和安全规范操作。
