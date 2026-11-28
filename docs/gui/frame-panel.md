---
title: JFrame、JPanel 与 JButton
description: 窗口、容器和组件的基本层级
prev:
  text: 本章导读
  link: /gui/
next:
  text: 四种布局管理器
  link: /gui/layouts
---
<ReadingTools chapter="GUI 编程" chapterLink="/gui/" />

# JFrame、JPanel 与 JButton

Swing 窗口从 `JFrame` 开始；`JPanel` 负责组织一组组件，`JButton` 是可点击的具体组件。

<SourceCode id="gui-frame" />

```text
JFrame（窗口，内容区默认 BorderLayout）
└── JPanel（面板，默认 FlowLayout）
    └── JButton（按钮）
```

源码先设置窗口大小、居中与关闭行为，把按钮放进面板，再把面板放进窗口，最后 `setVisible(true)`。`setLocationRelativeTo(null)` 让窗口相对屏幕居中；`EXIT_ON_CLOSE` 表示关闭窗口时结束程序。

为什么不直接 `jf.add(jb)`？直接添加而不指定位置时，按钮进入窗口内容区的 `CENTER`，可能被拉伸；放进默认 FlowLayout 的 JPanel，按钮通常保持合适尺寸。`JPanel` 不是每个窗口都必须有，但分组时很有用。

---
依据：`notes/10GUI编程.md` 与对应 Java 源码。[下载原笔记](/notes/gui.md){download} · [返回本章目录](/gui/)
