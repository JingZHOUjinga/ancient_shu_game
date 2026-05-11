# 古蜀神谕：碎片之章

一款基于古蜀金沙文明的互动推理解谜游戏。在神秘的古蜀宫廷与遗迹中，运用智慧与秘术，揭露阴谋，收集通天神树碎片，重铸神权。

## 在线体验

🎮 **GitHub Pages**：https://jingzhoujinga.github.io/ancient_shu_game/

## 游戏简介

> 蚕丛祭司长死于密室，水渍滑腻、青铜短剑蛇形盘绕。十三秘术、七片碎片、一桩政变之谜——与"外来者"一同揭破阴谋。

### 核心玩法

- **13 项秘术**：每项秘术对应一种调查手段（外来者特权、净水鉴别、水道调查、间谍识别、宫廷验证等）
- **7 片神树碎片**：破解案件收集碎片，重铸通天神树
- **多章节推进**：从祭祀现场到宫廷暗流到水道迷踪，层层深入
- **线索收集与推理**：调查场景、审讯角色、质疑谎言、连线推理
- **档案卡断案**：最终提交推理结论，揭晓真相

### 游戏数据

| 维度 | 数量 |
|------|------|
| 章节 | 7 章 |
| 案件 | 13 件 |
| 秘术技能 | 13 项 |
| 神树碎片 | 7 片 |
| 角色 NPC | 5+ 人 |

## 技术架构

- **纯前端 SPA**：原生 JavaScript，无框架依赖
- **DaisyUI + Tailwind CSS**：dracula 主题，响应式布局
- **数据驱动**：叙事内容与游戏引擎完全解耦
- **本地存储**：localStorage 自动保存游戏进度

### 项目结构

```
├── index.html          # 入口页面
├── css/
│   └── style.css       # 古蜀暗夜主题样式
└── js/
    ├── app.js          # 应用入口 + 分享功能
    ├── data.js         # 碎片、技能、章节、案件数据
    ├── skills.js       # SVG 图标 + 视觉资源
    ├── game.js         # 游戏核心逻辑引擎
    └── runtime_share.js # 分享海报生成
```

## 本地运行

无需构建工具，直接用任意 HTTP 服务器启动：

```bash
# Python
python -m http.server 8080

# Node.js
npx serve .

# 或直接在浏览器中打开 index.html
```

## 开发说明

本项目由 AI（Claude Opus）全流程生成，从 pdf2app.cn 平台复刻为自托管版本：
- 移除平台专属依赖（AppInsight 统计、runtimeApiClient AI 图片生成）
- 保留 DaisyUI/Tailwind CSS CDN（dracula 主题）
- 分享功能改为剪贴板复制

## License

MIT
